import Link from "next/link";
import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function NotFound() {
  return (
    <section className="min-h-[calc(100vh-140px)] flex items-center justify-center py-20 bg-mist">
      <Container className="flex flex-col items-center text-center gap-4 max-w-lg">
        <div className="flex h-14 w-12 items-center justify-center rounded-t-full rounded-b-[6px] bg-primary text-white font-display text-[24px] font-bold shadow-sm">
          R
        </div>
        <Badge variant="secondary" className="uppercase tracking-[0.06em]">
          Coming Soon / 404
        </Badge>
        <h1 className="font-display text-[30px] sm:text-[36px] font-bold leading-tight text-dark">
          Page not built yet
        </h1>
        <p className="text-[15px] leading-[1.6] text-muted-foreground">
          This route is part of the Raynott International School website structure and will be added next.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <Button asChild variant="default" size="lg">
            <Link href="/">
              <span>Back to Home</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
