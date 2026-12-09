"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  NAV_INSIGHTS,
  NAV_MAIN,
  APP_NAME,
  APP_TAGLINE,
} from "@/lib/constants";
import { cn, percent } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icon";

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-brand-500/25">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_45%)]" />
        <span className="relative font-display text-[15px] font-bold text-white">L</span>
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-display text-[17px] font-bold tracking-tight text-ink-900 dark:text-white">
            {APP_NAME}
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-400">
            {APP_TAGLINE}
          </span>
        </span>
      )}
    </Link>
  );
}

function ThemeToggle() {
  const { settings, updateSettings } = useApp();
  const order = ["light", "dark", "system"] as const;
  const current = settings.theme;
  const icon = current === "light" ? "sun" : current === "dark" ? "moon" : "monitor";
  const label =
    current === "light" ? "Terang" : current === "dark" ? "Gelap" : "Mengikuti sistem";
  return (
    <button
      type="button"
      onClick={() => {
        const next = order[(order.indexOf(current) + 1) % order.length];
        updateSettings({ theme: next });
      }}
      className="btn-ghost h-9 w-9 rounded-xl p-0"
      title={`Tema: ${label}`}
      aria-label={`Ganti tema. Sekarang: ${label}`}
    >
      <Icon name={icon} className="h-[18px] w-[18px]" />
    </button>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      <nav className="space-y-1">
        {NAV_MAIN.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all",
                active
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20"
                  : "text-ink-600 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-800/70 dark:hover:text-white",
              )}
            >
              <Icon
                name={item.icon}
                className={cn(
                  "h-[18px] w-[18px]",
                  active ? "text-white" : "text-ink-400 group-hover:text-brand-500",
                )}
              />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300",
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="mt-6">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
          Insights
        </p>
        <nav className="space-y-1">
          {NAV_INSIGHTS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all",
                  active
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20"
                    : "text-ink-600 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-800/70 dark:hover:text-white",
                )}
              >
                <Icon
                  name={item.icon}
                  className={cn(
                    "h-[18px] w-[18px]",
                    active ? "text-white" : "text-ink-400 group-hover:text-brand-500",
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}

function SidebarFooter() {
  const { profile, stats, todayMinutes } = useApp();
  const goal = Math.max(profile.dailyGoalMinutes, 1);
  const progress = percent(todayMinutes, goal);
  return (
    <div className="mt-auto space-y-3 pt-6">
      <div className="rounded-2xl border bg-gradient-to-br from-brand-50 to-white p-3.5 dark:from-brand-950/40 dark:to-ink-900">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-ink-700 dark:text-ink-200">Target hari ini</span>
          <span className="font-bold text-brand-600 dark:text-brand-300">
            {todayMinutes}/{goal} mnt
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-200 dark:bg-ink-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500 transition-all"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-500 dark:text-ink-400">
          <Icon name="flame" className="h-3.5 w-3.5 text-amber-500" />
          <span className="font-semibold text-ink-700 dark:text-ink-200">{stats.streak} hari</span>
          streak belajar
        </div>
      </div>
      <Link
        href="/settings"
        className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-ink-100 dark:hover:bg-ink-800"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-sm font-bold text-white">
          {profile.name.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-ink-800 dark:text-ink-100">
            {profile.name}
          </span>
          <span className="block text-[11px] text-ink-400">Level {stats.level} · {stats.xp} XP</span>
        </span>
        <Icon name="settings" className="h-4 w-4 text-ink-400" />
      </Link>
    </div>
  );
}

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/courses": "Kursus",
  "/practice": "Latihan Soal",
  "/mock": "Simulasi Ujian",
  "/vocab": "Vocabulary",
  "/grammar": "Grammar",
  "/planner": "Study Planner",
  "/analytics": "Analitik",
  "/studio": "AI Question Studio",
  "/settings": "Pengaturan",
  "/placement": "Placement Test",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { stats, profile, hydrated } = useApp();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname.includes("/run")) {
    return <>{children}</>;
  }

  const title =
    PAGE_TITLES[pathname] ??
    (pathname.startsWith("/courses")
      ? "Kursus"
      : pathname.startsWith("/lesson")
        ? "Materi"
        : pathname.startsWith("/mock")
          ? "Simulasi Ujian"
          : "LinguaPrep");

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r bg-white px-4 py-5 dark:bg-ink-900 lg:flex">
        <div className="px-2">
          <Logo />
        </div>
        <div className="mt-7 flex-1 overflow-y-auto no-scrollbar">
          <NavList />
        </div>
        <SidebarFooter />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[290px] animate-fade-up flex-col border-r bg-white px-4 py-5 dark:bg-ink-900">
            <div className="flex items-center justify-between px-2">
              <Logo />
              <button
                className="btn-ghost h-9 w-9 rounded-xl p-0"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
              >
                <Icon name="x" />
              </button>
            </div>
            <div className="mt-6 flex-1 overflow-y-auto no-scrollbar">
              <NavList onNavigate={() => setMobileOpen(false)} />
            </div>
            <SidebarFooter />
          </aside>
        </div>
      )}

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-30 border-b bg-[rgb(var(--bg))]/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <button
              className="btn-ghost h-9 w-9 rounded-xl p-0 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
            >
              <Icon name="menu" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
                {APP_NAME}
              </p>
              <h1 className="truncate font-display text-lg font-bold text-ink-900 dark:text-white">
                {title}
              </h1>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="chip">
                <Icon name="flame" className="h-3.5 w-3.5 text-amber-500" />
                <span className="font-bold text-ink-700 dark:text-ink-200">{hydrated ? stats.streak : 0}</span>
                hari
              </span>
              <span className="chip">
                <Icon name="trophy" className="h-3.5 w-3.5 text-brand-500" />
                <span className="font-bold text-ink-700 dark:text-ink-200">Lv {hydrated ? stats.level : 1}</span>
              </span>
            </div>
            <ThemeToggle />
            <Link
              href="/settings"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-xs font-bold text-white"
              aria-label="Buka profil"
            >
              {profile.name.charAt(0).toUpperCase()}
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t bg-white/95 backdrop-blur-xl dark:bg-ink-900/95 lg:hidden">
        <div className="grid grid-cols-5">
          {NAV_MAIN.slice(0, 5).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold",
                  active ? "text-brand-600 dark:text-brand-300" : "text-ink-400",
                )}
              >
                <Icon name={item.icon} className="h-5 w-5" />
                {item.label.split(" ")[0]}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
