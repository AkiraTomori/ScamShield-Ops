import type { Metadata } from "next";
import { Disclaimer } from "../../components/Disclaimer";
import { PublicHeader } from "../../components/PublicHeader";
import { vi } from "../../copy/vi";
import { CaseStatusFeature } from "../../features/lookup/CaseStatusFeature";

export const metadata: Metadata = { title: `${vi.caseStatus.nav} · ${vi.productName}` };

const COLUMN = "mx-auto w-full max-w-2xl px-4";

export default function CaseStatusPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader current="lookup" />
      <div className="bg-linear-to-b from-primary-subtle to-page pt-8 pb-16 sm:pt-12">
        <div className={`${COLUMN} animate-fade-up motion-reduce:animate-none`}>
          <h1 className="text-xl font-bold">{vi.caseStatus.heading}</h1>
        </div>
      </div>
      <main className={`${COLUMN} -mt-10 flex flex-1 flex-col gap-3 pb-8`}>
        <CaseStatusFeature />
      </main>
      <footer className={`${COLUMN} pb-6`}>
        <Disclaimer />
      </footer>
    </div>
  );
}
