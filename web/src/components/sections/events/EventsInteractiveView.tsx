"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  CalendarPlusIcon,
  CheckIcon,
  ChevronRightIcon,
  MapPinIcon,
} from "lucide-react";
import {
  EVENT_CATEGORIES,
  UPCOMING_EVENTS,
  type EventCategory,
  type UpcomingEvent,
} from "@/lib/events-data";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

function downloadEventIcs(event: UpcomingEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Raynott International School//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@raynottschool.edu`,
    `DTSTART;VALUE=DATE:${event.isoDate}`,
    `SUMMARY:${event.title} - Raynott International School`,
    `LOCATION:${event.location}`,
    `DESCRIPTION:${event.summary}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const CATEGORY_CHIP_STYLES: Record<Exclude<EventCategory, "All">, string> = {
  Sports: "bg-[#ECFDF3] text-[#15803D]",
  Cultural: "bg-[#FFF3E6] text-[#9A4700]",
  Academic: "bg-[#EEF0FF] text-primary",
  Festivals: "bg-[#EAF3FF] text-[#1D4ED8]",
  Competitions: "bg-[#F3E8FF] text-[#6B21A8]",
};

export function EventsInteractiveView() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>("All");
  const [addedIds, setAddedIds] = useState<string[]>([]);

  const visibleEvents =
    selectedCategory === "All"
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter((item) => item.category === selectedCategory);

  const featuredEvent = UPCOMING_EVENTS[0];

  const handleAddToCalendar = (event: UpcomingEvent) => {
    downloadEventIcs(event);
    setAddedIds((prev) => (prev.includes(event.id) ? prev : [...prev, event.id]));
    window.setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== event.id));
    }, 2600);
  };

  return (
    <>
      {/* Hero + Filter Bar */}
      <section className="relative bg-mist border-b border-line pt-5 pb-9 lg:pt-6 lg:pb-11">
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
                  Activities &amp; Events
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3.5">
              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
                Activities and events
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-[1.62] text-muted-foreground max-w-[58ch] text-pretty">
                A vibrant calendar of sports, cultural showcases, academic exhibitions, and national celebrations throughout the school year.
              </p>
            </div>

            {/* Next-up featured calendar stub */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 rounded-[16px] bg-dark text-white p-4 sm:p-5 border border-dark shadow-[0_16px_34px_-18px_rgba(27,22,80,0.4)]">
                <div className="flex flex-col items-center justify-center rounded-[12px] bg-white/10 border border-white/15 w-[64px] h-[64px] shrink-0">
                  <span className="text-[11px] font-bold tracking-[0.06em] text-accent">
                    {featuredEvent.month}
                  </span>
                  <span className="font-display text-[24px] font-bold leading-none tabular-nums">
                    {featuredEvent.day}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-semibold text-sky mb-0.5">
                    Next on the calendar
                  </p>
                  <p className="font-display text-[18px] font-bold leading-snug truncate">
                    {featuredEvent.title}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[12.5px] text-white/75 truncate">
                    <MapPinIcon className="size-3.5 shrink-0 text-accent" />
                    <span className="truncate">{featuredEvent.location}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mt-7 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter events by category"
              className="flex flex-wrap items-center gap-2"
            >
              {EVENT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count =
                  category === "All"
                    ? UPCOMING_EVENTS.length
                    : UPCOMING_EVENTS.filter((item) => item.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-btn border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-line bg-white text-dark hover:border-primary/50 hover:text-primary"
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        "text-[11px] tabular-nums",
                        isActive ? "text-white/80" : "text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[12.5px] font-medium text-muted-foreground shrink-0 tabular-nums">
              Showing {visibleEvents.length} of {UPCOMING_EVENTS.length} events
            </p>
          </div>
        </Container>
      </section>

      {/* Upcoming Events */}
      <section
        id="upcoming-events"
        className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
      >
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Upcoming events
              </h2>
              <p className="mt-1.5 text-[15px] text-muted-foreground">
                Save dates directly to your calendar file (.ics).
              </p>
            </div>
            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="text-[13px] font-semibold text-primary hover:underline cursor-pointer self-start sm:self-auto"
              >
                Show all categories
              </button>
            )}
          </div>

          {visibleEvents.length === 0 ? (
            <div className="rounded-card border border-line bg-mist p-8 text-center">
              <p className="font-display text-[19px] font-bold text-dark">
                No upcoming events in {selectedCategory}
              </p>
              <p className="mt-1.5 text-[14px] text-muted-foreground">
                Switch back to All to view the full school calendar.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="mt-4 inline-flex items-center rounded-btn bg-primary px-4 py-2 text-[13.5px] font-bold text-primary-foreground hover:bg-dark cursor-pointer"
              >
                View all events
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {visibleEvents.map((event) => {
                const isAdded = addedIds.includes(event.id);
                return (
                  <article
                    key={event.id}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-card border border-line bg-white p-4 sm:p-5 transition-colors hover:border-primary/45 hover:bg-mist/35"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      {/* Tear-off date ticket */}
                      <div className="flex flex-col items-center justify-center rounded-[11px] bg-dark text-white w-[62px] h-[64px] shrink-0">
                        <span className="text-[11px] font-bold tracking-[0.05em] text-accent leading-none mb-1">
                          {event.month}
                        </span>
                        <span className="font-display text-[23px] font-bold leading-none tabular-nums">
                          {event.day}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-display text-[19px] font-bold text-dark leading-snug">
                            {event.title}
                          </h3>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                              CATEGORY_CHIP_STYLES[event.category]
                            )}
                          >
                            {event.category}
                          </span>
                        </div>
                        <p className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground">
                          <MapPinIcon className="size-3.5 shrink-0 text-primary" />
                          <span>{event.location}</span>
                        </p>
                        <p className="mt-1 text-[13.5px] leading-[1.52] text-muted-foreground">
                          {event.summary}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCalendar(event)}
                      className={cn(
                        "inline-flex items-center justify-center gap-1.5 rounded-btn border px-3.5 py-2 text-[13px] font-semibold shrink-0 transition-colors cursor-pointer self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        isAdded
                          ? "border-[#15803D] bg-[#ECFDF3] text-[#15803D]"
                          : "border-line bg-mist text-primary hover:border-primary hover:bg-white"
                      )}
                    >
                      {isAdded ? (
                        <>
                          <CheckIcon className="size-4" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <CalendarPlusIcon className="size-4" />
                          <span>Add to calendar</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          <p className="mt-6 text-[12.5px] text-muted-foreground">
            <span className="font-semibold text-dark">Calendar note:</span> Dates and venues shown above are sample schedule entries and can be updated from the official school academic calendar.
          </p>
        </Container>
      </section>
    </>
  );
}
