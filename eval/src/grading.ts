import type { EvalCase } from "./case";
import type { PipelineRunRecord } from "./pipeline-record";

/**
 * The hand-graded half of "explanation grounded in evidence" (eval-suite §3.3): a fixed random
 * sample of explanations, with what each one was allowed to talk about.
 */

export const GRADING_SAMPLE_SIZE = 15;
export const GRADING_SEED = 20261130;

/** mulberry32: small, seedable, good enough to pick a sample. */
function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Same records, same sample, whatever order they were recorded in. */
export function sampleForGrading(
  records: readonly PipelineRunRecord[],
  size = GRADING_SAMPLE_SIZE,
  seed = GRADING_SEED,
): PipelineRunRecord[] {
  const pool = records
    .filter((r) => r.explanation !== null)
    .sort((a, b) => a.caseId.localeCompare(b.caseId) || a.run - b.run);
  const next = random(seed);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [pool[i], pool[j]] = [pool[j] as PipelineRunRecord, pool[i] as PipelineRunRecord];
  }
  return pool.slice(0, size);
}

const list = (items: readonly string[]) => (items.length === 0 ? "-" : items.join(", "));
const quote = (text: string) => text.replace(/\s*\n\s*/g, " ");

export function formatGradingSheet(
  title: string,
  records: readonly PipelineRunRecord[],
  cases: readonly EvalCase[],
): string {
  const byId = new Map(cases.map((c) => [c.id, c]));
  const samples = sampleForGrading(records);
  return [
    `# Chấm giải thích bám bằng chứng, ${title}`,
    "",
    `Mẫu ${samples.length} giải thích, lấy ngẫu nhiên với seed ${GRADING_SEED}. Câu hỏi (SO-03-AC05): giải thích có nêu sự kiện nào ngoài signal và check bên dưới không?`,
    "",
    "Người chấm: ____ · Là người hay AI: ____ (điểm do AI chấm không được gọi là người chấm mù).",
    ...samples.flatMap((r) => [
      "",
      `## ${r.caseId}, lượt ${r.run} (${byId.get(r.caseId)?.group ?? "?"})`,
      "",
      `- Tin: ${quote(byId.get(r.caseId)?.content ?? "?")}`,
      `- Verdict \`${r.verdict}\`; signal: ${list(r.signals)}; check: ${list(r.checks ?? [])}`,
      `- Giải thích: ${quote(r.explanation ?? "")}`,
      "- Nêu sự kiện ngoài signal/check (có/không): ",
      "- Ghi chú: ",
    ]),
    "",
  ].join("\n");
}
