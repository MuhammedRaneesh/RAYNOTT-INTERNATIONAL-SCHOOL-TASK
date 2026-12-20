import React from "react";
import { ABOUT_JUMP_LINKS } from "@/lib/about-data";
import { Container } from "@/components/ui/Container";

export function AboutNavStrip() {
  return (
    <div className="bg-white border-b border-line">
      <Container className="py-3">
        <nav aria-label="About page sections" className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex flex-nowrap items-center gap-x-5 lg:gap-x-6 min-w-max">
            {ABOUT_JUMP_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex py-1 text-[13px] font-semibold text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </div>
  );
}
