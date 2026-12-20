"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { cn } from "@/lib/utils";

const CHROMELESS_ROUTES = new Set(["/login"]);

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isChromeless =
    CHROMELESS_ROUTES.has(pathname) || pathname.startsWith("/dashboard");

  if (isChromeless) {
    return (
      <main id="main-content" className="min-h-screen flex-1">
        {children}
      </main>
    );
  }

  return (
    <>
      <Header />
      <main id="main-content" className={cn("flex-1 pb-16 md:pb-0")}>
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
    </>
  );
}
