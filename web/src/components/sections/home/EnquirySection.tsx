"use client";

import React, { useState } from "react";
import { CheckCircle2Icon, PhoneIcon } from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const GRADES = [
  "Pre-Primary Education (Nursery â€“ KG)",
  "Primary Education (Grades 1 â€“ 5)",
  "Middle School (Grades 6 â€“ 8)",
  "Secondary Education (Grades 9 â€“ 10)",
  "Senior Secondary Education (Grades 11 â€“ 12)",
];

export function EnquirySection() {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState(GRADES[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !parentName.trim() || !phone.trim()) {
      setError("Enter student name, parent name, and a contact phone number.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="enquiry" className="py-11 lg:py-14 bg-white scroll-mt-28">
      <Container>
        <div className="rounded-[20px] bg-primary text-white p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance">
              Begin Your Child&apos;s Journey with Us!
            </h2>
            <p className="text-[16px] leading-[1.65] text-line/90 max-w-md">
              Share your details and our admissions team will reach out within one working day to schedule a campus visit.
            </p>
            <div className="border-t border-white/20 pt-5 mt-1 flex flex-col gap-2 text-[14.5px] text-line/90">
              <p className="inline-flex items-center gap-2 font-semibold text-white">
                <PhoneIcon className="size-4 text-accent" />
                <a href="tel:+918041238910" className="hover:text-accent transition-colors">
                  Admissions desk: {SCHOOL_INFO.admissionsPhone}
                </a>
              </p>
              <p>{SCHOOL_INFO.officeHours}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-card bg-white text-ink p-8 flex flex-col items-start gap-3">
                <CheckCircle2Icon className="size-9 text-whatsapp" />
                <h3 className="font-display text-[22px] font-bold text-dark">
                  Enquiry received
                </h3>
                <p className="text-[15px] leading-[1.6] text-muted-foreground">
                  Thank you, <strong className="text-ink">{parentName}</strong>. Our admissions desk will call regarding{" "}
                  <strong className="text-ink">{studentName}</strong> ({grade}) within one working day.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="default"
                  onClick={() => {
                    setStudentName("");
                    setParentName("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                    setSubmitted(false);
                  }}
                >
                  Send another enquiry
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {error && (
                  <div
                    role="alert"
                    className="sm:col-span-2 rounded-btn bg-white text-destructive px-4 py-2.5 text-[13.5px] font-semibold"
                  >
                    {error}
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="student-name" className="text-white">
                    Student name
                  </Label>
                  <Input
                    id="student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter student name"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="parent-name" className="text-white">
                    Parent name
                  </Label>
                  <Input
                    id="parent-name"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Enter parent name"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="phone" className="text-white">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98000 00000"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email" className="text-white">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent@email.com"
                    className="border-0 bg-white h-11 focus-visible:ring-accent"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <Label htmlFor="grade" className="text-white">
                    Class applying for
                  </Label>
                  <select
                    id="grade"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="flex h-11 w-full rounded-btn border-0 bg-white px-3.5 py-2 text-[14px] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <Label htmlFor="message" className="text-white">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Questions about admissions, transport, or campus tour..."
                    className="border-0 bg-white focus-visible:ring-accent"
                  />
                </div>

                <div className="sm:col-span-2 pt-1">
                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    className="h-11 px-7 text-[15px] focus-visible:ring-white focus-visible:ring-offset-primary"
                  >
                    Enquire Now
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
