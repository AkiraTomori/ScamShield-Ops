import { describe, expect, it } from "vitest";
import {
  blockingChanges,
  checkHeldout,
  previousHeldoutRuns,
  readFreezeSha,
  type HeldoutFacts,
} from "../src/heldout-guard";

const SHA = "0123456789abcdef0123456789abcdef01234567";

const allowed: HeldoutFacts = {
  frozen: SHA,
  head: SHA,
  recorded: SHA,
  blocking: [],
  previousRuns: [],
  rerunReason: undefined,
};

describe("SO-09-AC02: checkHeldout", () => {
  it("allows a first run of the frozen commit on a clean tree", () => {
    expect(() => checkHeldout(allowed)).not.toThrow();
  });

  it.each<[string, Partial<HeldoutFacts>, RegExp]>([
    ["no --frozen", { frozen: undefined }, /needs --frozen/],
    ["HEAD has moved", { head: "f".repeat(40) }, /not HEAD/],
    ["the tree is dirty", { blocking: ["packages/core/src/x.ts"] }, /uncommitted/],
    ["no freeze line", { recorded: null }, /B\.4 has no/],
    ["another commit was frozen", { recorded: "e".repeat(40) }, /not the commit frozen/],
    ["these cases were run before", { previousRuns: ["a.json"] }, /already run/],
  ])("refuses when %s", (_name, change, message) => {
    expect(() => checkHeldout({ ...allowed, ...change })).toThrow(message);
  });

  it("allows a second run only with a written reason (EV-04)", () => {
    expect(() =>
      checkHeldout({ ...allowed, previousRuns: ["a.json"], rerunReason: "Groq sập" }),
    ).not.toThrow();
  });
});

describe("readFreezeSha", () => {
  it("reads the full SHA from the one labelled line", () => {
    expect(readFreezeSha(`x\n**Commit đóng băng:** \`${SHA}\`\ny`)).toBe(SHA);
    expect(readFreezeSha(`**Commit đóng băng:** ${SHA} (30/11)`)).toBe(SHA);
  });

  it.each([
    ["nothing recorded yet", "**Commit đóng băng:** chưa ghi"],
    ["a short SHA", "**Commit đóng băng:** `0123456`"],
    ["no label", SHA],
    ["two lines", `**Commit đóng băng:** ${SHA}\n**Commit đóng băng:** ${SHA}`],
  ])("returns null for %s", (_name, text) => {
    expect(readFreezeSha(text)).toBeNull();
  });
});

describe("blockingChanges", () => {
  it("lets only the run log and result files differ from the frozen commit", () => {
    const porcelain = [
      " M docs/research/result.md",
      "?? eval/results/2026-12-01-heldout-abc1234.json",
      " M eval/cases/heldout.jsonl",
      "?? packages/core/src/new.ts",
      "M  README.md",
      "",
    ].join("\n");
    expect(blockingChanges(porcelain)).toEqual([
      "eval/cases/heldout.jsonl",
      "packages/core/src/new.ts",
      "README.md",
    ]);
  });
});

describe("previousHeldoutRuns", () => {
  const file = (name: string, value: object) => ({ name, text: JSON.stringify(value) });

  it("finds earlier held-out runs of the same cases only", () => {
    const run = { kind: "pipeline", set: "heldout", casesSha256: "abc" };
    expect(
      previousHeldoutRuns(
        [
          file("same.json", run),
          file("dev.json", { ...run, set: "dev" }),
          file("other-cases.json", { ...run, casesSha256: "def" }),
          file("q08.json", { models: [] }),
        ],
        "abc",
      ),
    ).toEqual(["same.json"]);
  });

  it("stops on a result it cannot read", () => {
    expect(() => previousHeldoutRuns([{ name: "x.json", text: "{" }], "abc")).toThrow(/x\.json/);
  });
});
