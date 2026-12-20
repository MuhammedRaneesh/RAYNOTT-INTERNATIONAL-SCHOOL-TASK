"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { LANGUAGES, MAIN_NAV_ITEMS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  language: string;
  onChangeLanguage: (code: string) => void;
}

export function MobileMenu({
  open,
  onOpenChange,
  language,
  onChangeLanguage,
}: MobileMenuProps) {
  const pathname = usePathname();
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="p-0">
        <SheetHeader>
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-7 items-center justify-center rounded-t-full rounded-b-[4px] bg-primary text-white font-display text-[15px] font-bold"
              aria-hidden="true"
            >
              R
            </span>
            <SheetTitle>Menu</SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/pay-fees" onClick={close}>
                Pay Fees
              </Link>
            </Button>
            <Button asChild variant="default" size="sm">
              <Link href="/admissions/apply" onClick={close}>
                Online Admission
              </Link>
            </Button>
          </div>
          <Button asChild variant="accent" size="default" className="w-full">
            <Link href="/admissions/apply" onClick={close}>
              Admission Open 2026–27
            </Link>
          </Button>

          <Separator />

          <nav aria-label="Mobile navigation" className="flex flex-col">
            <Link
              href="/"
              onClick={close}
              className={cn(
                "py-2.5 text-[14px] font-semibold border-b border-border/70 transition-colors",
                pathname === "/"
                  ? "text-primary font-bold border-l-2 border-l-accent pl-2.5"
                  : "text-foreground hover:text-primary"
              )}
            >
              Home
            </Link>

            <Accordion type="multiple" className="w-full">
              {MAIN_NAV_ITEMS.filter((i) => i.children?.length).map((item) => (
                <AccordionItem key={item.label} value={item.label}>
                  <AccordionTrigger>{item.label}</AccordionTrigger>
                  <AccordionContent>
                    <ul className="ml-2 border-l-2 border-border pl-3 flex flex-col gap-1.5">
                      <li>
                        <Link
                          href={item.href}
                          onClick={close}
                          className="block py-1 text-[13.5px] font-semibold text-primary"
                        >
                          Explore {item.label}
                        </Link>
                      </li>
                      {item.children?.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={close}
                            className="block py-1 text-[13.5px] text-muted-foreground hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-3">
              {MAIN_NAV_ITEMS.filter(
                (i) => i.href !== "/" && !i.children?.length
              ).map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={close}
                    className={cn(
                      "py-2 text-[13.5px] font-semibold transition-colors",
                      active
                        ? "text-primary font-bold border-l-2 border-accent pl-2"
                        : "text-foreground hover:text-primary"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          <Separator />

          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Language
            </p>
            <div className="flex flex-wrap gap-1.5">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onChangeLanguage(lang.code)}
                  className={cn(
                    "rounded-sm px-2.5 py-1 text-[12px] font-semibold transition-colors cursor-pointer",
                    language === lang.code
                      ? "bg-primary text-white"
                      : "bg-mist text-foreground hover:bg-line"
                  )}
                >
                  {lang.code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-mist px-5 py-3 flex items-center justify-between text-[12.5px] font-semibold text-muted-foreground">
          <Link href="/login?role=parent" onClick={close} className="hover:text-primary">
            Parent Login
          </Link>
          <Link href="/login?role=student" onClick={close} className="hover:text-primary">
            Student Login
          </Link>
          <Link href="/login?role=staff" onClick={close} className="hover:text-primary">
            Staff Login
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
