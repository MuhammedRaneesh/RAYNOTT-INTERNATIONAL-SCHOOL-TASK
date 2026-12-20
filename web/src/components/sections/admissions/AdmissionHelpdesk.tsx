import React from "react";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function AdmissionHelpdesk() {
  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello! I need help with admissions at Raynott International School."
  )}`;

  return (
    <section
      id="helpdesk"
      className="py-11 lg:py-14 bg-dark text-white scroll-mt-36"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            We&apos;re Here to Help
          </h2>
          <p className="text-[16px] leading-[1.65] text-line/90 max-w-md">
            Have questions or need assistance with your application? Our admissions team will be happy to help.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Button asChild variant="accent" size="default">
              <a href={`tel:${SCHOOL_INFO.admissionsPhone.replace(/\s+/g, "")}`}>
                <PhoneIcon className="size-4" />
                <span>Call Admissions</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="default"
              className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <a href={`mailto:${SCHOOL_INFO.email}`}>
                <MailIcon className="size-4" />
                <span>Email Admissions</span>
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="default">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircleIcon className="size-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>

        <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
          <div className="border-b border-white/15 py-5 pr-6 flex flex-col gap-1">
            <dt className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent">
              <PhoneIcon className="size-4" />
              <span>Admissions Phone</span>
            </dt>
            <dd className="text-[15.5px] text-white">{SCHOOL_INFO.admissionsPhone}</dd>
          </div>
          <div className="border-b border-white/15 py-5 sm:pl-6 sm:border-l flex flex-col gap-1">
            <dt className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent">
              <MailIcon className="size-4" />
              <span>Admissions Email</span>
            </dt>
            <dd className="text-[15.5px] text-white whitespace-nowrap">{SCHOOL_INFO.email}</dd>
          </div>
          <div className="border-b border-white/15 py-5 pr-6 flex flex-col gap-1">
            <dt className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent">
              <MessageCircleIcon className="size-4" />
              <span>WhatsApp Contact</span>
            </dt>
            <dd className="text-[15.5px] text-white">{SCHOOL_INFO.phone}</dd>
          </div>
          <div className="border-b border-white/15 py-5 sm:pl-6 sm:border-l flex flex-col gap-1">
            <dt className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent">
              <ClockIcon className="size-4" />
              <span>Office Working Hours</span>
            </dt>
            <dd className="text-[15.5px] text-white">{SCHOOL_INFO.officeHours}</dd>
          </div>
          <div className="sm:col-span-2 border-b border-white/15 py-5 flex flex-col gap-1">
            <dt className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent">
              <MapPinIcon className="size-4" />
              <span>School Address</span>
            </dt>
            <dd className="text-[15.5px] text-white">{SCHOOL_INFO.address}</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
