"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useSyncExternalStore } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  LockIcon,
  LogOutIcon,
} from "lucide-react";
import {
  AUTH_STORAGE_KEY,
  clearLocalSession,
  getStoredUser,
  ROLE_REDIRECT_PATHS,
} from "@/lib/auth-api";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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

export function ParentCornerGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const storedRaw = useSyncExternalStore(
    subscribeAuthStorage,
    getSnapshotString,
    () => null
  );

  const user = storedRaw ? getStoredUser() : null;

  if (user?.role === "parent") {
    return <>{children}</>;
  }

  const isWrongRole = user !== null;

  const handleSwitchToParent = () => {
    clearLocalSession();
    router.push("/login?role=parent");
  };

  return (
    <section className="min-h-[calc(100vh-220px)] bg-mist flex items-center py-14 lg:py-20">
      <Container className="max-w-xl">
        <div className="rounded-[20px] border border-line bg-white p-7 sm:p-9 text-center shadow-[0_18px_46px_-26px_rgba(27,22,80,0.2)] flex flex-col items-center gap-4">
          <span
            className="inline-flex size-14 items-center justify-center rounded-full bg-mist border border-line text-primary"
            aria-hidden="true"
          >
            <LockIcon className="size-6" />
          </span>

          <Badge variant="secondary" className="text-[11.5px]">
            Parents Only
          </Badge>

          <h1 className="font-display text-[26px] sm:text-[32px] font-bold leading-tight text-dark text-balance">
            {isWrongRole
              ? "Parent account required"
              : "Sign in to view Parent Corner"}
          </h1>

          <p className="text-[15px] leading-[1.64] text-muted-foreground max-w-[44ch]">
            {isWrongRole
              ? `You are currently signed in as a ${user.role} (${user.identifier}). Parent Corner is available only to registered parent accounts.`
              : "Parent Corner contains fee details, circulars, PTM booking, and transport updates exclusively for registered parents."}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 w-full">
            {isWrongRole ? (
              <>
                <Button asChild variant="outline" size="lg" className="h-11 px-5">
                  <Link href={ROLE_REDIRECT_PATHS[user.role]}>
                    <ArrowLeftIcon className="size-4" />
                    <span>Go to {user.role} dashboard</span>
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="accent"
                  size="lg"
                  className="h-11 px-6"
                  onClick={handleSwitchToParent}
                >
                  <LogOutIcon className="size-4" />
                  <span>Switch to Parent login</span>
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="accent" size="lg" className="h-11 px-6">
                  <Link href="/login?role=parent">
                    <span>Parent Login</span>
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 px-5">
                  <Link href="/">Back to Home</Link>
                </Button>
              </>
            )}
          </div>

          <p className="mt-2 pt-4 border-t border-line w-full text-[12px] text-muted-foreground">
            Access is checked against the demo session stored in your browser.
          </p>
        </div>
      </Container>
    </section>
  );
}
