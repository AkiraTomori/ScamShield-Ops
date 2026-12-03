"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Button } from "../../components/Button";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { EmptyAnswer } from "../../components/EmptyAnswer";
import { ErrorState } from "../../components/ErrorState";
import { SearchIcon } from "../../components/Icon";
import {
  PUBLIC_ANSWER_COLUMN,
  PUBLIC_FORM_COLUMN,
  PUBLIC_GRID,
} from "../../components/public-style";
import { Skeleton } from "../../components/Skeleton";
import { vi } from "../../copy/vi";
import { ReportPanel } from "../report/ReportPanel";
import { InputPanel } from "./InputPanel";
import { ResultAdvice, ResultAnalysis } from "./ResultView";
import { analysisReducer, initialState, leavingLosesCodes } from "./state";
import { submitAnalysis } from "./submit-analysis";

/** After this long the page says the analysis is still running (ui-pages §2.2). */
const SLOW_AFTER_MS = 5_000;

export function AnalysisFeature() {
  const [state, dispatch] = useReducer(analysisReducer, initialState);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [confirming, setConfirming] = useState(false);
  const busy = state.status === "submitting";
  const { content, status } = state;

  // One request per stay in `submitting`; leaving the page cancels it.
  useEffect(() => {
    if (!busy) return;
    const request = new AbortController();
    const slow = setTimeout(() => dispatch({ type: "slow" }), SLOW_AFTER_MS);
    void submitAnalysis(content, { signal: request.signal }).then((outcome) =>
      dispatch({ type: "settled", outcome }),
    );
    return () => {
      clearTimeout(slow);
      request.abort();
    };
  }, [busy, content]);

  useEffect(() => {
    if (status === "invalid") textareaRef.current?.focus();
    // Scroll to the result but leave focus alone, so the verdict is not read twice.
    if (status === "result") {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      resultRef.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    }
  }, [status]);

  // Closing or leaving the page would lose the secret code as surely as editing the text.
  const guardLeaving = leavingLosesCodes(state);
  useEffect(() => {
    if (!guardLeaving) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [guardLeaving]);

  const shown = state.status === "result" || state.status === "reported" ? state.result : null;
  const sending = state.status === "result" && state.reporting === true;
  const locked = state.status === "reported" ? "reported" : sending ? "sending" : undefined;

  const another = () => {
    dispatch({ type: "reset" });
    textareaRef.current?.focus();
  };
  const submit = () => dispatch({ type: "submit" });
  const retry = () => {
    // The retry button disappears with its block; keep keyboard focus on the page.
    submitRef.current?.focus();
    submit();
  };

  // Wide: row 1 the form, row 2 the advice under it, row 3 takes the rest; the answer spans all three.
  return (
    <div className={`${PUBLIC_GRID} lg:grid-rows-[auto_auto_1fr]`}>
      <div className={PUBLIC_FORM_COLUMN}>
        <InputPanel
          content={content}
          fieldError={state.status === "invalid" ? state.fieldError : undefined}
          busy={busy}
          locked={locked}
          textareaRef={textareaRef}
          submitRef={submitRef}
          onChange={(next) => dispatch({ type: "edit", content: next })}
          onSubmit={submit}
        />
      </div>

      <div className={`${PUBLIC_ANSWER_COLUMN} lg:row-span-3`}>
        {/* Always mounted: a live region that appears already filled is often not read. */}
        <p aria-live="polite" className="sr-only">
          {shown ? vi.verdict[shown.verdict].label : ""}
        </p>

        {state.status === "submitting" ? (
          <div className="flex flex-col gap-2">
            <Skeleton />
            <div role="status">
              {state.slow ? <p className="text-sm text-text-muted">{vi.analysis.slow}</p> : null}
            </div>
          </div>
        ) : null}

        {state.status === "failed" ? (
          <ErrorState message={vi.analysis.failed} onRetry={retry} />
        ) : null}

        {state.status === "rateLimited" ? <ErrorState message={state.message} /> : null}

        {state.status === "editing" || state.status === "invalid" ? (
          <EmptyAnswer
            icon={<SearchIcon />}
            title={vi.analysis.emptyTitle}
            hint={vi.analysis.emptyHint}
          />
        ) : null}
        {/* Empty until there is a result: then it takes no space, so no gap under the empty card. */}
        <div ref={resultRef} className="empty:hidden">
          {shown ? <ResultAnalysis result={shown} onRetry={locked ? undefined : retry} /> : null}
        </div>
      </div>

      {shown ? (
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2 lg:mt-4">
          <ResultAdvice
            result={shown}
            actions={
              <ReportPanel
                key={shown.analysisId}
                analysisId={shown.analysisId}
                onSending={() => dispatch({ type: "reportStarted" })}
                onSettled={(secretShown) => dispatch({ type: "reportSettled", secretShown })}
                another={
                  <Button
                    variant="ghost"
                    disabled={sending}
                    onClick={() => (state.status === "reported" ? setConfirming(true) : another())}
                  >
                    {vi.analysis.another}
                  </Button>
                }
              />
            }
          />
        </div>
      ) : null}

      {confirming ? (
        <ConfirmDialog
          message={vi.report.confirmLeave}
          confirmLabel={vi.report.confirmAnother}
          cancelLabel={vi.report.confirmBack}
          onConfirm={() => {
            setConfirming(false);
            another();
          }}
          onCancel={() => setConfirming(false)}
        />
      ) : null}
    </div>
  );
}
