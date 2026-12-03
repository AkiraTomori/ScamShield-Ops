const SHIMMER =
  "rounded-control bg-surface-subtle bg-linear-to-r from-surface-subtle via-border to-surface-subtle bg-shimmer animate-shimmer motion-reduce:animate-none";

/** Placeholder lines. Decorative: the caller announces the waiting state in text. */
export function Skeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-2">
      <div className={`h-8 w-2/3 ${SHIMMER}`} />
      <div className={`h-4 w-full ${SHIMMER}`} />
      <div className={`h-4 w-5/6 ${SHIMMER}`} />
    </div>
  );
}
