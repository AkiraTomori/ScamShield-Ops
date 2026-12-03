import type { CheckStatus as Status } from "@scamshield/shared";
import { CheckStatus } from "./CheckStatus";

type Item = { name: string; status: Status; detail: string | null };

/** P5: the value came from the message. It is text, never a link, and wraps anywhere. */
export function IndicatorCard({ value, checks }: { value: string; checks: Item[] }) {
  return (
    <div className="overflow-hidden rounded-card border border-border bg-bg shadow-xs">
      <p className="bg-surface-subtle px-3 py-2 font-mono font-semibold wrap-anywhere">{value}</p>
      {checks.length > 0 ? (
        // Hairlines come from the gap over a border-coloured ground; a lone last cell spans both columns.
        <ul className="grid gap-px border-t border-border bg-border sm:grid-cols-2">
          {checks.map((check, index) => (
            <li key={index} className="bg-bg px-3 py-2 text-sm sm:last:odd:col-span-2">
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
