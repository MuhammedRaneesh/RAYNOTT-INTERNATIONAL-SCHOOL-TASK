"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  AlertCircleIcon,
  GlobeIcon,
  GraduationCapIcon,
  Loader2Icon,
  LogOutIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useLogoutMutation, useSessionQuery } from "@/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/api-client";
import { LOGIN_PATH } from "@/lib/auth-config";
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
  const { data: sessionData } = useSessionQuery();
  const logoutMutation = useLogoutMutation({ clearCache: false });
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const user = sessionData?.user;
  const meta = ROLE_META[role];
  const RoleIcon = meta.icon;
  const isLoggingOut = logoutMutation.isPending || isRedirecting;

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setLogoutError(null);

    try {
      await logoutMutation.mutateAsync();
      setIsRedirecting(true);
      window.location.replace(`${LOGIN_PATH}?role=${role}`);
    } catch (error) {
      setIsRedirecting(false);
      setLogoutError(
        getApiErrorMessage(error, "Unable to log out. Please try again.")
      );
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
              disabled={isLoggingOut}
              onClick={() => void handleLogout()}
            >
              {isLoggingOut ? (
                <Loader2Icon className="size-4 animate-spin" />
              ) : (
                <LogOutIcon className="size-4" />
              )}
              <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
            </Button>
          </div>
        </Container>
      </header>

      <div className="flex-1 py-12 lg:py-16">
        <Container className="max-w-2xl">
          <div className="rounded-[18px] border border-line bg-white p-7 sm:p-9 flex flex-col gap-5">
            {logoutError && (
              <div
                role="alert"
                className="rounded-[10px] border border-destructive/30 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-destructive flex items-start gap-2"
              >
                <AlertCircleIcon className="size-4 shrink-0 mt-0.5" />
                <span>{logoutError}</span>
              </div>
            )}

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
