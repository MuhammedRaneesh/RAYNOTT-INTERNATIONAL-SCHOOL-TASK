import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRightIcon, ChevronRightIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";

export function StudentLifeHero() {
  return (
    <section className="relative bg-mist border-b border-line pt-5 pb-10 lg:pt-6 lg:pb-12 overflow-x-clip">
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
                Student Life
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1 text-[12px] font-semibold tracking-[0.02em] text-primary">
              <span
                className="size-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              Life Beyond the Textbook
            </p>

            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
              More than a school day
            </h1>

            <p className="font-display text-[19px] sm:text-[21px] font-semibold leading-[1.35] text-primary max-w-[44ch] text-balance">
              Friendships, confidence and character are built outside the textbook too.
            </p>

            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-muted-foreground max-w-[54ch] text-pretty">
              At Raynott International School, every school day brings opportunities to discover interests, build friendships, express creativity, and develop the confidence to take on new challenges. From morning assemblies to after-school activities, students learn valuable lessons through experiences that extend beyond the classroom.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild variant="accent" size="lg" className="h-11 px-6">
                <a href="#student-day">
                  Explore Student Life
                  <ArrowRightIcon className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6">
                <a href="#clubs-societies">Discover Our Activities</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none lg:pl-8">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-t-[180px] sm:rounded-t-[240px] rounded-b-[20px] border border-line bg-white shadow-[0_22px_48px_-24px_rgba(27,22,80,0.24)]">
                <Image
                  src="/images/activities-arts.jpg"
                  alt="Students enjoying creative and collaborative school activities (placeholder photograph)"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>

              <div className="hidden sm:block absolute -left-2 bottom-8 w-[190px] aspect-[4/3] overflow-hidden rounded-[14px] border-4 border-mist bg-white shadow-lg">
                <Image
                  src="/images/hero-campus.jpg"
                  alt="Students walking across the school campus (placeholder photograph)"
                  fill
                  sizes="190px"
                  className="object-cover"
                />
              </div>

              <div className="mt-3 sm:mt-0 sm:absolute sm:right-4 sm:bottom-4 rounded-card border border-line bg-white/95 backdrop-blur-sm px-4 py-2.5 shadow-md">
                <p className="font-display text-[14px] font-bold text-dark leading-tight">
                  10 Clubs &bull; 4 Houses
                </p>
                <p className="text-[12px] text-muted-foreground">
                  Configurable student life preview
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
