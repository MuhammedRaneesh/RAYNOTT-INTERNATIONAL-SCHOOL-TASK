import Link from "next/link";
import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { NEWS_ITEMS } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function LatestNews() {
  return (
    <section id="news" className="py-16 lg:py-22 bg-mist scroll-mt-28">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Latest News &amp; Events
          </h2>
          <Button asChild variant="outline" size="default" className="self-start sm:self-auto shrink-0">
            <Link href="/news">View All</Link>
          </Button>
        </div>

        {/* Clean editorial horizontal ledger */}
        <div className="border-t border-line divide-y divide-line">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.slug}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start group"
            >
              <div className="md:col-span-3">
                <time className="font-display text-[15px] font-bold text-primary tabular-nums">
                  {item.date}
                </time>
              </div>
              <div className="md:col-span-7 flex flex-col gap-1.5">
                <h3 className="font-display text-[21px] sm:text-[22px] font-bold text-dark leading-snug group-hover:text-primary transition-colors">
                  <Link href={`/news/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="text-[15px] leading-[1.6] text-muted-foreground max-w-[60ch]">
                  {item.description}
                </p>
              </div>
              <div className="md:col-span-2 md:flex md:justify-end pt-1">
                <Link
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-dark group-hover:text-primary transition-colors whitespace-nowrap"
                >
                  <span>Read Details</span>
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
