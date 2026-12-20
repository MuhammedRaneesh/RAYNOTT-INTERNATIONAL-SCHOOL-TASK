"use client";

import Image from "next/image";
import React, { useState } from "react";
import { CalendarIcon, CheckCircle2Icon } from "lucide-react";
import { VISIT_TIME_SLOTS } from "@/lib/contact-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CampusVisitSection() {
  const [visitorName, setVisitorName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState(VISIT_TIME_SLOTS[0]);
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <section
      id="campus-visit"
      className="bg-white py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="rounded-[22px] border border-[#B8D5FA] bg-sky overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Form */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-center gap-5">
            <div>
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-primary mb-2">
                <CalendarIcon className="size-4" />
                Guided Campus Tours
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Book a campus visit
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#1F3558] max-w-[50ch]">
                Choose a convenient date and time to tour our classrooms, labs, library, and sports facilities with our admissions team.
              </p>
            </div>

            {booked ? (
              <div className="rounded-card border border-[#9EC3F5] bg-white p-5 flex items-start gap-3">
                <CheckCircle2Icon className="size-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-[17.5px] font-bold text-dark">
                    Campus visit request preview received
                  </p>
                  <p className="mt-1 text-[14px] text-muted-foreground">
                    Requested for{" "}
                    <strong className="text-dark">{visitDate || "selected date"}</strong>{" "}
                    ({visitTime}). Frontend demo mode — call or email the Admissions Office to confirm a real visit.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    onClick={() => setBooked(false)}
                  >
                    Change date or time
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="visit-name" className="text-dark">
                    Parent / Visitor name
                  </Label>
                  <Input
                    id="visit-name"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Full name"
                    className="bg-white border-[#9EC3F5]"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="visit-phone" className="text-dark">
                    Phone number
                  </Label>
                  <Input
                    id="visit-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98000 00000"
                    className="bg-white border-[#9EC3F5]"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="visit-date" className="text-dark">
                    Preferred date
                  </Label>
                  <Input
                    id="visit-date"
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="bg-white border-[#9EC3F5]"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="visit-time" className="text-dark">
                    Preferred time
                  </Label>
                  <select
                    id="visit-time"
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="flex h-10 w-full rounded-[10px] border border-[#9EC3F5] bg-white px-3 py-2 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {VISIT_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 pt-1 flex flex-wrap items-center gap-3">
                  <Button type="submit" variant="accent" size="lg" className="h-11 px-7">
                    Request visit slot
                  </Button>
                  <span className="text-[12.5px] text-[#28446E]">
                    Mon – Sat &bull; Appointments subject to confirmation
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right Campus Photo */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-dark/10">
            <Image
              src="/images/hero-campus.jpg"
              alt="Raynott International School campus courtyard (placeholder photograph)"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
