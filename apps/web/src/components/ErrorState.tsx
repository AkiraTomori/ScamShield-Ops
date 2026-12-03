import { vi } from "../copy/vi";
import { Button } from "./Button";
import { ExclamationCircleIcon } from "./Icon";

/** `onRetry` is optional: without it no retry button is shown. */
export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="flex animate-fade-in flex-col gap-3 rounded-card border border-danger/40 bg-verdict-high-risk-bg p-4 motion-reduce:animate-none"
    >
      <p className="flex items-start gap-2 text-danger">
        <span className="mt-0.5 text-lg">
          <ExclamationCircleIcon />
        </span>
        <span>{message}</span>
      </p>
      {onRetry ? (
        <div className="flex justify-center">
          <Button variant="secondary" onClick={onRetry}>
            {vi.retry}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
