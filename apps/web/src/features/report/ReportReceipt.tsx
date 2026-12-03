import type { Ref } from "react";
import { CodeWithCopy } from "../../components/CodeWithCopy";
import { ExternalLinkIcon, SearchIcon } from "../../components/Icon";
import { vi } from "../../copy/vi";

const BOX =
  "flex animate-fade-up flex-col gap-3 rounded-card border border-border bg-bg p-4 shadow-sm motion-reduce:animate-none";

/** A new tab: leaving this page would lose the secret code. */
function LookupLink() {
  return (
    <a
      href="/tra-cuu"
      target="_blank"
      rel="noopener"
      className="group flex min-h-11 items-center gap-3 rounded-control border border-primary/30 bg-primary-subtle px-4 py-3 font-semibold text-primary transition duration-150 hover:border-primary hover:bg-primary/10 motion-reduce:transition-none"
    >
      <SearchIcon />
      <span className="flex flex-1 flex-col">
        <span>{vi.report.lookupLink}</span>
        <span className="text-sm font-normal text-text-muted">{vi.report.newTab}</span>
      </span>
      <ExternalLinkIcon />
    </a>
  );
}

/** After a new report: the only time the secret code is shown (SO-04-AC01, AC04). */
export function ReportSent({
  caseCode,
  secretCode,
  headingRef,
}: {
  caseCode: string;
  secretCode: string;
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  return (
    <div className={BOX}>
      <h3 ref={headingRef} tabIndex={-1} className="text-lg font-bold">
        {vi.report.sent}
      </h3>
      <CodeWithCopy label={vi.report.caseCode} code={caseCode} />
      <CodeWithCopy label={vi.report.secretCode} code={secretCode} />
      <p className="font-semibold">{vi.report.keepCodes}</p>
      <LookupLink />
    </div>
  );
}

/** The report already existed: no secret code (SO-04-AC03, report-flow §2.2). */
export function ReportAlreadySent({
  caseCode,
  headingRef,
}: {
  caseCode: string;
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  return (
    <div className={BOX}>
      <h3 ref={headingRef} tabIndex={-1} className="text-lg font-bold">
        {vi.report.alreadySent}
      </h3>
      <CodeWithCopy label={vi.report.caseCode} code={caseCode} />
      <p>{vi.report.useSavedSecret}</p>
      <p>{vi.report.secretLost}</p>
      <LookupLink />
    </div>
  );
}
