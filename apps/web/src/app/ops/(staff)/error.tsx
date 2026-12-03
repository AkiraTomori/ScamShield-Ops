"use client";

import { ErrorState } from "../../../components/ErrorState";
import { OPS_MAIN } from "../../../components/ops-style";
import { vi } from "../../../copy/vi";

// `retry` fetches and renders the segment again; `reset` would only redraw the failed result.
export default function CasesError({ retry }: { retry: () => void }) {
  return (
    <main className={OPS_MAIN}>
      <ErrorState message={vi.ops.list.failed} onRetry={retry} />
    </main>
  );
}
