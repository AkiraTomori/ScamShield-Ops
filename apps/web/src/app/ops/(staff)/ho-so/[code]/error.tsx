"use client";

import { ErrorState } from "../../../../../components/ErrorState";
import { OPS_MAIN } from "../../../../../components/ops-style";
import { vi } from "../../../../../copy/vi";

export default function CaseError({ retry }: { retry: () => void }) {
  return (
    <main className={OPS_MAIN}>
      <ErrorState message={vi.ops.detail.failed} onRetry={retry} />
    </main>
  );
}
