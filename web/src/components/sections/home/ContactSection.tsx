import React from "react";
import { NavigationIcon } from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31109.04395851469!2d77.66476226768079!3d12.931454119904219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1374db43855f%3A0x6d65a192d717e89b!2sBengaluru%2C%20Karnataka%20560103!5e0!3m2!1sen!2sin!4v1797752316696!5m2!1sen!2sin";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=12.931454119904219,77.66476226768079";

export function ContactSection() {
  return (
    <section id="contact" className="py-11 lg:py-14 bg-white scroll-mt-28">
      <Container>
        <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark mb-10">
          Contact Information
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Map Embed */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-[18px] border border-line bg-mist min-h-[320px] lg:min-h-[380px] shadow-[0_8px_28px_-14px_rgba(27,22,80,0.14)]">
            <iframe
              title="Raynott International School Location Map"
              src={GOOGLE_MAPS_EMBED_URL}
              className="h-full min-h-[320px] lg:min-h-[380px] w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="absolute bottom-4 left-4">
              <Button
                asChild
                variant="default"
                size="sm"
                className="h-9 px-3.5 shadow-lg"
              >
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <NavigationIcon className="size-3.5" />
                  <span>Get directions</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Hairline-divided contact ledger */}
          <dl className="lg:col-span-5 border-t border-line divide-y divide-line flex flex-col justify-center">
            <div className="py-5">
              <dt className="text-[13px] font-semibold text-primary">Address</dt>
              <dd className="mt-1 text-[15.5px] leading-[1.55] text-dark">
                {SCHOOL_INFO.address}
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-[13px] font-semibold text-primary">Phone</dt>
              <dd className="mt-1 text-[15.5px] text-dark">
                <a href="tel:+918041238900" className="hover:text-primary transition-colors">
                  {SCHOOL_INFO.phone}
                </a>
                <span className="text-muted-foreground text-[14px]"> Â· Admissions: </span>
                <a href="tel:+918041238910" className="hover:text-primary transition-colors">
                  {SCHOOL_INFO.admissionsPhone}
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-[13px] font-semibold text-primary">Email</dt>
              <dd className="mt-1 text-[15.5px] text-dark">
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {SCHOOL_INFO.email}
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-[13px] font-semibold text-primary">Office Hours</dt>
              <dd className="mt-1 text-[15.5px] text-dark">
                {SCHOOL_INFO.officeHours}
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
