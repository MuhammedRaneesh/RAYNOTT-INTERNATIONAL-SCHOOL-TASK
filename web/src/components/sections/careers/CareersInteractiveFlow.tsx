"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  CheckCircle2Icon,
  FileUpIcon,
  XIcon,
} from "lucide-react";
import {
  JOB_DEPARTMENTS,
  OPEN_POSITIONS,
  STAFF_BENEFITS,
  type JobDepartment,
} from "@/lib/careers-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HiringProcess } from "@/components/sections/careers/HiringProcess";
import { cn } from "@/lib/utils";
import {
  careerApplicationSchema,
  type CareerApplicationFormValues,
} from "./validation/careers.validation";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

export function CareersInteractiveFlow() {
  const [department, setDepartment] = useState<JobDepartment>("All");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [submittedValues, setSubmittedValues] =
    useState<CareerApplicationFormValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CareerApplicationFormValues>({
    resolver: zodResolver(careerApplicationSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      position: OPEN_POSITIONS[0].title,
      qualification: "",
      experience: "",
      coverNote: "",
    },
  });

  const visiblePositions =
    department === "All"
      ? OPEN_POSITIONS
      : OPEN_POSITIONS.filter((role) => role.department === department);

  const handleChooseRole = (roleTitle: string) => {
    setValue("position", roleTitle, { shouldValidate: true });
    setSubmittedValues(null);
    const el = document.getElementById("apply-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeError(null);
    if (!file) {
      setResumeFile(null);
      return;
    }
    if (!ALLOWED_EXT.test(file.name)) {
      setResumeFile(null);
      setResumeError("Upload a PDF, DOC, or DOCX file.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setResumeFile(null);
      setResumeError("Maximum file size is 5 MB.");
      e.target.value = "";
      return;
    }
    setResumeFile(file);
  };

  const onSubmit = (values: CareerApplicationFormValues) => {
    setSubmittedValues(values);
  };

  return (
    <>
      <section
        id="open-positions"
        className="bg-mist border-b border-line py-11 lg:py-14 scroll-mt-32"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Open positions
              </h2>
              <p className="mt-1.5 text-[15px] text-muted-foreground">
                Select a role to pre-fill it in the application form below.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter positions by department"
              className="flex flex-wrap gap-2"
            >
              {JOB_DEPARTMENTS.map((dept) => {
                const isActive = department === dept;
                const count =
                  dept === "All"
                    ? OPEN_POSITIONS.length
                    : OPEN_POSITIONS.filter((p) => p.department === dept).length;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setDepartment(dept)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-line bg-white text-dark hover:border-primary/50"
                    )}
                  >
                    <span>{dept}</span>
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
          </div>

          <div className="rounded-[16px] border border-line bg-white divide-y divide-line overflow-hidden">
            {visiblePositions.map((role) => (
              <div
                key={role.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 px-5 py-4 sm:px-6 transition-colors hover:bg-mist/45"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[18.5px] font-bold text-dark">
                      {role.title}
                    </h3>
                    <Badge variant="secondary" className="text-[11px]">
                      {role.department}
                    </Badge>
                  </div>
                  <p className="text-[13.5px] text-muted-foreground">
                    {role.team} &bull; Experience: {role.experience}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  className="h-9 px-5 w-fit shrink-0"
                  onClick={() => handleChooseRole(role.title)}
                >
                  Apply
                </Button>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[12.5px] text-muted-foreground">
            Sample vacancies listed for layout review — update with current HR openings before publishing.
          </p>
        </Container>
      </section>

      <HiringProcess />

      <section
        id="apply-form"
        className="bg-mist py-11 lg:py-14 scroll-mt-32"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8 rounded-[18px] border border-line bg-white p-6 sm:p-8 flex flex-col gap-5">
              <div>
                <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                  Application form
                </h2>
                <p className="mt-1.5 text-[14.5px] text-muted-foreground">
                  Complete your profile below. Attach your latest resume as PDF, DOC, or DOCX (max 5 MB).
                </p>
              </div>

              {submittedValues ? (
                <div className="rounded-card border border-[#C6F0D6] bg-[#ECFDF3] p-6 flex items-start gap-3">
                  <CheckCircle2Icon className="size-5 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-[18px] font-bold text-dark">
                      Application preview captured for {submittedValues.position}
                    </p>
                    <p className="mt-1 text-[14px] text-muted-foreground max-w-[54ch]">
                      Thank you, {submittedValues.name}. This frontend preview did not transmit data or upload a file — connect your HR backend endpoint to accept live applications.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setSubmittedValues(null)}
                    >
                      Edit or submit another role
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => void handleSubmit(onSubmit)(e)}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <div className="space-y-1.5">
                    <Label htmlFor="app-name">Name</Label>
                    <Input id="app-name" placeholder="Full name" {...register("name")} />
                    {errors.name && (
                      <p role="alert" className="text-[12.5px] text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="app-phone">Phone</Label>
                    <Input
                      id="app-phone"
                      type="tel"
                      placeholder="+91 98000 00000"
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p role="alert" className="text-[12.5px] text-destructive">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="app-email">Email</Label>
                    <Input
                      id="app-email"
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p role="alert" className="text-[12.5px] text-destructive">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="app-position">Position</Label>
                    <select
                      id="app-position"
                      className="flex h-10 w-full rounded-[10px] border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      {...register("position")}
                    >
                      {OPEN_POSITIONS.map((role) => (
                        <option key={role.id} value={role.title}>
                          {role.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="app-qual">Qualification</Label>
                    <Input
                      id="app-qual"
                      placeholder="e.g. M.Sc., B.Ed."
                      {...register("qualification")}
                    />
                    {errors.qualification && (
                      <p role="alert" className="text-[12.5px] text-destructive">
                        {errors.qualification.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="app-exp">Years of experience</Label>
                    <Input
                      id="app-exp"
                      type="number"
                      min="0"
                      placeholder="e.g. 4"
                      {...register("experience")}
                    />
                    {errors.experience && (
                      <p role="alert" className="text-[12.5px] text-destructive">
                        {errors.experience.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <Label htmlFor="app-resume">Upload resume (PDF or DOCX)</Label>
                    <label
                      htmlFor="app-resume"
                      className="flex flex-wrap items-center justify-between gap-3 rounded-btn border border-dashed border-input bg-mist/60 px-4 py-3 cursor-pointer hover:border-primary/60 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5 text-[13.5px] font-medium text-ink">
                        <FileUpIcon className="size-4 text-primary shrink-0" />
                        <span>
                          {resumeFile
                            ? resumeFile.name
                            : "Choose resume file (PDF, DOC, DOCX · max 5 MB)"}
                        </span>
                      </span>
                      {resumeFile ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setResumeFile(null);
                          }}
                          aria-label="Remove resume file"
                          className="inline-flex items-center gap-1 text-[12px] font-semibold text-destructive hover:underline"
                        >
                          <XIcon className="size-3.5" />
                          <span>Remove</span>
                        </button>
                      ) : (
                        <span className="rounded-[7px] border border-line bg-white px-2.5 py-1 text-[12px] font-semibold text-primary">
                          Browse
                        </span>
                      )}
                      <input
                        id="app-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                    {resumeError && (
                      <p className="text-[12.5px] font-medium text-destructive">
                        {resumeError}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <Label htmlFor="app-cover">Cover note</Label>
                    <Textarea
                      id="app-cover"
                      rows={3}
                      placeholder="Tell us about your teaching philosophy or experience..."
                      {...register("coverNote")}
                    />
                  </div>

                  <div className="sm:col-span-2 pt-1">
                    <Button type="submit" variant="accent" size="lg" className="h-11 px-7">
                      Submit application
                    </Button>
                  </div>
                </form>
              )}
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-[122px]">
              <div className="rounded-[18px] border border-[#B8D5FA] bg-sky p-6 flex flex-col gap-3.5">
                <h2 className="font-display text-[20px] font-bold text-dark">
                  Staff benefits
                </h2>
                <ul className="space-y-2.5">
                  {STAFF_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#1F3558]"
                    >
                      <span
                        className="size-2 rounded-full bg-primary shrink-0 mt-1.5"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[18px] bg-dark text-white p-6 flex flex-col gap-3">
                <h3 className="font-display text-[20px] font-bold text-accent">
                  Already part of Raynott?
                </h3>
                <p className="text-[14px] leading-[1.58] text-white/80">
                  Access the faculty portal for payroll, leave requests, and lesson planners.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-1 border-white/25 bg-white text-dark hover:bg-mist hover:text-dark"
                >
                  <Link href="/login?role=staff">Staff login</Link>
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
