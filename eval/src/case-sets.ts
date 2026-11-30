import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { extractIndicators } from "@scamshield/core";
import { BRANDS, DEMO_MESSAGES, standardizeText } from "@scamshield/shared";
import { sha256 } from "./cache";
import { CaseFileError, parseCaseFile, type EvalCase } from "./case";

export type CaseSet = "dev" | "heldout";

const CASES_DIR = resolve(import.meta.dirname, "../cases");
const SETS: readonly CaseSet[] = ["dev", "heldout"];

export interface LoadedCaseSet {
  cases: EvalCase[];
  /** Hash of the file text, recorded with every result. */
  sha256: string;
}

/**
 * Reads one set. Both files are parsed and checked against each other every time, so a leak between
 * the sets stops a dev run too, long before the held-out run (eval-suite §2.2).
 */
export function loadCaseSet(set: CaseSet, dir: string = CASES_DIR): LoadedCaseSet {
  const texts = {
    dev: readFileSync(resolve(dir, "dev.jsonl"), "utf8"),
    heldout: readFileSync(resolve(dir, "heldout.jsonl"), "utf8"),
  };
  const sets = { dev: parseCaseFile(texts.dev), heldout: parseCaseFile(texts.heldout) };
  checkCaseSets(sets);
  return { cases: sets[set], sha256: sha256(texts[set]) };
}

/** Throws on anything that would let the held-out set be tuned against (SO-09-AC02). */
export function checkCaseSets(sets: Record<CaseSet, readonly EvalCase[]>): void {
  for (const set of SETS) {
    const wrong = sets[set].find((c) => !c.id.startsWith(`${set}-`));
    // The prefix also keeps ids unique across the two files.
    if (wrong) throw new CaseFileError(`${wrong.id}: ids in ${set}.jsonl start with "${set}-"`);
  }

  const demo = new Set(DEMO_MESSAGES.map((m) => standardizeText(m.content)));
  const published = sets.heldout.find((c) => demo.has(standardizeText(c.content)));
  if (published) {
    throw new CaseFileError(`${published.id}: a demo message is public and stays in dev`);
  }

  noOverlap(sets, "content", (c) => [standardizeText(c.content).toLowerCase()]);
  noOverlap(sets, "template", (c) => (c.template ? [c.template] : []));
  noOverlap(sets, "registrable domain", (c) =>
    extractIndicators(c.content, BRANDS).urls.flatMap((u) => (u.domain ? [u.domain] : [])),
  );
}

function noOverlap(
  sets: Record<CaseSet, readonly EvalCase[]>,
  what: string,
  keys: (c: EvalCase) => string[],
): void {
  const inDev = new Map<string, string>();
  for (const c of sets.dev) for (const key of keys(c)) inDev.set(key, c.id);
  for (const c of sets.heldout) {
    for (const key of keys(c)) {
      const other = inDev.get(key);
      if (other) throw new CaseFileError(`${c.id} and ${other} share a ${what} across the sets`);
    }
  }
}
