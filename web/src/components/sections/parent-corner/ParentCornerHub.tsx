"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  ChevronRightIcon,
  ClipboardCheckIcon,
  ClockIcon,
  DownloadIcon,
  FileSpreadsheetIcon,
  LogInIcon,
  WalletIcon,
} from "lucide-react";
import {
  PARENT_CIRCULARS,
  type ParentCircular,
} from "@/lib/parent-corner-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type PreviewInfo = {
  title: string;
  subtitle: string;
  body: string;
};

export function ParentCornerHub() {
  const [preview, setPreview] = useState<PreviewInfo | null>(null);

  const openCircular = (circular: ParentCircular) => {
    setPreview({
      title: circular.title,
      subtitle: `Published ${circular.date} • PDF placeholder`,
      body: `${circular.summary} Upload the official circular PDF to public/docs/ to enable live downloads.`,
    });
  };

  return (
    <>
      {/* Hero + Quick Actions */}
      <section className="bg-mist border-b border-line pt-5 pb-10 lg:pt-6 lg:pb-12">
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
                  Parent Corner
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
                Parent corner
              </h1>
              <p className="mt-3 text-[16px] sm:text-[17.5px] leading-[1.62] text-muted-foreground max-w-[54ch] text-pretty">
                Everything you need to stay close to your child&apos;s school life.
              </p>
            </div>

            <div className="hidden lg:flex items-end gap-3 shrink-0" aria-hidden="true">
              <span className="w-11 h-16 rounded-t-full border-2 border-primary/25 bg-white/50" />
              <span className="size-3 rounded-full bg-accent mb-1" />
            </div>
          </div>

          {/* 5 Quick Actions Row */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() =>
                setPreview({
                  title: "Parent Portal Login",
                  subtitle: "ERP integration preview",
                  body: "Connect your school ERP authentication endpoint to enable parent sign-in, attendance tracking, diaries, and report cards.",
                })
              }
              className="group rounded-card border border-line bg-white p-4 sm:p-5 text-left flex flex-col gap-3 transition-colors hover:border-primary/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-mist text-primary">
                <LogInIcon className="size-5" />
              </span>
              <span className="font-display text-[16px] font-bold text-dark leading-snug">
                Parent login
              </span>
            </button>

            <a
              href="#fee-payment"
              className="group rounded-card border border-line bg-white p-4 sm:p-5 text-left flex flex-col gap-3 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-[#FFF3E6] text-[#9A4700]">
                <WalletIcon className="size-5" />
              </span>
              <span className="font-display text-[16px] font-bold text-dark leading-snug">
                Pay fees
              </span>
            </a>

            <button
              type="button"
              onClick={() =>
                setPreview({
                  title: "Attendance Tracker",
                  subtitle: "Requires Parent Portal sign-in",
                  body: "Once the Parent Portal backend is connected, parents can view daily attendance records and submit leave notes here.",
                })
              }
              className="group rounded-card border border-line bg-white p-4 sm:p-5 text-left flex flex-col gap-3 transition-colors hover:border-primary/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-mist text-primary">
                <ClipboardCheckIcon className="size-5" />
              </span>
              <span className="font-display text-[16px] font-bold text-dark leading-snug">
                View attendance
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setPreview({
                  title: "Digital Report Cards",
                  subtitle: "Requires Parent Portal sign-in",
                  body: "Term progress reports and digital report cards become downloadable here after portal sign-in is enabled.",
                })
              }
              className="group rounded-card border border-line bg-white p-4 sm:p-5 text-left flex flex-col gap-3 transition-colors hover:border-primary/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-mist text-primary">
                <FileSpreadsheetIcon className="size-5" />
              </span>
              <span className="font-display text-[16px] font-bold text-dark leading-snug">
                Download report card
              </span>
            </button>

            <a
              href="#ptm-booking"
              className="col-span-2 md:col-span-1 group rounded-card border border-line bg-white p-4 sm:p-5 text-left flex flex-col gap-3 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-sky text-dark">
                <CalendarDaysIcon className="size-5" />
              </span>
              <span className="font-display text-[16px] font-bold text-dark leading-snug">
                Book a meeting with a teacher
              </span>
            </a>
          </div>
        </Container>
      </section>

      {/* Fee Payment + Circulars + Calendar & Timetables */}
      <section className="bg-white border-b border-line py-11 lg:py-14">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9">
            {/* Fee Payment Block */}
            <div
              id="fee-payment"
              className="lg:col-span-5 scroll-mt-32 rounded-[18px] border border-[#B8D5FA] bg-sky p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-3">
                <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                  Fee payment
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#1F3558]">
                  Pay term tuition and transport fees securely online using the student admission ID.
                </p>

                <dl className="mt-2 rounded-card border border-[#B8D5FA] bg-white p-4 sm:p-5 divide-y divide-line">
                  <div className="pb-3 flex items-center justify-between gap-3">
                    <dt className="text-[13px] font-medium text-muted-foreground">
                      Current cycle
                    </dt>
                    <dd className="font-display text-[15.5px] font-bold text-dark text-right">
                      Term 3 (Jan – Mar 2027)
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-3">
                    <dt className="text-[13px] font-medium text-muted-foreground">
                      Due date
                    </dt>
                    <dd className="text-[13.5px] font-bold text-primary">
                      January 10, 2027
                    </dd>
                  </div>
                  <div className="pt-3 flex items-center justify-between gap-3">
                    <dt className="text-[13px] font-medium text-muted-foreground">
                      Payment modes
                    </dt>
                    <dd className="text-[13.5px] font-medium text-dark">
                      UPI, NetBanking, Cards
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  type="button"
                  variant="accent"
                  size="lg"
                  className="w-full h-11"
                  onClick={() =>
                    setPreview({
                      title: "Online Fee Payment Portal",
                      subtitle: "Payment gateway preview",
                      body: "Connect the school's payment gateway (Razorpay, BillDesk, or ERP checkout) on /pay-fees to enable live fee collection.",
                    })
                  }
                >
                  <span>Pay fees</span>
                  <ArrowRightIcon className="size-4" />
                </Button>
                <p className="text-[12px] text-[#28446E] text-center">
                  Sample cycle dates — confirm with the Accounts Office.
                </p>
              </div>
            </div>

            {/* Circulars & Downloads */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="rounded-[18px] border border-line bg-white p-6 sm:p-7">
                <h2 className="font-display text-[24px] sm:text-[28px] font-bold text-dark mb-4">
                  Circulars and notices
                </h2>
                <ul className="divide-y divide-line">
                  {PARENT_CIRCULARS.map((circular) => (
                    <li
                      key={circular.id}
                      className="py-3.5 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-display text-[17px] font-bold text-dark leading-snug">
                          {circular.title}
                        </p>
                        <p className="text-[12.5px] font-medium text-muted-foreground mt-0.5">
                          {circular.date}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-fit shrink-0"
                        onClick={() => openCircular(circular)}
                      >
                        <DownloadIcon className="size-3.5" />
                        <span>PDF</span>
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  href="/academics/calendar"
                  className="group rounded-card border border-line bg-mist p-5 flex items-center justify-between gap-3 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-white border border-line text-primary">
                      <CalendarDaysIcon className="size-5" />
                    </span>
                    <div>
                      <p className="font-display text-[17px] font-bold text-dark">
                        Academic calendar
                      </p>
                      <p className="text-[13px] text-muted-foreground">
                        Full year schedule
                      </p>
                    </div>
                  </div>
                  <ArrowRightIcon className="size-4 text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    setPreview({
                      title: "Class Timetables",
                      subtitle: "Pre-Primary to Grade 12",
                      body: "Upload grade-wise timetable PDFs to public/docs/timetables/ to make them downloadable directly for parents.",
                    })
                  }
                  className="group rounded-card border border-line bg-mist p-5 text-left flex items-center justify-between gap-3 transition-colors hover:border-primary/50 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-white border border-line text-primary">
                      <ClockIcon className="size-5" />
                    </span>
                    <div>
                      <p className="font-display text-[17px] font-bold text-dark">
                        Class timetables
                      </p>
                      <p className="text-[13px] text-muted-foreground">
                        Pre-Primary to Grade 12
                      </p>
                    </div>
                  </div>
                  <DownloadIcon className="size-4 text-primary shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Dialog
        open={preview !== null}
        onOpenChange={(open) => {
          if (!open) setPreview(null);
        }}
      >
        <DialogContent className="sm:max-w-[440px]">
          {preview && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-[20px] text-dark">
                  {preview.title}
                </DialogTitle>
                <DialogDescription>{preview.subtitle}</DialogDescription>
              </DialogHeader>
              <p className="text-[14px] leading-[1.62] text-muted-foreground">
                {preview.body}
              </p>
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setPreview(null)}
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
