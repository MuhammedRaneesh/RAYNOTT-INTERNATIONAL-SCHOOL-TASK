"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { ArrowRightIcon, MenuIcon, SearchIcon } from "lucide-react";
import { SCHOOL_INFO, SEARCHABLE_ITEMS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TopBar } from "./TopBar";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("EN");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 34);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return SEARCHABLE_ITEMS.slice(0, 7);
    return SEARCHABLE_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed)
    ).slice(0, 8);
  }, [query]);

  return (
    <>
      {/* Top Utility Bar scrolls away naturally */}
      <TopBar
        onOpenSearch={() => setSearchOpen(true)}
        language={language}
        onChangeLanguage={setLanguage}
      />

      {/* Sticky Unified Brand Bar + 14-Item Navigation Row (matching reference screenshot) */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b border-line transition-all duration-200",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_10px_30px_-14px_rgba(27,22,80,0.2)]"
            : "bg-white"
        )}
      >
        <Container
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-200",
            scrolled ? "h-[54px] lg:h-[58px]" : "h-[60px] lg:h-[68px]"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <div
              className={cn(
                "relative flex shrink-0 items-center justify-center rounded-t-full rounded-b-[4px] bg-primary text-white shadow-sm transition-all duration-200",
                scrolled ? "h-9 w-8" : "h-10 w-9 lg:h-11 lg:w-10"
              )}
              aria-hidden="true"
            >
              <span
                className={cn(
                  "font-display font-bold leading-none mt-0.5 transition-all duration-200",
                  scrolled ? "text-[17px]" : "text-[19px] lg:text-[21px]"
                )}
              >
                R
              </span>
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" />
            </div>

            <div className="flex flex-col min-w-0">
              <span
                className={cn(
                  "hidden sm:block font-display font-bold leading-tight tracking-[-0.02em] text-dark truncate transition-all duration-200",
                  scrolled ? "text-[16px] lg:text-[17px]" : "text-[17px] lg:text-[19px]"
                )}
              >
                {SCHOOL_INFO.name}
              </span>
              <span className="sm:hidden font-display text-[15.5px] font-bold leading-tight text-dark">
                {SCHOOL_INFO.shortName}
              </span>
              <span className="hidden sm:block text-[12px] text-muted-foreground truncate">
                {SCHOOL_INFO.tagline}
              </span>
              <span className="sm:hidden text-[11.5px] text-muted-foreground">
                {SCHOOL_INFO.subtitle}
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Button
              asChild
              variant="outline"
              size={scrolled ? "sm" : "default"}
              className={scrolled ? "h-9 px-3.5 text-[13.5px]" : ""}
            >
              <Link href="/pay-fees">Pay Fees</Link>
            </Button>
            <Button
              asChild
              variant="default"
              size={scrolled ? "sm" : "default"}
              className={scrolled ? "h-9 px-4 text-[13.5px]" : ""}
            >
              <Link href="/admissions/apply">Online Admission</Link>
            </Button>
            <Button
              asChild
              variant="accent"
              size={scrolled ? "sm" : "default"}
              className={scrolled ? "h-9 px-4 text-[13.5px]" : ""}
            >
              <Link href="/admissions/apply">Admission Open</Link>
            </Button>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Button
              asChild
              variant="accent"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Link href="/admissions/apply">Apply</Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="border border-line text-primary"
            >
              <MenuIcon className="size-5" />
            </Button>
          </div>
        </Container>

        {/* Single-row 14 navigation links */}
        <MainNav />
      </header>

      <MobileMenu
        open={menuOpen}
        onOpenChange={setMenuOpen}
        language={language}
        onChangeLanguage={setLanguage}
      />

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Search Raynott</DialogTitle>
            <DialogDescription>
              Find pages, admissions links, and login portals.
            </DialogDescription>
          </DialogHeader>

          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search admissions, fees, portals..."
              className="pl-9 bg-mist/60 focus-visible:bg-white"
            />
          </div>

          <div className="flex flex-col gap-1 max-h-64 overflow-y-auto">
            {results.length > 0 ? (
              results.map((item) => (
                <Link
                  key={`${item.category}-${item.title}`}
                  href={item.href}
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="flex items-center justify-between rounded-[8px] px-3 py-2 hover:bg-mist transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-[14px] font-medium text-foreground group-hover:text-primary">
                      {item.title}
                    </span>
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>
                  <ArrowRightIcon className="size-4 text-muted-foreground group-hover:text-primary" />
                </Link>
              ))
            ) : (
              <p className="py-6 text-center text-[13.5px] text-muted-foreground">
                No results found for &ldquo;{query}&rdquo;.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
