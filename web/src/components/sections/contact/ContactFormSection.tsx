"use client";

import Link from "next/link";
import React, { useState } from "react";
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import {
  CONTACT_SUBJECTS,
  QUICK_CONTACT_LINKS,
} from "@/lib/contact-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(CONTACT_SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact-form"
      className="bg-white border-b border-line py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* 2. Contact Form */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Send us a message
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.6] text-muted-foreground max-w-[54ch]">
                Have a question about admissions, fees, transport, or careers? Write to us and the right team will follow up.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-[16px] border border-[#C6F0D6] bg-[#ECFDF3] p-6 flex items-start gap-3.5">
                <CheckCircle2Icon className="size-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-[19px] font-bold text-dark">
                    Message preview recorded
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted-foreground max-w-[50ch]">
                    Thanks{name ? `, ${name}` : ""}. Your note under{" "}
                    <strong className="text-dark">{subject}</strong> was captured locally for this frontend preview — connect your mail or CRM endpoint to send real messages.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setMessage("");
                    }}
                  >
                    Write another message
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-[18px] border border-line bg-mist/45 p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98000 00000"
                    className="bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="flex h-10 w-full rounded-[10px] border border-input bg-white px-3 py-2 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {CONTACT_SUBJECTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="bg-white"
                  />
                </div>

                <div className="sm:col-span-2 pt-1 flex flex-wrap items-center justify-between gap-3">
                  <Button type="submit" variant="accent" size="lg" className="h-11 px-7">
                    Send message
                  </Button>
                  <p className="text-[12.5px] text-muted-foreground">
                    Frontend preview — no email is sent until backend integration.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Helpful Links Sidebar */}
          <aside className="lg:col-span-5 lg:pt-12 flex flex-col gap-6">
            <div className="border-t-2 border-primary pt-5">
              <h3 className="font-display text-[20px] font-bold text-dark">
                Looking for something specific?
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-muted-foreground">
                Many common parent and applicant questions are answered directly on these pages.
              </p>

              <ul className="mt-4 divide-y divide-line border-t border-b border-line">
                {QUICK_CONTACT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-3 py-3.5 text-[14.5px] font-semibold text-dark hover:text-primary transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRightIcon className="size-4 text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card bg-mist border border-line p-5">
              <p className="font-display text-[16.5px] font-bold text-dark">
                Planning an in-person tour?
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.58] text-muted-foreground">
                Jump straight to our campus visit scheduler below to pick a preferred date and time slot.
              </p>
              <a
                href="#campus-visit"
                className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:underline"
              >
                <span>Book a campus visit</span>
                <ArrowRightIcon className="size-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
