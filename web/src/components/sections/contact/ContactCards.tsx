import Link from "next/link";
import React from "react";
import {
  ChevronRightIcon,
  ClockIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "lucide-react";
import { CONTACT_DESKS } from "@/lib/contact-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ContactCards() {
  return (
    <section className="bg-mist border-b border-line pt-5 pb-11 lg:pt-6 lg:pb-14">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <ChevronRightIcon className="size-3.5 opacity-60" />
              <span className="font-semibold text-primary" aria-current="page">
                Contact Us
              </span>
            </li>
          </ol>
        </nav>

        <div className="flex items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
              We would love to hear from you
            </h1>
            <p className="mt-3 text-[16px] sm:text-[17.5px] leading-[1.64] text-muted-foreground max-w-[58ch] text-pretty">
              Reach out to our admissions desk, school office, or accounts team — or schedule a visit to experience Raynott International School in person.
            </p>
          </div>

          <div className="hidden lg:flex items-end gap-3 shrink-0" aria-hidden="true">
            <span className="w-11 h-16 rounded-t-full border-2 border-primary/25 bg-white/50" />
            <span className="size-3 rounded-full bg-accent mb-1" />
          </div>
        </div>

        {/* 1. Three Contact Cards */}
        <div
          id="contact-desks"
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 scroll-mt-32"
        >
          {CONTACT_DESKS.map((desk) => (
            <article
              key={desk.id}
              className={cn(
                "flex flex-col h-full overflow-hidden rounded-[16px] border bg-white",
                desk.accent
                  ? "border-primary/40 shadow-[0_14px_34px_-20px_rgba(58,46,156,0.28)]"
                  : "border-line shadow-[0_4px_20px_-12px_rgba(27,22,80,0.1)]"
              )}
            >
              <div
                className={cn(
                  "h-1.5 w-full",
                  desk.accent ? "bg-accent" : "bg-primary/35"
                )}
                aria-hidden="true"
              />

              <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4">
                <div>
                  <h2 className="font-display text-[22px] font-bold text-dark leading-snug">
                    {desk.title}
                  </h2>
                  <p className="mt-1 text-[13.5px] text-muted-foreground">
                    {desk.subtitle}
                  </p>
                </div>

                <dl className="flex flex-col gap-3 pt-1 flex-1">
                  <div className="flex items-start gap-3">
                    <span
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-mist text-primary"
                      aria-hidden="true"
                    >
                      <PhoneIcon className="size-4" />
                    </span>
                    <div>
                      <dt className="text-[11.5px] font-semibold text-muted-foreground">
                        Phone
                      </dt>
                      <dd className="text-[14.5px] font-semibold text-dark">
                        <a
                          href={desk.phoneHref}
                          className="hover:text-primary transition-colors whitespace-nowrap"
                        >
                          {desk.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-mist text-primary"
                      aria-hidden="true"
                    >
                      <MailIcon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11.5px] font-semibold text-muted-foreground">
                        Email
                      </dt>
                      <dd className="text-[14.5px] font-semibold text-dark break-words">
                        <a
                          href={`mailto:${desk.email}`}
                          className="hover:text-primary transition-colors"
                        >
                          {desk.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  {desk.hours && (
                    <div className="flex items-start gap-3">
                      <span
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-mist text-primary"
                        aria-hidden="true"
                      >
                        <ClockIcon className="size-4" />
                      </span>
                      <div>
                        <dt className="text-[11.5px] font-semibold text-muted-foreground">
                          Office hours
                        </dt>
                        <dd className="text-[14px] font-medium text-dark">
                          {desk.hours}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>

                {desk.whatsappHref && (
                  <div className="pt-2">
                    <Button asChild variant="whatsapp" size="default" className="w-full h-10">
                      <a
                        href={desk.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircleIcon className="size-4" />
                        <span>{desk.whatsappLabel ?? "WhatsApp"}</span>
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
