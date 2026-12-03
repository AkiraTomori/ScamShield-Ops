import { Disclaimer } from "../components/Disclaimer";
import { PublicHeader } from "../components/PublicHeader";
import { PUBLIC_FRAME } from "../components/public-style";
import { ShieldCheckIcon } from "../components/Icon";
import { vi } from "../copy/vi";
import { AnalysisFeature } from "../features/analysis/AnalysisFeature";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader current="home" />
      <div className="bg-linear-to-b from-primary-subtle to-page pt-8 pb-20 sm:pt-12">
        <div className={`${PUBLIC_FRAME} flex items-start justify-between gap-6`}>
          <div className="flex max-w-2xl animate-fade-up flex-col gap-3 motion-reduce:animate-none">
            <h1 className="text-xl font-bold sm:text-2xl">{vi.analysis.heading}</h1>
            <p className="text-text-muted">{vi.analysis.intro}</p>
          </div>
          <span aria-hidden="true" className="hidden text-primary/30 sm:block [&_svg]:size-20">
            <ShieldCheckIcon />
          </span>
        </div>
      </div>
      <main className={`${PUBLIC_FRAME} -mt-14 flex flex-1 flex-col gap-3 pb-8`}>
        <AnalysisFeature />
      </main>
      <footer className={`${PUBLIC_FRAME} pb-6`}>
        <Disclaimer />
      </footer>
    </div>
  );
}
