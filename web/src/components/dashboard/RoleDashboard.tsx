"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useSyncExternalStore } from "react";
import {
  ArrowRightIcon,
  BellIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  ClipboardCheckIcon,
  FileTextIcon,
  GlobeIcon,
  GraduationCapIcon,
  LogOutIcon,
  ShieldCheckIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react";
import {
  AUTH_STORAGE_KEY,
  clearLocalSession,
  getStoredUser,
  type UserRole,
} from "@/lib/auth-api";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface StatCard {
  label: string;
  value: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface QuickLink {
  label: string;
  description: string;
  href: string;
}

interface RoleDashboardConfig {
  title: string;
  badgeLabel: string;
  subtitle: string;
  stats: StatCard[];
  quickLinks: QuickLink[];
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_DASHBOARD_CONFIG: Record<UserRole, RoleDashboardConfig> = {
  parent: {
    title: "Parent Dashboard",
    badgeLabel: "Parent Portal",
    subtitle: "Overview of your child's school updates, attendance, fees, and notices.",
    icon: UsersIcon,
    stats: [
      {
        label: "Attendance",
        value: "—",
        hint: "Connect ERP to view daily attendance",
        icon: ClipboardCheckIcon,
      },
      {
        label: "Fee Status",
        value: "—",
        hint: "Fee balance will appear after integration",
        icon: WalletIcon,
      },
      {
        label: "Upcoming PTM",
        value: "View Dates",
        hint: "Check Parent Corner for schedule",
        icon: CalendarDaysIcon,
      },
      {
        label: "Circulars",
        value: "Ready",
        hint: "Latest notices available on website",
        icon: BellIcon,
      },
    ],
    quickLinks: [
      {
        label: "Parent Corner",
        description: "Circulars, PTM slots, and guidelines",
        href: "/parent-corner",
      },
      {
        label: "Academic Calendar",
        description: "Key terms, exams, and holidays",
        href: "/academics/calendar",
      },
      {
        label: "News & Updates",
        description: "Announcements and school notices",
        href: "/news",
      },
      {
        label: "Contact Office",
        description: "Reach admissions, office, or accounts",
        href: "/contact",
      },
    ],
  },
  student: {
    title: "Student Dashboard",
    badgeLabel: "Student Portal",
    subtitle: "Your personal space for timetable, classes, assignments, and school activities.",
    icon: GraduationCapIcon,
    stats: [
      {
        label: "Today's Classes",
        value: "—",
        hint: "Timetable will appear after ERP setup",
        icon: BookOpenIcon,
      },
      {
        label: "Assignments",
        value: "—",
        hint: "Pending homework sync coming soon",
        icon: FileTextIcon,
      },
      {
        label: "Attendance",
        value: "—",
        hint: "Attendance summary not yet connected",
        icon: ClipboardCheckIcon,
      },
      {
        label: "School Events",
        value: "View Calendar",
        hint: "Explore upcoming campus events",
        icon: CalendarDaysIcon,
      },
    ],
    quickLinks: [
      {
        label: "Activities & Events",
        description: "Upcoming sports, cultural & club events",
        href: "/events",
      },
      {
        label: "Student Life",
        description: "Clubs, houses, leadership & wellbeing",
        href: "/student-life",
      },
      {
        label: "Gallery",
        description: "Campus photos and event highlights",
        href: "/gallery",
      },
      {
        label: "News & Updates",
        description: "Latest announcements and notices",
        href: "/news",
      },
    ],
  },
  staff: {
    title: "Staff Dashboard",
    badgeLabel: "Staff Portal",
    subtitle: "Faculty workspace for classes, attendance, notices, and school resources.",
    icon: ShieldCheckIcon,
    stats: [
      {
        label: "Assigned Classes",
        value: "—",
        hint: "Class roster will load from ERP",
        icon: BookOpenIcon,
      },
      {
        label: "Attendance Log",
        value: "—",
        hint: "Daily register not yet connected",
        icon: ClipboardCheckIcon,
      },
      {
        label: "Leave Balance",
        value: "—",
        hint: "HR leave module coming soon",
        icon: CalendarDaysIcon,
      },
      {
        label: "Staff Notices",
        value: "Ready",
        hint: "Browse published school updates",
        icon: BellIcon,
      },
    ],
    quickLinks: [
      {
        label: "News & Circulars",
        description: "Published school notices and stories",
        href: "/news",
      },
      {
        label: "Activities & Events",
        description: "School calendar and upcoming programmes",
        href: "/events",
      },
      {
        label: "Careers & HR Info",
        description: "Open positions and staff benefits",
        href: "/careers",
      },
      {
        label: "Contact Directory",
        description: "School office and campus contacts",
        href: "/contact",
      },
    ],
  },
};

function subscribeAuthStorage(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = (e: StorageEvent) => {
    if (e.key === null || e.key === AUTH_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

function getSnapshotString(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function RoleDashboard({ role }: { role: UserRole }) {
  const router = useRouter();
  const storedRaw = useSyncExternalStore(
    subscribeAuthStorage,
    getSnapshotString,
    () => null
  );

  const user = storedRaw ? getStoredUser() : null;
  const isMatchingRole = user?.role === role;
  const config = ROLE_DASHBOARD_CONFIG[role];
  const RoleIcon = config.icon;

  const handleLogout = () => {
    clearLocalSession();
    router.push(`/login?role=${role}`);
  };

  return (
    <div className="min-h-screen bg-mist flex flex-col">
      {/* Compact Portal Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-line">
        <Container className="h-[64px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <div
              className="relative flex h-9 w-8 shrink-0 items-center justify-center rounded-t-full rounded-b-[4px] bg-primary text-white"
              aria-hidden="true"
            >
              <span className="font-display text-[17px] font-bold leading-none mt-0.5">
                R
              </span>
              <span className="absolute right-1 top-1 size-1.5 rounded-full bg-accent" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-[15px] font-bold text-dark truncate leading-tight">
                {config.title}
              </p>
              <p className="text-[11.5px] text-muted-foreground truncate hidden sm:block">
                Raynott International School
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/">
                <GlobeIcon className="size-4" />
                <span>Website</span>
              </Link>
            </Button>
            {isMatchingRole ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleLogout}
              >
                <LogOutIcon className="size-4" />
                <span>Log out</span>
              </Button>
            ) : (
              <Button asChild variant="accent" size="sm">
                <Link href={`/login?role=${role}`}>Log in</Link>
              </Button>
            )}
          </div>
        </Container>
      </header>

      {/* Main Content */}
      <div className="flex-1 py-8 lg:py-10">
        <Container className="flex flex-col gap-7">
          {/* Welcome Banner */}
          <div className="rounded-[18px] bg-dark text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4 min-w-0">
              <span
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-white/12 border border-white/15 text-accent"
                aria-hidden="true"
              >
                <RoleIcon className="size-6" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <Badge variant="accent" className="text-[11px]">
                    {config.badgeLabel}
                  </Badge>
                  {isMatchingRole && user?.identifier && (
                    <span className="text-[12.5px] text-white/75 truncate">
                      {user.identifier}
                    </span>
                  )}
                </div>
                <h1 className="font-display text-[26px] sm:text-[32px] font-bold leading-tight text-white truncate">
                  {isMatchingRole && user
                    ? `Welcome, ${user.name}`
                    : config.title}
                </h1>
                <p className="mt-1 text-[14.5px] text-white/75 max-w-[58ch]">
                  {config.subtitle}
                </p>
              </div>
            </div>

            {!isMatchingRole && (
              <Button asChild variant="accent" size="lg" className="shrink-0">
                <Link href={`/login?role=${role}`}>
                  <span>Sign in as {role}</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
            )}
          </div>

          {/* Simple Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {config.stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-card border border-line bg-white p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-muted-foreground">
                      {stat.label}
                    </span>
                    <span
                      className="inline-flex size-8 items-center justify-center rounded-[8px] bg-mist text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="size-4" />
                    </span>
                  </div>
                  <p className="font-display text-[24px] font-bold text-dark leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[12.5px] text-muted-foreground leading-snug">
                    {stat.hint}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick Links & Blank Placeholder Notice */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 rounded-[16px] border border-line bg-white p-6">
              <h2 className="font-display text-[20px] font-bold text-dark mb-1">
                Dashboard workspace
              </h2>
              <p className="text-[14px] text-muted-foreground mb-5">
                This is a clean starter dashboard confirming role-based sign-in and redirection work end to end. Modules such as live attendance, fees, homework, and reports can be plugged in here next.
              </p>

              <div className="rounded-[12px] border border-dashed border-input bg-mist/60 px-5 py-8 text-center">
                <p className="font-display text-[16px] font-bold text-dark">
                  No records loaded yet
                </p>
                <p className="mt-1 text-[13.5px] text-muted-foreground max-w-[44ch] mx-auto">
                  Connect a school ERP backend when ready to populate live {role} data.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[16px] border border-line bg-white p-6">
              <h2 className="font-display text-[20px] font-bold text-dark mb-4">
                Quick links
              </h2>
              <ul className="divide-y divide-line">
                {config.quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group py-3 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-[14.5px] font-bold text-dark group-hover:text-primary transition-colors">
                          {item.label}
                        </p>
                        <p className="text-[12.5px] text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                      <ArrowRightIcon className="size-4 text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
