import type { ReactNode } from "react";
import type { Verdict } from "@scamshield/shared";
import { vi } from "../copy/vi";
import { VERDICT_STYLES } from "./verdict-style";

/**
 * Verdict, icon and meaning. The `aria-live` region belongs to the caller, because it has to exist
 * before the result arrives. `children` holds extra notes under the meaning.
 */
export function VerdictBanner({ verdict, children }: { verdict: Verdict; children?: ReactNode }) {
  const { Icon, className } = VERDICT_STYLES[verdict];
  return (
    <div
      className={`animate-fade-up rounded-card border border-l-8 border-current/25 border-l-current p-4 shadow-sm motion-reduce:animate-none sm:p-5 ${className}`}
    >
      <div className="flex items-center gap-3 text-xl">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-bg/70 [&_svg]:size-7">
          <Icon />
        </span>
        <h2 className="font-bold">{vi.verdict[verdict].label}</h2>
      </div>
      <p className="mt-3">{vi.verdict[verdict].explanation}</p>
      {children}
    </div>
  );
}
