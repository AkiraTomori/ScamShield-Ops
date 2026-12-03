import type { ButtonHTMLAttributes, Ref } from "react";

const VARIANTS = {
  primary:
    "rounded-control border-primary bg-primary px-4 text-bg shadow-sm enabled:hover:border-primary-hover enabled:hover:bg-primary-hover",
  secondary:
    "rounded-control border-border-strong bg-bg px-4 text-text shadow-xs enabled:hover:bg-surface-subtle",
  ghost:
    "rounded-control border-transparent bg-transparent px-4 text-primary enabled:hover:bg-primary-subtle",
  // A control in a bar, next to links: the same size and colours as the navigation items.
  quiet:
    "rounded-control border-transparent bg-transparent px-3 text-sm text-text-muted enabled:hover:bg-surface-subtle enabled:hover:text-text",
  // The same, for a row action that removes something: calm until the pointer is on it, then red.
  quietDanger:
    "rounded-control border-transparent bg-transparent px-3 text-sm text-text-muted enabled:hover:bg-verdict-high-risk-bg enabled:hover:text-danger",
  // A suggestion that fills the text box: a pill, lighter than a button.
  chip: "rounded-full border-border-strong bg-bg px-4 text-sm font-medium text-text shadow-xs enabled:hover:border-primary enabled:hover:bg-primary-subtle enabled:hover:text-primary",
} as const;

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  variant?: keyof typeof VARIANTS;
  loading?: boolean;
  /** Replaces the label while loading. */
  loadingLabel?: string;
  ref?: Ref<HTMLButtonElement>;
};

export function Button({
  variant = "primary",
  loading = false,
  loadingLabel,
  type = "button",
  disabled,
  onClick,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled && !loading}
      aria-busy={loading || undefined}
      // Not `disabled` while loading: that would drop keyboard focus. Clicks are swallowed instead,
      // which also stops a submit button from submitting again.
      aria-disabled={loading || undefined}
      onClick={loading ? (event) => event.preventDefault() : onClick}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border py-2 font-semibold transition duration-150 enabled:active:translate-y-px motion-reduce:transition-none ${VARIANTS[variant]} ${
        // The loading label is what the user reads while waiting, so it keeps full contrast.
        loading ? "cursor-wait" : "cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
      }`}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
        />
      ) : null}
      {loading && loadingLabel ? loadingLabel : children}
    </button>
  );
}
