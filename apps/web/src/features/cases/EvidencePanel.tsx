import { useId, type ReactNode } from "react";
import type { CaseDetail } from "@scamshield/shared";
import { CARD, CARD_PADDING } from "../../components/card-style";
import { IndicatorCard } from "../../components/IndicatorCard";
import { SignalList } from "../../components/SignalList";
import { VerdictBadge } from "../../components/VerdictBadge";
import { vi } from "../../copy/vi";
import type { ResultViewModel } from "../analysis/view-model";

export function Block({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-bold text-text-muted">{heading}</h3>
      {children}
    </div>
  );
}

/**
 * One band of the evidence card. The bands share the card's spare height evenly and are told apart by
 * a hairline: the first hugs the title, the last hugs the bottom edge, the rest are centred.
 */
function Band({ children }: { children: ReactNode }) {
  return (
    <div className="flex grow flex-col justify-center py-5 first:justify-start first:pt-0 last:justify-end last:pb-0">
      {children}
    </div>
  );
}

/**
 * The data and the deterministic checks (SO-05-AC03). Everything from the message or the reporter is
 * text: no link, no markup (P5).
 */
export function EvidencePanel({ detail, view }: { detail: CaseDetail; view: ResultViewModel }) {
  const t = vi.ops.detail;
  const id = useId();
  const { analysis } = detail;
  const signals = view.signals.filter((signal) => signal.source === "deterministic");
  const risks = analysis.riskTypes.map((risk) => vi.ops.list.riskType[risk]).join(", ");
  // The shared view model gives brands no card: without an address nothing else would name them.
  const brands = analysis.indicators.filter((i) => i.type === "brand").map((i) => i.value);

  return (
    <section aria-labelledby={id} className={`${CARD} ${CARD_PADDING} flex min-w-0 flex-col gap-5`}>
      <h2 id={id} className="border-b border-border pb-3 text-lg font-bold">
        {t.evidenceHeading}
      </h2>

      {/* The column beside this one may be taller. The bands share that extra height evenly, so the
          card is airy from top to bottom and ends on the same line, not with a blank tail. */}
      <div className="flex flex-1 flex-col divide-y divide-border">
        <Band>
          <Block heading={t.contentHeading}>
            <p className="rounded-control bg-surface-subtle p-3 font-mono wrap-anywhere whitespace-pre-wrap">
              {detail.redactedContent}
            </p>
            {view.redactionNotice ? <p className="text-sm">{view.redactionNotice}</p> : null}
          </Block>
        </Band>

        <Band>
          <Block heading={t.noteHeading}>
            {detail.reporterNote ? (
              <p className="wrap-anywhere whitespace-pre-wrap">{detail.reporterNote}</p>
            ) : (
              <p className="text-text-muted">{t.noNote}</p>
            )}
          </Block>
        </Band>

        <Band>
          <Block heading={t.engineHeading}>
            <div>
              <VerdictBadge verdict={analysis.verdict} />
            </div>
            {/* Only the hard-evidence note: the other notes tell the sender to try again. */}
            {analysis.verdict === "high_risk" && analysis.inconclusiveReason ? (
              <p>{vi.result.llmSkippedNote}</p>
            ) : null}
            <p>
              {t.risks}: {risks || "—"}
            </p>
            <p>
              {t.rule}: {t.rules[analysis.rule]}
            </p>
          </Block>
        </Band>

        <Band>
          <Block heading={t.indicatorsHeading}>
            {brands.length > 0 ? (
              <p className="wrap-anywhere">{`${t.brands}: ${brands.join(", ")}`}</p>
            ) : null}
            {view.indicators.length > 0 ? (
              view.indicators.map((indicator, index) => (
                <IndicatorCard key={index} {...indicator} />
              ))
            ) : (
              <p className="text-text-muted">{vi.result.noIndicators}</p>
            )}
          </Block>
        </Band>

        <Band>
          <Block heading={t.checkSignalsHeading}>
            {signals.length > 0 ? (
              <SignalList signals={signals} />
            ) : (
              <p className="text-text-muted">{vi.result.noSignals}</p>
            )}
          </Block>
        </Band>
      </div>
    </section>
  );
}
