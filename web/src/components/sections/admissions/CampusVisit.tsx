"use client";

import React, { useState } from "react";
import { AlertCircleIcon, CalendarIcon, Loader2Icon } from "lucide-react";
import { VISIT_TIME_SLOTS } from "@/lib/admissions-data";
import { submitCampusVisit } from "@/lib/admissions-api";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function CampusVisit() {
  const [form, setForm] = useState({
    parentName: "",
    email: "",
    mobile: "",
    visitDate: "",
    timeSlot: VISIT_TIME_SLOTS[0],
    visitors: "2",
    message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
    if (notice) setNotice(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.mobile.trim() || !form.visitDate) {
      setError("Enter parent name, mobile number, and a preferred visit date.");
      return;
    }
    setSubmitting(true);
    setError(null);
    const res = await submitCampusVisit(form);
    setSubmitting(false);
    setNotice(res.message);
  };

  return (
    <section
      id="campus-visit"
      className="py-11 lg:py-14 bg-mist border-t border-line/70 scroll-mt-36"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="flex size-11 items-center justify-center rounded-btn bg-sky text-dark">
            <CalendarIcon className="size-5" />
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Experience Our Campus
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground max-w-[44ch]">
            Visit Raynott International School and explore the learning spaces, facilities, and environment where students learn and grow.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-[18px] border border-line bg-white p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {error && (
            <div role="alert" className="sm:col-span-2 rounded-btn border border-destructive/30 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-destructive">
              {error}
            </div>
          )}
          {notice && (
            <div role="status" className="sm:col-span-2 rounded-btn border border-amber-300 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-950 flex items-start gap-2.5">
              <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5 text-amber-700" />
              <span>{notice}</span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="visit-parent">Parent / Guardian Name *</Label>
            <Input id="visit-parent" name="parentName" value={form.parentName} onChange={handleChange} placeholder="Enter parent name" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="visit-email">Email</Label>
            <Input id="visit-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="parent@email.com" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="visit-mobile">Mobile Number *</Label>
            <Input id="visit-mobile" name="mobile" type="tel" value={form.mobile} onChange={handleChange} placeholder="+91 98000 00000" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="visit-date">Preferred Visit Date *</Label>
            <Input id="visit-date" name="visitDate" type="date" value={form.visitDate} onChange={handleChange} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="visit-slot">Preferred Time Slot</Label>
            <select id="visit-slot" name="timeSlot" value={form.timeSlot} onChange={handleChange} className="flex h-10 w-full rounded-btn border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20">
              {VISIT_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="visit-visitors">Number of Visitors</Label>
            <Input id="visit-visitors" name="visitors" type="number" min={1} max={6} value={form.visitors} onChange={handleChange} />
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <Label htmlFor="visit-msg">Additional Message</Label>
            <Textarea id="visit-msg" name="message" value={form.message} onChange={handleChange} placeholder="Mention any facilities or classes you would like to tour..." />
          </div>
          <div className="sm:col-span-2 pt-1">
            <Button type="submit" variant="default" size="lg" disabled={submitting} className="h-11 px-6">
              {submitting && <Loader2Icon className="size-4 animate-spin" />}
              <span>Book Campus Visit</span>
            </Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
