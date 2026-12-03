"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InboxIcon, ShieldCheckIcon } from "./Icon";

const ICONS = { cases: InboxIcon, indicators: ShieldCheckIcon };

export type OpsNavItem = {
  href: string;
  label: string;
  icon: keyof typeof ICONS;
  /** Besides its own address, the item stays lit below these paths. */
  paths: readonly string[];
};

/** The FraudOps navigation. The current page is marked in words for assistive tech, not by colour alone. */
export function OpsNav({ items }: { items: readonly OpsNavItem[] }) {
  const pathname = usePathname();
  return (
    <nav className="flex w-full gap-1 overflow-x-auto">
      {items.map(({ href, label, icon, paths }) => {
        const Icon = ICONS[icon];
        const current = pathname === href || paths.some((path) => pathname.startsWith(`${path}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className="relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control px-3 text-sm font-semibold text-text-muted transition-colors duration-150 after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:bg-surface-subtle hover:text-text aria-[current=page]:bg-primary-subtle aria-[current=page]:text-primary aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none"
          >
            <Icon />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
