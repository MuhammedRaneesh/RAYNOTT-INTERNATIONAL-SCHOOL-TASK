"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { ABOUT_JUMP_LINKS } from "@/lib/about-data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

export function AboutNavStrip() {
  const pathname = usePathname();

  return (
    <div className="bg-white border-b border-line">
      <Container className="py-2.5">
        <nav
          aria-label="About Us sub-pages"
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex flex-nowrap items-center gap-x-1.5 min-w-max">
            {ABOUT_JUMP_LINKS.map((link) => {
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
