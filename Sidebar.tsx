"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarProps = {
  isOpen: boolean;
};

const NAV_ITEMS: { label: string; href: string }[] = [
  { label: "Home", href: "/overview" },
  { label: "About", href: "/about" },
  { label: "Career", href: "/career" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact me", href: "/contact" },
];

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <aside className="sticky top-14 h-[calc(100vh-56px)] w-64 shrink-0 px-3 py-4" aria-label="사이드바">
      <div className="relative h-full rounded-2xl border border-white/30 bg-white/60 backdrop-blur-md ring-1 ring-white/40 shadow-xl shadow-black/10">
        <div
          className="pointer-events-none absolute inset-x-3 top-3 h-8 rounded-xl bg-gradient-to-r from-rose-200 via-orange-200 to-amber-200 opacity-70 blur-sm"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col gap-2 p-4">
          <div className="mb-2 px-2 text-sm font-semibold tracking-tight text-gray-700">Navigation</div>
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ label, href }) => {
              const isActive = pathname === href || pathname.startsWith(href + "/");
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "group flex items-center justify-between gap-2 rounded-xl px-3 py-2 transition-all",
                      "ring-1 ring-transparent",
                      isActive
                        ? "bg-gradient-to-r from-rose-200 via-orange-200 to-amber-200 text-gray-900 shadow-md"
                        : "text-gray-700 hover:text-gray-900 hover:bg-white/70 hover:ring-white/60",
                    ].join(" ")}
                  >
                    <span className="font-semibold tracking-tight">{label}</span>
                    <span
                      className={[
                        "transition-transform duration-300",
                        "text-gray-600",
                        "group-hover:translate-x-0.5",
                        isActive ? "translate-x-0.5" : "",
                      ].join(" ")}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}
