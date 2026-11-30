import { CASE_SUMMARY_LABELS } from "@scamshield/core";
import { describe, expect, it } from "vitest";
import { vi } from "../../src/copy/vi";

// The summary model is told the same words the ops team reads on screen.
describe("case summary labels", () => {
  it("match the UI wording", () => {
    const { checkDetail, verdict, ...tables } = CASE_SUMMARY_LABELS;
    expect(verdict).toEqual(
      Object.fromEntries(Object.entries(vi.verdict).map(([code, copy]) => [code, copy.label])),
    );
    expect(tables).toEqual({
      riskType: vi.ops.list.riskType,
      channel: vi.report.channel,
      signalType: vi.signalType,
      signalSource: vi.signalSource,
      checkType: vi.checkType,
      checkStatus: vi.checkStatus,
    });
    for (const [name, sentence] of Object.entries(checkDetail)) {
      const ui = vi.checkDetail[name as keyof typeof checkDetail];
      expect(sentence("a", "1")).toBe(ui("a", "1"));
    }
    expect(Object.keys(checkDetail)).toEqual(Object.keys(vi.checkDetail));
  });
});
