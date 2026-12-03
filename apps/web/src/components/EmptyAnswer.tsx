import type { ReactNode } from "react";
import { CARD } from "./card-style";

/**
 * Fills the answer column on wide screens before there is an answer, so the page does not look
 * half empty. Hidden below 1024px, where the answer would only push the form down.
 */
export function EmptyAnswer({
  icon,
  title,
  hint,
}: {
  icon: ReactNode;
  title: string;
  hint: string;
}) {
  return (
    <div
      className={`${CARD} hidden min-h-64 flex-1 flex-col items-center justify-center gap-3 border-dashed p-8 text-center lg:flex`}
    >
      <span aria-hidden="true" className="text-primary/40 [&_svg]:size-12">
        {icon}
      </span>
      <p className="text-lg font-bold">{title}</p>
      <p className="max-w-sm text-text-muted">{hint}</p>
    </div>
  );
}
