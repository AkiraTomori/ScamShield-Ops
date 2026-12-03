import { unstable_rethrow } from "next/navigation";
import type { ReactNode } from "react";
import { LogoMark } from "../../../components/Logo";
import { OpsNav } from "../../../components/OpsNav";
import { vi } from "../../../copy/vi";
import { LogoutButton } from "../../../features/auth/LogoutButton";
import { LIST_PATH } from "../../../features/cases/list-url";
import { INDICATORS_PATH } from "../../../features/indicators/url";
import { getStaffSession } from "../../../server/ops-session";

const NAV = [
  { href: LIST_PATH, label: vi.ops.cases, icon: "cases", paths: [`${LIST_PATH}/ho-so`] },
  {
    href: INDICATORS_PATH,
    label: vi.ops.indicators.heading,
    icon: "indicators",
    paths: [],
  },
] as const;

// Shows who is signed in. It guards nothing: a layout does not rerun on client navigation, so every
// page calls requireStaffPage itself (fraudops §2).
export default async function StaffLayout({ children }: { children: ReactNode }) {
  // A failed lookup must not fail here, above the error boundary: the page repeats it and reports it.
  const session = await getStaffSession().catch((error: unknown) => {
    unstable_rethrow(error);
    return null;
  });
  if (!session) return children;
  // The same colour as the page, so the header reads as part of it. It stays on screen while the
  // list scrolls; the blur keeps what passes under it from showing through as noise.
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-page/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2 lg:px-8">
          <div className="flex items-center gap-2">
            <LogoMark />
            <span className="text-lg font-bold">{vi.ops.productName}</span>
          </div>
          <div className="order-3 w-full lg:order-2 lg:w-auto lg:flex-1">
            <OpsNav items={NAV} />
          </div>
          <div className="order-2 ml-auto flex items-center gap-2 lg:order-3">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-sm font-bold text-primary uppercase ring-1 ring-primary/20"
              >
                {session.displayName.slice(0, 1)}
              </span>
              <span className="text-sm font-semibold wrap-anywhere">{session.displayName}</span>
            </span>
            <span aria-hidden="true" className="h-5 w-px bg-border" />
            <LogoutButton />
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
