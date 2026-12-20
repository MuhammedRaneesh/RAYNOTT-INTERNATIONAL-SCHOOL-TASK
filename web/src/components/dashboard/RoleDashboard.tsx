"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import {
  GlobeIcon,
  GraduationCapIcon,
  Loader2Icon,
  LogOutIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useLogoutMutation, useSessionQuery } from "@/hooks/useAuth";
import type { UserRole } from "@/types/auth.types";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ROLE_META: Record<
  UserRole,
  {
    title: string;
    badgeLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  parent: {
    title: "Parent Dashboard",
    badgeLabel: "Parent",
    icon: UsersIcon,
  },
  student: {
    title: "Student Dashboard",
    badgeLabel: "Student",
    icon: GraduationCapIcon,
  },
  staff: {
    title: "Staff Dashboard",
    badgeLabel: "Staff",
    icon: ShieldCheckIcon,
  },
};

function DashboardContent({ role }: { role: UserRole }) {
  const router = useRouter();
  const { data: sessionData } = useSessionQuery();
  const logoutMutation = useLogoutMutation();
  const user = sessionData?.user;
  const meta = ROLE_META[role];
  const RoleIcon = meta.icon;

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } finally {
      router.replace(`/login?role=${role}`);
    }
  };

  return (
    <div className="min-h-screen bg-mist flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-line">
        <Container className="h-[64px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <span
              className="relative flex h-9 w-8 shrink-0 items-center justify-center rounded-t-full rounded-b-[4px] bg-primary text-white"
              aria-hidden="true"
            >
              <span className="font-display text-[17px] font-bold leading-none mt-0.5">
                R
              </span>
              <span className="absolute right-1 top-1 size-1.5 rounded-full bg-accent" />
            </span>
            <span className="font-display text-[15px] font-bold text-dark truncate">
              {meta.title}
            </span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/">
                <GlobeIcon className="size-4" />
                <span>Website</span>
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={logoutMutation.isPending}
              onClick={() => void handleLogout()}
            >
              {logoutMutation.isPending ? (
                <Loader2Icon className="size-4 animate-spin" />
              ) : (
                <LogOutIcon className="size-4" />
              )}
              <span>Log out</span>
            </Button>
          </div>
        </Container>
      </header>

      <div className="flex-1 py-12 lg:py-16">
        <Container className="max-w-2xl">
          <div className="rounded-[18px] border border-line bg-white p-7 sm:p-9 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex size-11 items-center justify-center rounded-[12px] bg-mist border border-line text-primary"
                aria-hidden="true"
              >
                <RoleIcon className="size-5" />
              </span>
              <Badge variant="default" className="capitalize">
                {meta.badgeLabel}
              </Badge>
            </div>

            <div>
              <h1 className="font-display text-[26px] sm:text-[32px] font-bold text-dark leading-tight">
                Welcome, {user?.name ?? meta.title}
              </h1>
              <p className="mt-1.5 text-[14.5px] text-muted-foreground">
                Signed in successfully. Full dashboard modules will be built in a future task.
              </p>
            </div>

            <dl className="rounded-[12px] bg-mist border border-line p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13.5px]">
              <div>
                <dt className="text-muted-foreground font-medium">Email</dt>
                <dd className="font-semibold text-dark break-all">
                  {user?.email ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground font-medium">ID</dt>
                <dd className="font-semibold text-dark">
                  {user?.identifier ?? "—"}
                </dd>
              </div>
            </dl>

            <div className="pt-1">
              <Button asChild variant="outline" size="default">
                <Link href="/">Back to Website</Link>
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export function RoleDashboard({ role }: { role: UserRole }) {
  return (
    <ProtectedRoute allowedRole={role}>
      <DashboardContent role={role} />
    </ProtectedRoute>
  );
}
