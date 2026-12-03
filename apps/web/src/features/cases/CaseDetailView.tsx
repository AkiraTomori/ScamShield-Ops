import Link from "next/link";
import type { CaseDetail } from "@scamshield/shared";
import { CARD, CARD_PADDING } from "../../components/card-style";
import { SeedBadge } from "../../components/SeedBadge";
import { vi } from "../../copy/vi";
import { toViewModel } from "../analysis/view-model";
import { formatUpdatedAt } from "../lookup/format-time";
import { AiPanel } from "./AiPanel";
import type { IndicatorsToConfirm } from "./DecisionForm";
import { DecisionSection } from "./DecisionSection";
import { EvidencePanel } from "./EvidencePanel";
import { LIST_PATH } from "./list-url";
import { RelatedCasesPanel } from "./RelatedCasesPanel";

/** Evidence beside the AI judgement and the decision from 1024px, evidence first (fraudops §5.2). */
export function CaseDetailView({
  detail,
  toConfirm,
}: {
  detail: CaseDetail;
  toConfirm: IndicatorsToConfirm;
}) {
  const t = vi.ops.detail;
  // The same labels and sentences as the sender's result; only the layout differs.
  const view = toViewModel(detail.analysis);

  return (
    <div className="flex flex-col gap-4">
      <Link
        href={LIST_PATH}
        className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-primary hover:underline"
      >
        {t.back}
      </Link>
      <div className={`${CARD} ${CARD_PADDING} flex flex-wrap items-center gap-x-4 gap-y-2`}>
        <h1 className="font-mono text-xl font-bold">{detail.caseCode}</h1>
        <span className="rounded-full border border-border-strong bg-surface-subtle px-3 py-0.5 text-sm font-semibold">
          {vi.ops.list.status[detail.status]}
        </span>
        <time dateTime={detail.createdAt} className="text-text-muted">
          {formatUpdatedAt(detail.createdAt)}
        </time>
        <span className="text-text-muted">
          {t.source} · {t.via[detail.channel]}
        </span>
        {detail.isSeed ? <SeedBadge /> : null}
      </div>
      {/* Evidence first, then the AI, then the decision: that is the reading order. From 1024px the
          evidence takes the left column and the AI and the decision stack on the right. The columns
          stretch to one height, and the decision card takes what is left, so both sides end on the
          same line. The related cases are a reference, below both. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-6">
        <EvidencePanel detail={detail} view={view} />
        <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
          <AiPanel detail={detail} view={view} />
          {/* Keyed so nothing typed for one case can show up on another. */}
          <DecisionSection
            key={detail.caseCode}
            caseCode={detail.caseCode}
            closed={detail.status === "closed"}
            decision={detail.decision}
            toConfirm={toConfirm}
          />
        </div>
      </div>
      <RelatedCasesPanel related={detail.relatedCases} />
    </div>
  );
}
