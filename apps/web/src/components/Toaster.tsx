"use client";

import { Toaster as Sonner, toast as show } from "sonner";
import { vi } from "../copy/vi";
import { CheckCircleIcon, CloseIcon, ExclamationCircleIcon } from "./Icon";

type Tone = "info" | "error";

/** How long a notice stays: long enough to read once, errors a little longer. */
const DURATION_MS: Record<Tone, number> = { info: 4_000, error: 7_000 };

/**
 * Shows a short pop-up that closes by itself. The same words again update the one on screen instead
 * of stacking another. `sonner` does the timing, the pause on hover and focus, the swipe to dismiss
 * and the live region.
 */
export function toast(message: string, tone: Tone = "info"): void {
  // `success` is only the library's name for the calm kind: the look below is ours, not a colour.
  const send = tone === "error" ? show.error : show.success;
  send(message, { id: message, duration: DURATION_MS[tone] });
}

const BASE = "flex w-full items-start gap-3 rounded-card border py-3 pr-12 pl-4 shadow-xl";

/**
 * Mounted once, in the root layout. `unstyled` drops the library's own colours (it ships a green
 * for success), so everything here comes from the tokens (design-system §2).
 */
export function Toaster() {
  return (
    <Sonner
      position="top-right"
      theme="light"
      visibleToasts={3}
      // Below the sticky header (about 60px), so a notice never covers the sign-out button.
      offset={{ top: 76, right: 24, bottom: 24, left: 24 }}
      mobileOffset={{ top: 72, right: 16, bottom: 16, left: 16 }}
      customAriaLabel={vi.toast.region}
      closeButton
      icons={{
        success: <CheckCircleIcon />,
        error: <ExclamationCircleIcon />,
        close: <CloseIcon />,
      }}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: vi.toast.close,
        classNames: {
          toast: `${BASE} font-sans`,
          success: "border-border bg-bg text-text [&_[data-icon]]:text-primary",
          error: "border-danger/40 bg-verdict-high-risk-bg text-danger",
          icon: "mt-0.5 text-lg",
          content: "flex-1 py-0.5 font-semibold",
          title: "wrap-anywhere",
          closeButton:
            "absolute top-0.5 right-0.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-control text-text-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-text motion-reduce:transition-none",
        },
      }}
    />
  );
}
