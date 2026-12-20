import Link from "next/link";
import React from "react";
import { ChevronRightIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function PageHero({
  title,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative bg-mist border-b border-line overflow-hidden">
      {/* Subtle architectural arch line watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-20 -bottom-24 h-[340px] w-[260px] rounded-t-full border border-primary/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-10 -bottom-12 h-[230px] w-[180px] rounded-t-full bg-sky/35"
      />

      <Container className="relative pt-5 pb-9 lg:pt-6 lg:pb-11 flex flex-col gap-3.5">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((item) => (
              <li key={item.label} className="inline-flex items-center gap-1.5">
                <ChevronRightIcon className="size-3.5 opacity-60" />
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-primary">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl flex flex-col gap-3.5">
          <h1 className="font-display text-[34px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
            {title}
          </h1>
          <p className="text-[16.5px] sm:text-[18px] leading-[1.65] text-muted-foreground max-w-[62ch] text-pretty">
            {description}
          </p>
        </div>

        {children}
      </Container>
    </section>
  );
}
