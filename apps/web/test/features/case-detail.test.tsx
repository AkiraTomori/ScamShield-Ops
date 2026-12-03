import type { CaseDetail, Decision } from "@scamshield/shared";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vitest } from "vitest";
import { vi } from "../../src/copy/vi";
import { CaseDetailView } from "../../src/features/cases/CaseDetailView";
import { DecisionForm, type IndicatorsToConfirm } from "../../src/features/cases/DecisionForm";

vitest.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => {} }) }));

const BAD = "https://vi-xac-minh.example/otp";

const DETAIL: CaseDetail = {
  caseId: "0b7c0a7e-3c1f-4b52-9a77-1f2d3e4a5b6c",
  caseCode: "SC-0101",
  status: "pending_review",
  createdAt: "2026-11-22T07:02:00.000Z",
  isSeed: true,
  source: "user_report",
  channel: "sms",
  reporterNote: `Ghi chú ${BAD}`,
  redactedContent: `Dòng một: xác minh tại ${BAD}\nDòng hai: nhập mã [OTP ĐÃ CHE] <b>ngay</b>`,
  analysis: {
    analysisId: "5b0f3c1e-9a52-4c64-9d0e-7b1f2a3c4d5e",
    verdict: "high_risk",
    inconclusiveReason: null,
    riskTypes: ["brand_impersonation", "otp_phishing"],
    signals: [
      {
        type: "brand_domain_mismatch",
        source: "deterministic",
        evidence: BAD,
        indicator: "vi-xac-minh.example",
      },
      { type: "urgency", source: "ai", evidence: `gấp ${BAD}`, indicator: null },
    ],
    indicators: [
      {
        type: "url",
        value: BAD,
        normalized: BAD,
        checks: [{ type: "domain_age", status: "unavailable", detail: null }],
      },
    ],
    explanation: "Giải thích của AI.",
    recommendations: ["Lời khuyên cho người gửi.", "Lời khuyên thứ hai."],
    redactions: { otp: 1, password: 0, card: 0 },
    rule: "R3",
    promptVersion: "p",
    rulesVersion: "r",
    createdAt: "2026-11-22T07:00:00.000Z",
  },
  aiSummary: { summary: `Tóm tắt ${BAD}`, nextSteps: [`Mở ${BAD}`] },
  decision: null,
  relatedCases: { total: 0, items: [] },
};

const render = (detail: CaseDetail = DETAIL) =>
  renderToStaticMarkup(<CaseDetailView detail={detail} toConfirm={[]} />);

/** The form as it looks with one conclusion chosen. */
const form = (choice: Decision | null, toConfirm: IndicatorsToConfirm) =>
  renderToStaticMarkup(
    <DecisionForm
      toConfirm={toConfirm}
      choice={choice}
      reason=""
      sending={false}
      onChoice={() => {}}
      onReason={() => {}}
      onSubmit={() => {}}
    />,
  );

describe("preview of the indicators to confirm (SO-08-AC01)", () => {
  const items: IndicatorsToConfirm = [
    { type: "domain", normalized: "vi-xac-minh.example" },
    { type: "phone", normalized: "0900000001" },
  ];

  it("lists them as text, never as links, once confirmed_scam is chosen", () => {
    const html = form("confirmed_scam", items);
    expect(html).toContain(vi.ops.decision.toConfirm);
    expect(html).toContain("vi-xac-minh.example");
    expect(html).toContain("0900000001");
    expect(html).not.toContain("href=");
  });

  it("says so when there is nothing to add", () => {
    const html = form("confirmed_scam", []);
    expect(html).toContain(vi.ops.decision.toConfirmNone);
    expect(html).not.toContain(vi.ops.decision.toConfirm);
  });

  it.each([null, "not_scam", "insufficient_evidence"] as const)(
    "SO-08-AC03: shows nothing when %s is chosen",
    (choice) => {
      const html = form(choice, items);
      expect(html).not.toContain(vi.ops.decision.toConfirm);
      expect(html).not.toContain("vi-xac-minh.example");
    },
  );
});

/** The markup of the evidence block and of the AI block. */
function blocks(html: string) {
  // Evidence, AI judgement, then the conclusion.
  const sections = html.split("<section").slice(1);
  expect(sections).toHaveLength(3);
  return { evidence: sections[0]!, ai: sections[1]! };
}

describe("case detail", () => {
  it("SO-05-AC01: shows the case, its source, channel and time", () => {
    const html = render();
    for (const text of [
      "SC-0101",
      "Chờ xem xét",
      "22/11/2026 14:02",
      "Báo cáo từ người dùng · qua SMS",
      "Dữ liệu mẫu",
    ]) {
      expect(html).toContain(text);
    }
  });

  it("SO-05-AC03: keeps evidence first and AI judgement apart", () => {
    const { evidence, ai } = blocks(render());
    for (const text of [
      "Bằng chứng",
      "Dòng hai",
      "Ghi chú",
      "Nguy cơ cao",
      "Mạo danh thương hiệu, Lừa lấy OTP",
      "Tên miền giả mạo, kèm đòi thông tin hoặc tiền",
      "Tuổi tên miền",
      vi.signalType.brand_domain_mismatch,
      "Đã che mã OTP",
    ]) {
      expect(evidence).toContain(text);
    }
    expect(evidence).not.toContain("Tóm tắt");
    expect(evidence).not.toContain(vi.signalType.urgency);
    expect(evidence).not.toContain(vi.signalSource.ai);

    for (const text of [
      "Nhận định của AI",
      "AI nhận định",
      "Tóm tắt",
      "Đề xuất bước tiếp theo",
      vi.signalType.urgency,
      "Giải thích của AI.",
    ]) {
      expect(ai).toContain(text);
    }
    expect(ai).not.toContain("Dòng hai");
    expect(ai).not.toContain(vi.signalType.brand_domain_mismatch);
    // Advice written for the sender belongs to neither block.
    expect(render()).not.toContain("Lời khuyên");
  });

  it("P5: nothing from the message, the reporter or the model is a link or markup", () => {
    const html = render();
    expect([...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1])).toEqual(["/ops"]);
    expect(html).not.toContain("<b>");
    expect(html).toContain("&lt;b&gt;ngay&lt;/b&gt;");
    expect(html).not.toMatch(/<(img|iframe)/);
  });

  it("SO-06-AC06, P1: the only action on the page is saving a conclusion", () => {
    const html = render();
    expect([...html.matchAll(/<button[^>]*>([^<]*)<\/button>/g)].map((m) => m[1])).toEqual([
      "Lưu kết luận và đóng hồ sơ",
    ]);
    expect(blocks(html).ai).not.toContain("<input");
  });

  it("SO-06-AC03: asks for one of three conclusions and a reason", () => {
    const html = render();
    expect([...html.matchAll(/type="radio"[^>]*value="([^"]+)"/g)].map((m) => m[1])).toEqual([
      "confirmed_scam",
      "not_scam",
      "insufficient_evidence",
    ]);
    expect(html).toMatch(/<label for="decision-reason"[^>]*>Lý do \*<\/label>/);
    expect(html).toContain("0/500");
    expect(html).toContain('method="post"');
  });

  const closed = (disagreesWithEngine: boolean): CaseDetail => ({
    ...DETAIL,
    status: "closed",
    decision: {
      decision: "not_scam",
      reason: `Đã xem ${BAD} <b>kỹ</b>`,
      decidedBy: "Giám khảo 2",
      decidedAt: "2026-11-22T07:10:00.000Z",
      disagreesWithEngine,
    },
  });

  it("SO-06-AC03: replaces the form with the stored conclusion", () => {
    const html = render(closed(false));
    for (const text of ["Đã đóng", "Không phải lừa đảo", "Giám khảo 2", "22/11/2026 14:10"]) {
      expect(html).toContain(text);
    }
    expect(html).not.toContain("<form");
    expect(html).not.toContain("<button");
    expect([...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1])).toEqual(["/ops"]);
    expect(html).toContain("&lt;b&gt;kỹ&lt;/b&gt;");
  });

  it("SO-06-AC04: names the disagreement only when there is one", () => {
    expect(render(closed(true))).toContain("Nhân viên không đồng ý với đánh giá AI");
    expect(render(closed(false))).not.toContain("không đồng ý");
  });

  it("SO-05-AC01: lists a mentioned brand even when there is no address to check", () => {
    const brand = { type: "brand", value: "MoMo", normalized: "momo", checks: [] } as const;
    const { evidence, ai } = blocks(
      render({
        ...DETAIL,
        analysis: { ...DETAIL.analysis, indicators: [{ ...brand, checks: [] }] },
      }),
    );
    expect(evidence).toContain("Thương hiệu được nhắc tới: MoMo");
    expect(ai).not.toContain("Thương hiệu được nhắc tới");
    expect(blocks(render()).evidence).not.toContain("Thương hiệu được nhắc tới");
  });

  it("offers no form on a closed case whose decision is missing", () => {
    const html = render({ ...DETAIL, status: "closed", decision: null });
    expect(html).not.toContain("<form");
    expect(html).not.toContain("<button");
    expect(html).toContain("Hồ sơ đã đóng nhưng không có kết luận được lưu.");
  });

  it("A-02: says so when there is no AI summary", () => {
    const html = render({
      ...DETAIL,
      aiSummary: null,
      analysis: { ...DETAIL.analysis, signals: [], indicators: [], explanation: null },
    });
    const { evidence, ai } = blocks(html);
    expect(ai).toContain("Chưa có tóm tắt AI cho hồ sơ này. Hãy kết luận dựa trên bằng chứng.");
    expect(ai).not.toContain("Đề xuất bước tiếp theo");
    expect(evidence).toContain("Chưa phát hiện tín hiệu nào");
    expect(evidence).toContain("Không tìm thấy đường dẫn, số điện thoại hay số tài khoản");
  });

  const related = (total: number): CaseDetail => ({
    ...DETAIL,
    relatedCases: {
      total,
      items: [
        {
          caseCode: "SC-0012",
          status: "closed",
          decision: "confirmed_scam",
          isSeed: true,
          createdAt: "2026-11-21T02:15:00.000Z",
          sharedIndicators: [
            { type: "bank_account", normalized: "0123456789" },
            { type: "domain", normalized: "vi-xac-minh.example" },
          ],
        },
        {
          caseCode: "SC-0102",
          status: "pending_review",
          decision: null,
          isSeed: false,
          createdAt: "2026-11-22T07:03:00.000Z",
          sharedIndicators: [{ type: "phone", normalized: "+84901234567" }],
        },
      ],
    },
  });

  /** Evidence, AI judgement, related cases, conclusion. */
  function relatedBlock(html: string) {
    const sections = html.split("<section").slice(1);
    expect(sections).toHaveLength(4);
    // Evidence, AI, decision, then the related cases: a reference below the two columns.
    return sections[3]!;
  }

  it("SO-07-AC01: counts the related cases and links to each", () => {
    const block = relatedBlock(render(related(2)));
    for (const text of [
      "2 hồ sơ khác có cùng chỉ dấu",
      "SC-0012",
      "Số tài khoản",
      "0123456789",
      "Tên miền",
      "vi-xac-minh.example",
      "Xác nhận lừa đảo",
      "Dữ liệu mẫu",
      "SC-0102",
      "Số điện thoại",
      "+84901234567",
      "Chờ xem xét",
    ]) {
      expect(block).toContain(text);
    }
    expect(block).not.toContain("Đang hiện");
  });

  it("SO-05-AC03, P5: marks them as a check, and links only to cases", () => {
    const html = render(related(2));
    const block = relatedBlock(html);
    expect(block).toContain(vi.signalSource.deterministic);
    expect(block).not.toContain(vi.signalSource.ai);
    // A shared domain is text like everywhere else, and there is nothing to press (P1).
    expect([...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1])).toEqual([
      "/ops",
      "/ops/ho-so/SC-0012",
      "/ops/ho-so/SC-0102",
    ]);
    expect(block).not.toContain("<button");
  });

  it("says so when it shows only part of the matches", () => {
    const block = relatedBlock(render(related(25)));
    expect(block).toContain("25 hồ sơ khác có cùng chỉ dấu");
    expect(block).toContain("Đang hiện 2 hồ sơ có nhiều chỉ dấu chung nhất.");
  });

  it("hides the block when nothing is related", () => {
    expect(render()).not.toContain("hồ sơ khác có cùng chỉ dấu");
  });
});
