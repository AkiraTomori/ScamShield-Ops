import { ArgError } from "./args";

/**
 * What stands between a command and the one held-out run (eval-suite §4.2, EV-04). All pure: the
 * runner collects the facts from git and the disk.
 */

/** The fixed label of the line in research B.4 that holds the frozen commit. */
export const FREEZE_LABEL = "**Commit đóng băng:**";

/** The full SHA on the freeze line, or null while none is written. */
export function readFreezeSha(researchMarkdown: string): string | null {
  const lines = researchMarkdown.split(/\r?\n/).filter((line) => line.startsWith(FREEZE_LABEL));
  if (lines.length !== 1) return null;
  const rest = (lines[0] as string).slice(FREEZE_LABEL.length);
  return /^\s*`?([0-9a-f]{40})`?(?![0-9a-z])/i.exec(rest)?.[1]?.toLowerCase() ?? null;
}

/**
 * Files that may differ from the frozen commit: the run log that must name that commit (a commit
 * cannot contain its own SHA), and the results of an earlier run. Neither is read by the pipeline.
 */
const MAY_CHANGE = (path: string) =>
  path === "docs/research/result.md" || path.startsWith("eval/results/");

/** Paths of `git status --porcelain --no-renames --untracked-files=all` that block a run. */
export function blockingChanges(porcelain: string): string[] {
  return porcelain
    .split("\n")
    .filter((line) => line !== "")
    .map((line) => line.slice(3))
    .filter((path) => !MAY_CHANGE(path));
}

/** Names of the result files that already hold a held-out run of exactly these cases. */
export function previousHeldoutRuns(
  files: readonly { name: string; text: string }[],
  casesSha: string,
): string[] {
  return files
    .filter(({ name, text }) => {
      let result: unknown;
      try {
        result = JSON.parse(text);
      } catch {
        // An unreadable result might be the earlier run: stop rather than assume it is not.
        throw new ArgError(`eval/results/${name} is not valid JSON`);
      }
      const r = result as { kind?: unknown; set?: unknown; casesSha256?: unknown } | null;
      return r?.kind === "pipeline" && r.set === "heldout" && r.casesSha256 === casesSha;
    })
    .map(({ name }) => name);
}

export interface HeldoutFacts {
  frozen: string | undefined;
  head: string;
  recorded: string | null;
  blocking: readonly string[];
  previousRuns: readonly string[];
  rerunReason: string | undefined;
}

/** Throws unless the held-out set may be run now. */
export function checkHeldout(facts: HeldoutFacts): void {
  const { frozen, head, recorded, blocking, previousRuns, rerunReason } = facts;
  if (!frozen) throw new ArgError("--set heldout needs --frozen <full SHA of the frozen commit>");
  if (frozen !== head) throw new ArgError(`--frozen ${frozen} is not HEAD (${head})`);
  if (blocking.length > 0) {
    throw new ArgError(`the working tree has uncommitted changes: ${blocking.join(", ")}`);
  }
  if (!recorded) {
    throw new ArgError(`research result.md B.4 has no "${FREEZE_LABEL}" line with a full SHA`);
  }
  if (recorded !== frozen) {
    throw new ArgError(`--frozen is not the commit frozen in result.md B.4 (${recorded})`);
  }
  if (previousRuns.length > 0 && !rerunReason) {
    throw new ArgError(
      `these cases were already run (${previousRuns.join(", ")}). A second run needs --rerun-reason "<why>" and is for infrastructure failures only`,
    );
  }
}
