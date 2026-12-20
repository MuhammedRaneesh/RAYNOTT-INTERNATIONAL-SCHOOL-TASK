import type { Metadata } from "next";
import React, { Suspense } from "react";
import { Loader2Icon } from "lucide-react";
import { LoginView } from "@/components/auth/LoginView";

export const metadata: Metadata = {
  title: "Portal Login | Raynott International School",
  description:
    "Sign in to the Raynott International School portal as a Parent, Student, or Staff member.",
};

function LoginFallback() {
  return (
    <section className="min-h-[calc(100vh-140px)] bg-mist flex items-center justify-center p-6">
      <div className="flex items-center gap-2.5 text-[14px] font-medium text-muted-foreground">
        <Loader2Icon className="size-5 animate-spin text-primary" />
        <span>Loading login portal...</span>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginView />
    </Suspense>
  );
}
