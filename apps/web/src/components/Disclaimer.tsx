import { vi } from "../copy/vi";
import { InfoCircleIcon } from "./Icon";

export function Disclaimer() {
  return (
    <p className="flex items-start gap-2 rounded-card bg-surface-subtle p-3 text-sm text-text-muted">
      <span className="mt-0.5">
        <InfoCircleIcon />
      </span>
      <span>{vi.disclaimer}</span>
    </p>
  );
}
