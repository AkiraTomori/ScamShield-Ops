import type { CheckStatus as Status } from "@scamshield/shared";
import { CheckStatus } from "./CheckStatus";

type Item = { name: string; status: Status; detail: string | null };

/** P5: the value came from the message. It is text, never a link, and wraps anywhere. */
export function IndicatorCard({ value, checks }: { value: string; checks: Item[] }) {
  return (
    <div className="overflow-hidden rounded-card border border-border bg-bg shadow-xs">
      <p className="bg-surface-subtle px-3 py-2 font-mono font-semibold wrap-anywhere">{value}</p>
      {checks.length > 0 ? (
        <ul className="flex flex-col divide-y divide-border">
          {checks.map((check, index) => (
            <li key={index} className="px-3 py-2 text-sm">
              <p>{check.name}</p>
              <CheckStatus status={check.status} />
              {check.detail ? (
                <p className="wrap-anywhere text-text-muted">{check.detail}</p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
