/** Width and spacing shared by every FraudOps page, so the content does not jump between pages. */
export const OPS_MAIN = "mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 lg:px-8 lg:py-8";

/** A page-number link or a disabled stand-in, drawn as a small button. */
export const PAGE_LINK =
  "inline-flex min-h-11 items-center gap-1 rounded-control border border-border-strong bg-bg px-3 text-sm font-semibold text-text shadow-xs transition-colors duration-150 hover:bg-surface-subtle";
export const PAGE_LINK_OFF =
  "inline-flex min-h-11 items-center gap-1 rounded-control border border-border bg-surface-subtle px-3 text-sm font-semibold text-text-muted";

/**
 * A link to a case code: a small tinted button with an arrow, so it reads as pressable and is easy
 * to hit. The code stays real text; the arrow is decoration.
 */
export const CASE_LINK =
  "inline-flex min-h-11 items-center gap-1 rounded-control bg-primary-subtle px-3 font-mono text-sm font-semibold text-primary transition-colors duration-150 hover:bg-primary hover:text-bg";
