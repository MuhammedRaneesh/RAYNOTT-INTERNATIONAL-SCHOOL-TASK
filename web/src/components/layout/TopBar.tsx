"use client";

import Link from "next/link";
import React from "react";
import { ChevronDownIcon, GlobeIcon, SearchIcon } from "lucide-react";
import { LANGUAGES, SCHOOL_INFO } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopBarProps {
  onOpenSearch: () => void;
  language: string;
  onChangeLanguage: (code: string) => void;
}

export function TopBar({
  onOpenSearch,
  language,
  onChangeLanguage,
}: TopBarProps) {
  return (
    <div className="bg-dark text-white h-[34px] flex items-center">
      <Container className="flex items-center justify-between gap-4">
        <Link
          href="/admissions/apply"
          className="inline-flex items-center gap-2 text-[12px] font-medium text-white/95 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors"
        >
          <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          <span className="font-semibold text-white">Admission Open</span>
          <span className="hidden sm:inline text-line/80">
            Session {SCHOOL_INFO.admissionSession}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-4 text-[12px] font-medium text-white/90">
            <Link
              href="/login?role=parent"
              className="hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors"
            >
              Parent Login
            </Link>
            <Link
              href="/login?role=student"
              className="hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors"
            >
              Student Login
            </Link>
            <Link
              href="/login?role=staff"
              className="hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors"
            >
              Staff Login
            </Link>
          </div>

          <Separator orientation="vertical" className="h-3 bg-white/25" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Select language"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-white/90 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors cursor-pointer"
              >
                <GlobeIcon className="size-3.5 opacity-90" />
                <span>{language}</span>
                <ChevronDownIcon className="size-3 opacity-75" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36">
              {LANGUAGES.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => onChangeLanguage(lang.code)}
                  className={
                    language === lang.code
                      ? "bg-mist font-bold text-primary"
                      : ""
                  }
                >
                  <span className="flex-1">{lang.label}</span>
                  <span className="text-[11px] text-muted-foreground">
                    {lang.code}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search website"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/90 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors cursor-pointer"
          >
            <SearchIcon className="size-3.5 opacity-90" />
            <span>Search</span>
          </button>
        </div>

        <div className="flex md:hidden items-center gap-3.5">
          <Link
            href="/login"
            className="text-[12px] font-semibold text-white hover:text-accent"
          >
            Logins
          </Link>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search website"
            className="inline-flex items-center justify-center text-white hover:text-accent cursor-pointer"
          >
            <SearchIcon className="size-4" />
          </button>
        </div>
      </Container>
    </div>
  );
}
