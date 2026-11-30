"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";
import {
  Home,
  Gamepad2,
  Target,
  Trophy,
  LineChart,
  Settings,
  Bell,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { Logo, StudentAvatar } from "./artwork";
import { useProgress } from "@/lib/progress-store";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/games", label: "Explore Games", icon: Gamepad2 },
  { href: "/missions", label: "My Missions", icon: Target },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/progress", label: "My Progress", icon: LineChart },
  { href: "/settings", label: "Settings", icon: Settings },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation" className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
              active
                ? "bg-primary text-white shadow-[0_4px_14px_rgba(40,85,232,0.35)]"
                : "text-navy/60 hover:bg-lavender-light hover:text-primary"
            }`}
          >
            <Icon size={20} strokeWidth={2.4} aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { student, levelInfo } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-navy/5 bg-white px-4 py-6 lg:flex">
        <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
          <Logo size={38} />
          <div>
            <span className="font-display text-lg font-black text-navy">
              ILMUplay
            </span>
            <p className="-mt-1 text-[10px] font-semibold uppercase tracking-wider text-primary/70">
              Play · Debug · Learn
            </p>
          </div>
        </Link>
        <NavLinks />
        <div className="mt-auto rounded-2xl bg-lavender-light p-4">
          <p className="font-display text-sm font-bold text-navy">
            {levelInfo.current}
          </p>
          <p className="text-xs font-semibold text-navy/50">
            {levelInfo.next
              ? `${levelInfo.percent}% to ${levelInfo.next}`
              : "Top level reached!"}
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${levelInfo.percent}%` }}
            />
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            className="absolute inset-0 bg-navy/40"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-pop-in absolute inset-y-0 left-0 flex w-72 flex-col bg-white px-4 py-6 shadow-lift">
            <div className="mb-6 flex items-center justify-between">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3"
              >
                <Logo size={36} />
                <span className="font-display text-lg font-black">ILMUplay</span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="btn-ghost p-2"
              >
                <X size={22} />
              </button>
            </div>
            <NavLinks onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-60">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-navy/5 bg-cream/85 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
            <button
              className="btn-ghost -ml-2 p-2 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base font-extrabold text-navy sm:text-lg">
                Welcome back, {student.name}!
              </p>
              <p className="hidden text-xs font-semibold text-navy/50 sm:block">
                {levelInfo.current}
              </p>
            </div>

            {/* XP indicator */}
            <div className="flex items-center gap-1.5 rounded-full bg-orange-light px-3 py-1.5" title="Total experience points">
              <Zap size={15} className="text-[#C77A1D]" fill="#C77A1D" aria-hidden="true" />
              <span className="text-sm font-extrabold text-[#C77A1D]">
                {student.xp}
              </span>
              <span className="hidden text-xs font-bold text-[#C77A1D]/70 sm:inline">
                XP
              </span>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                className="btn-ghost relative p-2.5"
                onClick={() => setNotificationsOpen((v) => !v)}
                aria-label={`Notifications${student.streak > 1 ? `, ${student.streak}-day streak active` : ""}`}
                aria-expanded={notificationsOpen}
              >
                <Bell size={20} />
                {student.streak > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-orange" aria-hidden="true" />
                )}
              </button>
              {notificationsOpen && (
                <div className="animate-pop-in absolute right-0 top-full mt-2 w-72 card p-4">
                  <p className="font-display text-sm font-bold">Notifications</p>
                  <div className="mt-2 space-y-2 text-sm text-navy/70">
                    <p className="rounded-xl bg-lavender-light px-3 py-2">
                      You&apos;re on a {student.streak}-day learning streak. Keep it going!
                    </p>
                    <p className="rounded-xl bg-white px-3 py-2 border border-navy/5">
                      New mission available in Wau Adventure.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <Link href="/settings" aria-label="Open settings and profile" className="shrink-0">
              <StudentAvatar avatar={student.avatar} size={40} />
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav (compact alternative to sidebar) */}
      <BottomNav />
      <div className="h-16 lg:hidden" />
    </div>
  );
}

// Compact bottom navigation for small screens.
function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-navy/5 bg-white/95 py-1.5 backdrop-blur lg:hidden"
    >
      {NAV_ITEMS.slice(0, 5).map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-bold ${
              active ? "text-primary" : "text-navy/50"
            }`}
          >
            <Icon size={20} strokeWidth={2.4} aria-hidden="true" />
            {item.label.split(" ").slice(-1)}
          </Link>
        );
      })}
    </nav>
  );
}
