import type { Metadata } from "next";
import { Disclaimer } from "../../components/Disclaimer";
import { PublicHeader } from "../../components/PublicHeader";
import { PUBLIC_FRAME } from "../../components/public-style";
import { vi } from "../../copy/vi";
import { CaseStatusFeature } from "../../features/lookup/CaseStatusFeature";

export const metadata: Metadata = { title: `${vi.caseStatus.nav} · ${vi.productName}` };

export default function CaseStatusPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader current="lookup" />
      <div className="bg-linear-to-b from-primary-subtle to-page pt-8 pb-16 sm:pt-12">
        <div className={`${PUBLIC_FRAME} animate-fade-up motion-reduce:animate-none`}>
          <h1 className="text-xl font-bold sm:text-2xl">{vi.caseStatus.heading}</h1>
        </div>
      </div>
      <main className={`${PUBLIC_FRAME} -mt-10 flex flex-1 flex-col gap-3 pb-8`}>
        <CaseStatusFeature />
      </main>
      <footer className={`${PUBLIC_FRAME} pb-6`}>
        <Disclaimer />
      </footer>
    </div>
  );
}
