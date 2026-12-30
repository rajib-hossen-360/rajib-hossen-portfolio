"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/lib/profile-data";

const BASE_NAV_ITEMS = [
  { href: "/", label: "Index" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Journal" },
  { href: "/engineering-notes", label: "Notes" },
  { href: "/video-resume", label: "Video CV" },
  { href: "/contact", label: "Contact" },
];

interface NavbarProps {
  hasVideoResume?: boolean;
}

export function Navbar({ hasVideoResume = false }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = hasVideoResume
    ? BASE_NAV_ITEMS
    : BASE_NAV_ITEMS.filter((item) => item.href !== "/video-resume");

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-paper/95">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top folio utility strip */}
        <div className="hidden sm:flex items-center justify-between border-b border-stone/70 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <span>FOLIO // {PROFILE.name.toUpperCase()} — ENGINEERING JOURNAL</span>
          <span>
            {PROFILE.location.toUpperCase()} · {PROFILE.university.toUpperCase()} (CSE)
          </span>
        </div>

        {/* Main navigation row */}
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-baseline gap-2.5 text-ink no-underline"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center border border-ink bg-moss font-mono text-xs font-medium text-paper transition-colors group-hover:bg-oxide">
              {PROFILE.initials}
            </span>
            <span className="font-serif text-xl font-semibold tracking-tight">
              {PROFILE.name}
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "bg-moss text-paper"
                      : "text-ink hover:bg-paper-alt hover:text-moss"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center gap-2 border border-ink/30 bg-paper-alt px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] text-ink lg:hidden"
          >
            {mobileOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-stone bg-paper lg:hidden"
        >
          <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {navItems.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between border px-3 py-2.5 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                        active
                          ? "border-moss bg-moss text-paper"
                          : "border-stone bg-paper-alt text-ink hover:border-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] opacity-70">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
