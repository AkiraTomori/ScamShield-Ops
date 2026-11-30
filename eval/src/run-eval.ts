import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { format, resolveConfig } from "prettier";
import {
  createGroqClient,
  createHttpClient,
  GROQ_ALLOWED_HOSTS,
  PROMPT_VERSION,
  RULES_VERSION,
} from "@scamshield/core";
import { ArgError, parsePipelineArgs, selectCases, type PipelineArgs } from "./args";
import { sha256 } from "./cache";
import { CaseFileError } from "./case";
import { loadCaseSet } from "./case-sets";
import { parsePipelineEvalEnv } from "./env";
import { estimateRun } from "./estimate";
import { formatGradingSheet } from "./grading";
import { blockingChanges, checkHeldout, previousHeldoutRuns, readFreezeSha } from "./heldout-guard";
import type { PipelineRunRecord } from "./pipeline-record";
import { formatPipelineSummary, type RunMeta } from "./pipeline-report";
import { createEvalPipelineDeps, runKey, runPipeline } from "./pipeline-runner";
import { scorePipeline } from "./pipeline-score";
import { freeResultBase, writeNewFile } from "./result-path";

// `npm run eval -- --set dev|heldout` (eval-suite §3, §4.2).

const root = resolve(import.meta.dirname, "../..");
const resultsDir = resolve(root, "eval/results");

async function main(): Promise<number> {
  const args = parsePipelineArgs(process.argv.slice(2));
  const loaded = loadCaseSet(args.set);
  const casesSha = loaded.sha256;
  const cases = selectCases(loaded.cases, args.ids);
  // Before anything else, so a refused held-out run never gets as far as picking a file name.
  const previousRuns = args.set === "heldout" ? guardHeldout(args, casesSha) : [];

  const estimate = estimateRun({ cases, models: 1, runs: args.runs });
  const commit = git(["rev-parse", "--short", "HEAD"]);
  // Local date, as the rest of the docs use it.
  const date = new Date().toLocaleDateString("en-CA");
  // A partial run gets its own file name, so it is never read as a run of the whole set.
  const name = args.ids ? `${args.set}-ids` : args.set;
  const base = freeResultBase(resultsDir, { date, set: name, commit }, existsSync);
  console.log(
    [
      `Ước tính: ${estimate.cases} câu × ${estimate.runs} lần × 2 lời gọi = ${estimate.calls} lời gọi (chưa kể thử lại).`,
      `Token vào ~${estimate.inputTokens}; token ra tối đa ${estimate.outputTokensMax}.`,
      `Nghỉ ${args.gapMs} ms giữa các lượt: riêng thời gian nghỉ ~${Math.ceil(((cases.length * args.runs - 1) * args.gapMs) / 60_000)} phút.`,
      `Kết quả sẽ ghi vào: ${base}.json và -summary.md (không ghi đè file có sẵn).`,
    ].join("\n"),
  );
  if (!args.confirm) {
    console.log("\nChưa gọi Groq. Chạy lại với --yes sau khi owner đồng ý.");
    return 0;
  }

  try {
    process.loadEnvFile(resolve(root, ".env"));
  } catch {
    // No .env file: the variables may already be in the environment.
  }
  const env = parsePipelineEvalEnv(process.env);
  if (!env.success) {
    // Names only: issues never echo a value.
    const names = env.error.issues.map((i) => i.path.join("."));
    throw new ArgError(`Missing or invalid variables: ${names.join(", ")}`);
  }
  const models = { signals: env.data.GROQ_MODEL_SIGNALS, explain: env.data.GROQ_MODEL_EXPLAIN };
  const http = createHttpClient({ allowedHosts: GROQ_ALLOWED_HOSTS });
  const deps = createEvalPipelineDeps({
    llm: createGroqClient({ apiKey: env.data.GROQ_API_KEY, http }),
    models,
    reasoningEffort: env.data.GROQ_REASONING_EFFORT,
  });

  // A held-out run got here only with nothing but the run log and results changed.
  const dirty = args.set === "dev" && git(["status", "--porcelain"]) !== "";
  const key = sha256(
    JSON.stringify([
      casesSha,
      commit,
      PROMPT_VERSION,
      RULES_VERSION,
      models,
      env.data.GROQ_REASONING_EFFORT,
      args.runs,
      // Records of another selection must not be read back into this one.
      ...(args.ids ? [cases.map((c) => c.id)] : []),
      // A second held-out run must call the model again, not replay the first one.
      ...(previousRuns.length > 0 ? [previousRuns.length] : []),
    ]),
  ).slice(0, 16);
  const cache = resolve(root, `eval/.cache/pipeline/${args.set}-${key}.jsonl`);
  const records = readRecords(cache);
  const done = new Set(records.map((r) => runKey(r.caseId, r.run)));
  const total = cases.length * args.runs;
  console.log(`\nChạy ${total - done.size} lượt (đã có ${done.size} lượt trong cache).`);

  mkdirSync(resolve(cache, ".."), { recursive: true });
  await runPipeline(cases, args.runs, deps, {
    gapMs: args.gapMs,
    done,
    onRecord: (record) => {
      appendFileSync(cache, `${JSON.stringify(record)}\n`);
      records.push(record);
      console.log(
        `  ${records.length}/${total} ${record.caseId}#${record.run} ${record.verdict} ${record.providerFailures.join(",")}`,
      );
    },
  });

  const meta: RunMeta = {
    date,
    set: args.set,
    ...(args.frozen ? { frozen: args.frozen } : {}),
    ...(args.rerunReason ? { rerunReason: args.rerunReason } : {}),
    commit,
    dirty,
    models,
    promptVersion: PROMPT_VERSION,
    rulesVersion: RULES_VERSION,
    interrupted: records.length < total,
    ...(args.ids ? { ids: cases.map((c) => c.id) } : {}),
  };
  const score = scorePipeline(records, cases);
  await writeFormatted(
    `${base}.json`,
    "json",
    JSON.stringify(
      {
        kind: "pipeline",
        ...meta,
        casesSha256: casesSha,
        cases: cases.length,
        runsPerCase: args.runs,
        gapMs: args.gapMs,
        reasoningEffort: env.data.GROQ_REASONING_EFFORT,
        lookups: "off",
        score,
        records,
      },
      null,
      2,
    ),
  );
  const summary = formatPipelineSummary(meta, score);
  await writeFormatted(`${base}-summary.md`, "markdown", summary);
  const title = `tập ${args.set}, ${date}, commit ${commit}`;
  await writeFormatted(`${base}-grading.md`, "markdown", formatGradingSheet(title, records, cases));
  console.log(`\n${summary}\nKết quả: ${base}.json (bảng chấm: ${base}-grading.md)`);
  return 0;
}

function readRecords(path: string): PipelineRunRecord[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8")
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => JSON.parse(line) as PipelineRunRecord);
}

/** Formatted with the repo's Prettier config so `npm run verify` stays green once committed. */
async function writeFormatted(path: string, parser: "json" | "markdown", text: string) {
  mkdirSync(resultsDir, { recursive: true });
  const config = (await resolveConfig(path)) ?? {};
  writeNewFile(path, await format(text, { ...config, parser }));
}

/** Collects the facts of eval-suite §4.2 and throws unless the run is allowed. */
function guardHeldout(args: PipelineArgs, casesSha: string): string[] {
  // Unlike `git`, a failure here must stop the run, and the leading column of status must survive.
  const read = (argv: string[]) => execFileSync("git", argv, { cwd: root, encoding: "utf8" });
  const results = existsSync(resultsDir)
    ? readdirSync(resultsDir)
        .filter((name) => name.endsWith(".json"))
        .map((name) => ({ name, text: readFileSync(resolve(resultsDir, name), "utf8") }))
    : [];
  const previousRuns = previousHeldoutRuns(results, casesSha);
  checkHeldout({
    frozen: args.frozen,
    head: read(["rev-parse", "HEAD"]).trim(),
    recorded: readFreezeSha(readFileSync(resolve(root, "docs/research/result.md"), "utf8")),
    blocking: blockingChanges(
      read(["status", "--porcelain", "--no-renames", "--untracked-files=all"]),
    ),
    previousRuns,
    rerunReason: args.rerunReason,
  });
  return previousRuns;
}

function git(args: string[]): string {
  try {
    return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

main().then(
  (code) => process.exit(code),
  (error: unknown) => {
    // Our own messages never contain the key; anything else prints only its message.
    if (error instanceof ArgError || error instanceof CaseFileError || error instanceof Error) {
      console.error(`Lỗi: ${error.message}`);
    } else {
      console.error("Lỗi không rõ.");
    }
    process.exit(1);
  },
);
