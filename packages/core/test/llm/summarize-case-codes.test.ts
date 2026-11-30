import { describe, expect, it } from "vitest";
import { CheckStatus, CheckType, RiskType, SignalType, Verdict } from "@scamshield/shared";
import {
  buildCaseSummaryPrompt,
  filterCaseSummary,
  summarizeCase,
  type CaseSummaryInput,
} from "../../src/llm";
import { CASE_SUMMARY_SYSTEM_PROMPT } from "../../src/llm/prompts/case-summary-v2";
import { fakeLlm, makeDeps, okText } from "./helpers";

const DOMAIN = "vi-xac-minh.example";
const check = (type: string, status: string, detail: string | null = null) => ({
  type,
  status,
  detail,
});

/** The report of demo message M1, as case SC-0103 sent it to the model. */
const M1: CaseSummaryInput = {
  content:
    "[Vietcombank] Tài khoản của bạn sẽ bị khoá trong hôm nay. Đăng nhập tại vi-xac-minh.example và nhập mã OTP để giữ tài khoản.",
  verdict: "high_risk",
  riskTypes: ["brand_impersonation", "otp_phishing"],
  channel: "sms",
  signals: [
    { type: "urgency", source: "ai", evidence: "sẽ bị khoá trong hôm nay" },
    { type: "credential_request", source: "ai", evidence: "nhập mã OTP để giữ tài khoản" },
    { type: "brand_domain_mismatch", source: "deterministic", evidence: DOMAIN },
  ],
  checks: [
    check("ip_host", "pass"),
    check("official_domain", "warn", "brand:vietcombank"),
    check("lookalike", "pass"),
    check("risky_tld", "pass"),
  ],
  note: null,
};

/** What production stored for SC-0103 under case-summary-v1. */
const LEAKED = {
  summary:
    "Tin nhắn SMS mạo danh Vietcombank, thông báo tài khoản sẽ bị khoá trong hôm nay. Kết quả kiểm tra cho thấy official_domain ở mức warn với brand vietcombank, các kiểm tra còn lại đều pass.",
  nextSteps: ["Đối chiếu tên miền vi-xac-minh.example với danh sách tên miền chính thức."],
};

const CODES = [
  ...Verdict.options,
  ...RiskType.options,
  ...SignalType.options,
  ...CheckType.options,
  ...CheckStatus.options,
  "brand",
].filter((code) => code !== "other" && code !== "punycode");
const words = (text: string) => text.split(/[^\p{L}\p{N}_]+/u);

const reply = (summary: string, nextSteps = ["Tìm hồ sơ cùng tên miền."]) =>
  okText(JSON.stringify({ summary, nextSteps }));
const run = (input: CaseSummaryInput, text: ReturnType<typeof okText>) =>
  summarizeCase(input, makeDeps(fakeLlm([text])), { deadline: 1_008_000 });

describe("case summary and internal codes", () => {
  it("SO-05-AC02: drops the summary that leaked on SC-0103", async () => {
    const result = await run(M1, okText(JSON.stringify(LEAKED)));
    expect(result).toMatchObject({ ok: false, reason: "internal_code" });
  });

  it("sends the model words, not codes", () => {
    const { user, sentData } = buildCaseSummaryPrompt(M1, "abc123");
    for (const text of [user, sentData]) {
      expect(words(text).filter((w) => CODES.includes(w))).toEqual([]);
    }
    expect(sentData).toContain("Nguy cơ cao");
    expect(sentData).toContain("Mạo danh thương hiệu");
    expect(sentData).toContain("Tạo áp lực thời gian");
    expect(sentData).toContain("Tên miền chính thức của thương hiệu");
    expect(sentData).toContain("Không thuộc tên miền chính thức của Vietcombank");
  });

  it.each([
    ["lookalike", "warn", "nearest:vietcombank.example:distance_2", "khác 2 ký tự"],
    ["subdomain_brand", "warn", "contains:vcb", "tên thương hiệu “vcb”"],
    ["punycode", "warn", "decoded:ví.example", "Hiển thị thành: ví.example"],
    ["domain_age", "warn", "age_days:3", "Đăng ký 3 ngày trước"],
  ])("writes the %s detail as a sentence", (type, status, detail, sentence) => {
    const input = { ...M1, checks: [check(type, status, detail)] };
    const { sentData } = buildCaseSummaryPrompt(input, "abc123");
    expect(sentData).toContain(sentence);
    expect(sentData).not.toContain(detail);
  });

  it("says nothing for a same-name domain: the UI has no sentence for distance 0", () => {
    const detail = "nearest:vietcombank.example:distance_0";
    const input = { ...M1, checks: [check("lookalike", "warn", detail)] };
    expect(buildCaseSummaryPrompt(input, "abc123").sentData).not.toContain("distance_0");
  });

  it("leaves out a detail or a code it does not know", () => {
    const input: CaseSummaryInput = {
      ...M1,
      signals: [{ type: "mystery_signal", source: "ai", evidence: null }],
      riskTypes: ["mystery_risk"],
      verdict: "mystery_verdict",
      checks: [check("mystery_check", "mystery_status", "mystery:detail_1")],
    };
    expect(buildCaseSummaryPrompt(input, "abc123").sentData).not.toContain("mystery");
  });

  it.each(["Phép kiểm official_domain báo động.", "Tín hiệu urgency.", "Kết quả là warn."])(
    "drops a summary or a step with a code: %s",
    (text) => {
      expect(filterCaseSummary({ summary: text, nextSteps: ["Ghi nhận."] }, "")).toBe(
        "internal_code",
      );
      expect(filterCaseSummary({ summary: "Tin lạ.", nextSteps: [text] }, "")).toBe(
        "internal_code",
      );
    },
  );

  it("lets the summary quote a code-like word the reporter or the message wrote", async () => {
    const input = { ...M1, content: "Gửi pass wifi cho mình", note: "link có brand_x" };
    const result = await run(input, reply("Tin xin pass wifi."));
    expect(result).toMatchObject({ ok: true });
  });

  it("keeps words the UI itself uses", () => {
    const summary = "Tin SMS và email dùng ký tự ngụy trang (punycode).";
    expect(filterCaseSummary({ summary, nextSteps: ["Ghi nhận."] }, "")).toBeUndefined();
  });

  it("tells the model not to involve the organization named in the message", () => {
    expect(CASE_SUMMARY_SYSTEM_PROMPT).toContain("tổ chức được nhắc trong tin");
  });
});
