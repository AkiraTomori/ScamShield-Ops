import type { SignalSource } from "@scamshield/shared";
import { SourceBadge } from "./SourceBadge";

type Item = { label: string; source: SignalSource; evidence: string | null };

// The bar on the left repeats the badge: the same two colours mean the same two sources.
const BAR = {
  deterministic: "border-l-source-check",
  ai: "border-l-source-ai",
} satisfies Record<SignalSource, string>;

/** One row per signal, in the order given. Quoted text is shown as text only. */
export function SignalList({ signals }: { signals: Item[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {signals.map((signal, index) => (
        <li
          key={index}
          className={`flex flex-col gap-1 rounded-control border border-l-4 border-border bg-bg p-3 ${BAR[signal.source]}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium">{signal.label}</span>
            <SourceBadge source={signal.source} />
          </div>
          {signal.evidence ? (
            <p className="text-sm wrap-anywhere text-text-muted">“{signal.evidence}”</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
