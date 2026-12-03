import { vi } from "../copy/vi";
import { LogoMark } from "./Logo";
import { PUBLIC_FRAME } from "./public-style";

/**
 * Header of the public pages. Both links are full loads, not client navigation: the browser then
 * warns before a secret code on screen would be lost.
 */
export function PublicHeader({ current }: { current: "home" | "lookup" }) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/85 backdrop-blur">
      <div className={`${PUBLIC_FRAME} flex items-center justify-between gap-2 py-2`}>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load, as for the link to /tra-cuu */}
        <a
          href="/"
          aria-current={current === "home" ? "page" : undefined}
          className="inline-flex min-h-11 items-center gap-2 text-lg font-bold text-text"
        >
          <LogoMark />
          {vi.productName}
        </a>
        <a
          href="/tra-cuu"
          aria-current={current === "lookup" ? "page" : undefined}
          className="inline-flex min-h-11 items-center rounded-control px-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-primary-subtle aria-[current=page]:bg-primary-subtle"
        >
          {vi.caseStatus.nav}
        </a>
      </div>
    </header>
  );
}
