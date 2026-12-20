"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

const ACADEMICS_SUBNAV = [
  { label: "Overview", href: "/academics" },
  { label: "Pre-Primary", href: "/academics/pre-primary" },
  { label: "Primary", href: "/academics/primary" },
  { label: "Middle School", href: "/academics/middle" },
  { label: "Secondary", href: "/academics/secondary" },
  { label: "Senior Secondary", href: "/academics/senior-secondary" },
  { label: "Curriculum", href: "/academics/curriculum" },
  { label: "Learning Methods", href: "/academics/digital" },
  { label: "Support & Growth", href: "/academics/support" },
  { label: "Calendar", href: "/academics/calendar" },
];

export function AcademicsNavStrip() {
  const pathname = usePathname();

  return (
    <div className="bg-white border-b border-line">
      <Container className="py-2.5">
        <nav
          aria-label="Academics sub-pages"
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex flex-nowrap items-center gap-x-1.5 min-w-max">
            {ACADEMICS_SUBNAV.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors whitespace-nowrap",
                      active
                        ? "bg-primary text-white"
                        : "text-muted-foreground hover:bg-mist hover:text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </div>
  );
}
