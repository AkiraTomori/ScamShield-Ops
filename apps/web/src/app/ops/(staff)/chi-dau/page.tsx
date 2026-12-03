import { listConfirmedIndicators, type StaffSession } from "@scamshield/core";
import { parseRuntimeDatabaseEnv } from "@scamshield/shared";
import { Suspense } from "react";
import { OPS_MAIN } from "../../../../components/ops-style";
import { vi } from "../../../../copy/vi";
import { CaseListSkeleton } from "../../../../features/cases/CaseListSkeleton";
import type { SearchParams } from "../../../../features/cases/list-url";
import { ConfirmedList } from "../../../../features/indicators/ConfirmedList";
import { indicatorsHref, parseIndicatorsPage } from "../../../../features/indicators/url";
import { getDeps } from "../../../../server/deps";
import { requireStaffPage } from "../../../../server/ops-session";

async function Indicators({ session, page }: { session: StaffSession; page: number }) {
  const env = parseRuntimeDatabaseEnv(process.env);
  if (!env.success) throw new Error("config_missing");
  const list = await listConfirmedIndicators(session, page, { db: getDeps(env.data).database.db });
  return <ConfirmedList page={list} />;
}

// The confirmed list (SO-08-AC03, ui-pages §7).
export default async function IndicatorsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const page = parseIndicatorsPage(await searchParams);
  const href = indicatorsHref(page);
  const session = await requireStaffPage(href);
  const t = vi.ops.indicators;
  return (
    <main className={OPS_MAIN}>
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold">{t.heading}</h1>
        <p className="text-text-muted">{t.intro}</p>
      </div>
      {/* Not loading.tsx, as on the case list: the session redirect must come first. */}
      <Suspense key={href} fallback={<CaseListSkeleton />}>
        <Indicators session={session} page={page} />
      </Suspense>
    </main>
  );
}
