import { Disclaimer } from "../components/Disclaimer";
import { PublicHeader } from "../components/PublicHeader";
import { ShieldCheckIcon } from "../components/Icon";
import { vi } from "../copy/vi";
import { AnalysisFeature } from "../features/analysis/AnalysisFeature";

const COLUMN = "mx-auto w-full max-w-2xl px-4";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader current="home" />
      <div className="bg-linear-to-b from-primary-subtle to-page pt-8 pb-20 sm:pt-12">
        <div className={`${COLUMN} flex items-start justify-between gap-4`}>
          <div className="flex animate-fade-up flex-col gap-3 motion-reduce:animate-none">
            <h1 className="text-xl font-bold">{vi.analysis.heading}</h1>
            <p className="text-text-muted">{vi.analysis.intro}</p>
          </div>
          <span aria-hidden="true" className="hidden text-primary/30 sm:block [&_svg]:size-16">
            <ShieldCheckIcon />
          </span>
        </div>
      </div>
      <main className={`${COLUMN} -mt-14 flex flex-1 flex-col gap-3 pb-8`}>
        <AnalysisFeature />
      </main>
      <footer className={`${COLUMN} pb-6`}>
        <Disclaimer />
      </footer>
    </div>
  );
}
