import Image from "next/image";
import React from "react";
import { BEYOND_CLASSROOM } from "@/lib/home-data";
import { Container } from "@/components/ui/Container";

export function BeyondClassroom() {
  const [featured, ...rest] = BEYOND_CLASSROOM;

  return (
    <section id="beyond" className="py-11 lg:py-14 bg-mist scroll-mt-28">
      <Container>
        <div className="max-w-2xl mb-10 flex flex-col gap-2">
          <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">
            Beyond Classroom Learning
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-muted-foreground">
            Clubs, engineering studios, global debates, and sustainability work led by students.
          </p>
        </div>

        {/* Asymmetric editorial feature grid (1 lead + 2 stacked) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="lg:col-span-7 group flex flex-col gap-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-surface-container border border-line">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-1.5 max-w-xl">
              <h3 className="font-display text-[24px] font-bold text-dark">
                {featured.title}
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-muted-foreground">
                {featured.description}
              </p>
            </div>
          </article>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {rest.map((item) => (
              <article
                key={item.title}
                className="group grid grid-cols-12 gap-4 items-center border-t border-line pt-6 first:lg:border-t-0 first:lg:pt-0"
              >
                <div className="col-span-5 relative aspect-[4/3] overflow-hidden rounded-[12px] bg-surface-container border border-line">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 40vw, 220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="col-span-7 flex flex-col gap-1.5">
                  <h3 className="font-display text-[19px] font-bold leading-snug text-dark">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
