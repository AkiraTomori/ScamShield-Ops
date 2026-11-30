import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DEMO_MESSAGES } from "@scamshield/shared";
import { afterAll, describe, expect, it } from "vitest";
import type { EvalCase } from "../src/case";
import { checkCaseSets, loadCaseSet } from "../src/case-sets";

const make = (id: string, content: string, extra: Partial<EvalCase> = {}): EvalCase => ({
  id,
  group: "ambiguous",
  content,
  expectedVerdicts: ["inconclusive"],
  expectedSignals: [],
  forbiddenSignals: [],
  notes: "",
  ...extra,
});

const dev = make("dev-001", "Xem tại tin-a.example nhé", { template: "bare-link" });
const held = make("heldout-001", "Chào bạn, mở tin-b.example giúp mình", { template: "other" });
const check = (d: EvalCase[], h: EvalCase[]) => () => checkCaseSets({ dev: d, heldout: h });

describe("SO-09-AC02: checkCaseSets", () => {
  it("accepts two sets that share nothing", () => {
    expect(check([dev], [held])).not.toThrow();
  });

  it.each([
    ["a template", { ...held, template: "bare-link" }, /template/],
    [
      "a registrable domain, even under another host",
      { ...held, content: "Vào https://dang-nhap.tin-a.example/x" },
      /registrable domain/,
    ],
    ["the same text", { ...held, content: "XEM tại tin-a.example nhé  " }, /content/],
    ["a dev id in the held-out file", { ...held, id: "dev-002" }, /start with "heldout-"/],
  ])("stops when the held-out set has %s", (_name, bad, message) => {
    expect(check([dev], [bad])).toThrow(message);
  });

  it("stops when a demo message is held out, even if dev does not hold it", () => {
    const demo = make("heldout-002", DEMO_MESSAGES[0]!.content);
    expect(check([dev], [demo])).toThrow(/demo message/);
  });

  it("lets cases of one set share a template or a domain", () => {
    expect(check([dev, { ...dev, id: "dev-002", content: "tin-a.example" }], [held])).not.toThrow();
  });
});

describe("loadCaseSet", () => {
  const dir = mkdtempSync(join(tmpdir(), "eval-cases-"));
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("SO-09-AC02: checks both files even when only dev is asked for", () => {
    writeFileSync(join(dir, "dev.jsonl"), `${JSON.stringify(dev)}\n`);
    writeFileSync(join(dir, "heldout.jsonl"), `${JSON.stringify(held)}\n`);
    expect(loadCaseSet("heldout", dir).cases.map((c) => c.id)).toEqual(["heldout-001"]);
    expect(loadCaseSet("dev", dir).sha256).not.toBe(loadCaseSet("heldout", dir).sha256);

    writeFileSync(
      join(dir, "heldout.jsonl"),
      `${JSON.stringify({ ...held, template: "bare-link" })}\n`,
    );
    expect(() => loadCaseSet("dev", dir)).toThrow(/template/);
  });
});
