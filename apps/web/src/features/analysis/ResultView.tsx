import { useId, type ReactNode } from "react";
import type { AnalysisResult } from "@scamshield/shared/analysis";
import { Button } from "../../components/Button";
import { CARD, CARD_PADDING } from "../../components/card-style";
import { IndicatorCard } from "../../components/IndicatorCard";
import { RedactionNotice } from "../../components/RedactionNotice";
import { SignalList } from "../../components/SignalList";
import { SourceBadge } from "../../components/SourceBadge";
import { VerdictBanner } from "../../components/VerdictBanner";
import { vi } from "../../copy/vi";
import { toViewModel } from "./view-model";

function Section({
  heading,
  className = "",
  aside,
  children,
}: {
  heading: string;
  className?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      className={`flex flex-col gap-3 ${className || `${CARD} ${CARD_PADDING}`}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={id} className="text-lg font-bold">
          {heading}
        </h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

/**
 * The result block, in the order of ui-pages §2.3: verdict, why, signals, indicators. What to show
 * is decided by `toViewModel`. The advice and the actions are `ResultAdvice`, so a wide page can put
 * them beside the form (scamshield-ui §6).
 */
export function ResultAnalysis({
  result,
  onRetry,
}: {
  result: AnalysisResult;
  /** Unset: this result may not be replaced, so no retry button. */
  onRetry?: () => void;
}) {
  const view = toViewModel(result);

  return (
    <div className="flex flex-col gap-4">
      <VerdictBanner verdict={view.verdict}>
        {view.note ? <p className="mt-2 font-semibold">{view.note}</p> : null}
        {view.canRetry && onRetry ? (
          <div className="mt-3 flex justify-center">
            <Button variant="secondary" onClick={onRetry}>
              {vi.retry}
            </Button>
          </div>
        ) : null}
      </VerdictBanner>

      {view.redactionNotice ? <RedactionNotice text={view.redactionNotice} /> : null}

      {view.explanation ? (
        // AI text always has its badge and its own background (design-system §1).
        <Section
          heading={vi.result.explanationHeading}
          aside={<SourceBadge source="ai" />}
          className="rounded-card border border-source-ai/20 bg-source-ai-bg p-4 shadow-xs sm:p-5"
        >
          <p className="wrap-anywhere">{view.explanation}</p>
        </Section>
      ) : null}

      {/* Both sections always show: an empty one says so (ui-pages §2.3). */}
      <Section heading={vi.result.signalsHeading}>
        {view.signals.length > 0 ? (
          <SignalList signals={view.signals} />
        ) : (
          <p className="text-text-muted">{vi.result.noSignals}</p>
        )}
      </Section>

      <Section heading={vi.result.indicatorsHeading}>
        {view.indicators.length > 0 ? (
          view.indicators.map((indicator, index) => <IndicatorCard key={index} {...indicator} />)
        ) : (
          <p className="text-text-muted">{vi.result.noIndicators}</p>
        )}
      </Section>
    </div>
  );
}

/** What to do, then the report and "check another" actions (ui-pages §2.3, items 6 and 7). */
export function ResultAdvice({ result, actions }: { result: AnalysisResult; actions: ReactNode }) {
  const view = toViewModel(result);

  return (
    <div className="flex flex-col gap-4">
      {/* Fixed advice chosen by code, so no AI badge (SO-05-AC03). */}
      <Section heading={vi.result.recommendationsHeading}>
        <ol className="flex list-decimal flex-col gap-2 pl-6 marker:font-bold marker:text-primary">
          {view.recommendations.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ol>
      </Section>

      {actions}
    </div>
  );
}

/** All of it, one under the other: the order of ui-pages §2.3, and what the tests read. */
export function ResultView({
  result,
  actions,
  onRetry,
}: {
  result: AnalysisResult;
  actions: ReactNode;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <ResultAnalysis result={result} onRetry={onRetry} />
      <ResultAdvice result={result} actions={actions} />
    </div>
  );
}
