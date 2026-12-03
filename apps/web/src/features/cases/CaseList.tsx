import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseListPage, CaseListQuery } from "@scamshield/shared/ops";
import { CARD } from "../../components/card-style";
import { InboxIcon } from "../../components/Icon";
import { PAGE_LINK, PAGE_LINK_OFF } from "../../components/ops-style";
import { SeedBadge } from "../../components/SeedBadge";
import { VerdictBadge } from "../../components/VerdictBadge";
import { vi } from "../../copy/vi";
import { formatShortTime } from "../lookup/format-time";
import { CaseRow } from "./CaseRow";
import { caseHref, caseListHref, LIST_PATH, PARAM } from "./list-url";

const CELL = "px-4 py-3";
const LINK = "inline-flex min-h-11 items-center text-primary underline";

function Pagination({ page, query }: { page: CaseListPage; query: CaseListQuery }) {
  const t = vi.ops.list;
  const link = (target: number, label: string) =>
    target >= 1 && target <= page.totalPages ? (
      <Link href={caseListHref({ ...query, page: target })} className={PAGE_LINK}>
        {label}
      </Link>
    ) : (
      <span aria-disabled="true" className={PAGE_LINK_OFF}>
        {label}
      </span>
    );
  return (
    <nav aria-label={t.pagesLabel} className="flex items-center justify-end gap-3">
      {link(page.page - 1, t.previous)}
      <span className="text-sm text-text-muted">{t.pageOf(page.page, page.totalPages)}</span>
      {link(page.page + 1, t.next)}
    </nav>
  );
}

/** Nothing to show: said inside a card, so the page does not look broken. */
function EmptyBox({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${CARD} flex flex-col items-center gap-2 px-4 py-12 text-center text-text-muted`}
    >
      <span className="text-border-strong [&_svg]:size-10">
        <InboxIcon />
      </span>
      {children}
    </div>
  );
}

/** The queue as a table, or why there is nothing to show (ui-pages §5). */
export function CaseList({ page, query }: { page: CaseListPage; query: CaseListQuery }) {
  const t = vi.ops.list;
  if (!page.hasAnyCase)
    return (
      <EmptyBox>
        <p>{t.empty}</p>
      </EmptyBox>
    );
  if (page.items.length === 0) {
    return (
      <EmptyBox>
        <p>{t.noMatch}</p>
        {/* Every filter off, so this never leads back to the same empty view. */}
        <Link href={`${LIST_PATH}?${PARAM.status}=all`} className={LINK}>
          {t.clear}
        </Link>
      </EmptyBox>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      {/* The table scrolls, not the page, on a narrow window. */}
      <div className={`${CARD} overflow-x-auto`}>
        <table className="w-full min-w-2xl text-left text-sm">
          <thead className="bg-surface-subtle text-text-muted">
            <tr className="border-b border-border">
              {[
                t.columnCode,
                t.columnTime,
                t.verdictLabel,
                t.columnRisks,
                t.statusLabel,
                t.columnRelated,
              ].map((heading) => (
                <th key={heading} scope="col" className={`${CELL} font-semibold whitespace-nowrap`}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {page.items.map((item) => (
              <CaseRow key={item.caseCode} href={caseHref(item.caseCode)}>
                <th scope="row" className={`${CELL} whitespace-nowrap`}>
                  <div className="flex flex-col items-start gap-1">
                    {/* No prefetch: each one would be a session lookup per row. */}
                    <Link
                      href={caseHref(item.caseCode)}
                      prefetch={false}
                      className="font-mono font-semibold text-primary underline"
                    >
                      {item.caseCode}
                    </Link>
                    {item.isSeed ? <SeedBadge /> : null}
                  </div>
                </th>
                <td className={`${CELL} whitespace-nowrap`}>
                  <time dateTime={item.createdAt}>{formatShortTime(item.createdAt)}</time>
                </td>
                <td className={CELL}>
                  <VerdictBadge verdict={item.engineVerdict} />
                </td>
                <td className={CELL}>
                  {item.riskTypes.map((risk) => t.riskType[risk]).join(", ") || "—"}
                </td>
                <td className={CELL}>
                  {t.status[item.status]}
                  {item.decision ? (
                    <span className="block text-text-muted">{t.decision[item.decision]}</span>
                  ) : null}
                </td>
                <td className={CELL}>{item.relatedCount || "—"}</td>
              </CaseRow>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} query={query} />
    </div>
  );
}
