"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2Icon, TrophyIcon } from "lucide-react";
import { OLYMPIAD_TRACKS } from "@/lib/events-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  competitionRegistrationSchema,
  type CompetitionRegistrationFormValues,
} from "./validation/events.validation";

export function CompetitionsBand() {
  const [open, setOpen] = useState(false);
  const [submittedValues, setSubmittedValues] =
    useState<CompetitionRegistrationFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CompetitionRegistrationFormValues>({
    resolver: zodResolver(competitionRegistrationSchema),
    defaultValues: {
      studentName: "",
      grade: "",
      track: OLYMPIAD_TRACKS[0],
      contact: "",
    },
  });

  const onSubmit = (values: CompetitionRegistrationFormValues) => {
    setSubmittedValues(values);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setSubmittedValues(null);
      reset();
    }
  };

  return (
    <section
      id="competitions"
      className="bg-primary text-primary-foreground py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="max-w-2xl">
            <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-white text-balance">
              Competitions and Olympiads
            </h2>
            <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.65] text-white/85 text-pretty">
              Participate in National Science &amp; Mathematics Olympiads, Spelling Bee, Model UN, and Inter-School Robotics Challenges.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {OLYMPIAD_TRACKS.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-3 py-1 text-[12.5px] font-medium text-white"
                >
                  <TrophyIcon className="size-3.5 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0">
            <Button
              type="button"
              variant="accent"
              size="lg"
              className="h-12 px-7 text-[15px]"
              onClick={() => setOpen(true)}
            >
              Register now
            </Button>
          </div>
        </div>
      </Container>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="font-display text-[22px] text-dark">
              Competition &amp; Olympiad interest
            </DialogTitle>
            <DialogDescription>
              Share your details to note interest for upcoming competitions. This form is a frontend preview pending backend registration setup.
            </DialogDescription>
          </DialogHeader>

          {submittedValues ? (
            <div className="py-4 text-center flex flex-col items-center gap-3">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-[#ECFDF3] text-[#15803D]">
                <CheckCircle2Icon className="size-6" />
              </span>
              <p className="font-display text-[18px] font-bold text-dark">
                Preview captured for {submittedValues.studentName}
              </p>
              <p className="text-[14px] text-muted-foreground max-w-[36ch]">
                Interest recorded locally for <strong className="text-dark">{submittedValues.track}</strong>. Connect an API endpoint to store official registrations.
              </p>
              <Button type="button" onClick={() => handleOpenChange(false)} className="mt-1">
                Close
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => void handleSubmit(onSubmit)(e)}
              noValidate
              className="space-y-4 pt-1"
            >
              <div className="space-y-1.5">
                <Label htmlFor="olympiad-student">Student name</Label>
                <Input
                  id="olympiad-student"
                  placeholder="Enter student full name"
                  {...register("studentName")}
                />
                {errors.studentName && (
                  <p role="alert" className="text-[12.5px] text-destructive">
                    {errors.studentName.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="olympiad-grade">Class / Grade</Label>
                  <Input
                    id="olympiad-grade"
                    placeholder="e.g. Grade 7"
                    {...register("grade")}
                  />
                  {errors.grade && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.grade.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="olympiad-contact">Parent phone or email</Label>
                  <Input
                    id="olympiad-contact"
                    placeholder="Contact detail"
                    {...register("contact")}
                  />
                  {errors.contact && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.contact.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="olympiad-track">Competition track</Label>
                <select
                  id="olympiad-track"
                  className="flex h-10 w-full rounded-[10px] border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  {...register("track")}
                >
                  {OLYMPIAD_TRACKS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="accent">
                  Submit interest
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
