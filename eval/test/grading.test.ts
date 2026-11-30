import { describe, expect, it } from "vitest";
import type { EvalCase } from "../src/case";
import { formatGradingSheet, sampleForGrading } from "../src/grading";
import type { PipelineRunRecord } from "../src/pipeline-record";

const record = (n: number, explanation: string | null = `Giải thích ${n}`): PipelineRunRecord => ({
  caseId: `dev-${String(n).padStart(3, "0")}`,
  run: 1,
  at: "2026-11-30T00:00:00.000Z",
  verdict: "suspicious",
  inconclusiveReason: null,
  rule: "R7",
  signals: ["urgency"],
  checks: ["risky_tld:warn"],
  explanation,
  explanationFailure: null,
  signalsFailure: null,
  signalAttempts: 1,
  droppedSignals: 0,
  llmCalls: 2,
  latencyMs: 1,
  providerFailures: [],
});

const records = Array.from({ length: 40 }, (_, i) => record(i + 1));

describe("sampleForGrading (SO-03-AC05)", () => {
  it("picks 15, the same ones whatever the recording order", () => {
    const ids = sampleForGrading(records).map((r) => r.caseId);
    expect(new Set(ids).size).toBe(15);
    expect(sampleForGrading([...records].reverse()).map((r) => r.caseId)).toEqual(ids);
    // A sample, not simply the first fifteen.
    expect(ids).not.toEqual(records.slice(0, 15).map((r) => r.caseId));
  });

  it("only samples runs that have an explanation", () => {
    expect(sampleForGrading([record(1, null), record(2)]).map((r) => r.caseId)).toEqual([
      "dev-002",
    ]);
  });
});

describe("formatGradingSheet", () => {
  const c: EvalCase = {
    id: "dev-001",
    group: "ambiguous",
    content: "Dòng một\nDòng hai",
    expectedVerdicts: ["suspicious"],
    expectedSignals: [],
    forbiddenSignals: [],
    notes: "",
  };

  it("shows the message, the evidence and a blank for who graded", () => {
    const sheet = formatGradingSheet("tập dev", [record(1)], [c]);
    expect(sheet).toContain("Là người hay AI: ____");
    expect(sheet).toContain("- Tin: Dòng một Dòng hai");
    expect(sheet).toContain("signal: urgency; check: risky_tld:warn");
    expect(sheet).toContain("- Giải thích: Giải thích 1");
  });
});
