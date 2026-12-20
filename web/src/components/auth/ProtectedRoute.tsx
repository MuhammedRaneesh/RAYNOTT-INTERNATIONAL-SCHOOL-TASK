"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { Loader2Icon } from "lucide-react";
import { useSessionQuery } from "@/hooks/useAuth";
import { LOGIN_PATH, ROLE_REDIRECT_PATHS } from "@/lib/auth-config";
import type { UserRole } from "@/types/auth.types";

interface ProtectedRouteProps {
  allowedRole: UserRole;
  children: React.ReactNode;
}

export function ProtectedRoute({ allowedRole, children }: ProtectedRouteProps) {
  const router = useRouter();
  const { data: sessionData, isLoading } = useSessionQuery();
  const user = sessionData?.user ?? null;

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace(`${LOGIN_PATH}?role=${allowedRole}`);
      return;
    }

    if (user.role !== allowedRole) {
      router.replace(ROLE_REDIRECT_PATHS[user.role]);
    }
  }, [allowedRole, isLoading, router, user]);

  if (isLoading || !user || user.role !== allowedRole) {
    return (
      <section className="min-h-[calc(100vh-220px)] bg-mist flex items-center justify-center py-14">
        <div className="flex items-center gap-2.5 text-[14px] font-medium text-muted-foreground">
          <Loader2Icon className="size-5 animate-spin text-primary" />
          <span>Checking access...</span>
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
