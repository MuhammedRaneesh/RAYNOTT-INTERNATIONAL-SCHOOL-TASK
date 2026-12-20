"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon, PhoneIcon } from "lucide-react";
import { MAIN_NAV_ITEMS, type NavItem } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

export function MainNav() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMenu(null);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenMenu = (label: string) => {
    clearCloseTimer();
    setActiveMenu(label);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 130);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const currentMenuItem: NavItem | undefined = activeMenu
    ? MAIN_NAV_ITEMS.find((i) => i.label === activeMenu && i.children?.length)
    : undefined;

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      onMouseLeave={handleScheduleClose}
      className="hidden lg:block w-full border-t border-line/90 relative"
    >
      <Container className="h-[44px] flex items-center">
        <ul className="flex w-full flex-nowrap items-center justify-between gap-x-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {MAIN_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const hasChildren = Boolean(item.children?.length);
            const menuOpen = activeMenu === item.label;

            if (!hasChildren) {
              return (
                <li
                  key={item.label}
                  className="shrink-0"
                  onMouseEnter={() => {
                    clearCloseTimer();
                    setActiveMenu(null);
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-[44px] items-center px-1.5 min-[1400px]:px-2 text-[12.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary rounded-sm",
                      active
                        ? "text-primary font-bold"
                        : "text-ink/90 hover:text-primary"
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="absolute inset-x-1.5 bottom-0 h-[2.5px] rounded-t-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            }

            return (
              <li
                key={item.label}
                className="shrink-0"
                onMouseEnter={() => handleOpenMenu(item.label)}
              >
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-haspopup="true"
                  onClick={() => setActiveMenu(menuOpen ? null : item.label)}
                  className={cn(
                    "relative inline-flex h-[44px] items-center gap-0.5 px-1.5 min-[1400px]:px-2 text-[12.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary rounded-sm cursor-pointer",
                    active || menuOpen
                      ? "text-primary font-bold"
                      : "text-ink/90 hover:text-primary"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDownIcon
                    className={cn(
                      "size-3.5 transition-transform duration-150",
                      menuOpen ? "rotate-180 text-primary" : "opacity-65"
                    )}
                  />
                  {(active || menuOpen) && (
                    <span
                      className="absolute inset-x-1.5 bottom-0 h-[2.5px] rounded-t-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </Container>

      {/* Full-Width Editorial Mega-Menu Panel */}
      {currentMenuItem && (
        <div
          onMouseEnter={clearCloseTimer}
          onMouseLeave={handleScheduleClose}
          className="absolute inset-x-0 top-full border-y border-line bg-white shadow-[0_24px_48px_-16px_rgba(27,22,80,0.24)] z-50"
        >
          <Container className="py-6 grid grid-cols-12 gap-8 items-start">
            <div
              className={cn(
                "flex flex-col gap-3",
                currentMenuItem.secondaryChildren ? "col-span-5" : "col-span-8"
              )}
            >
              <div className="flex items-center justify-between border-b border-line pb-2.5">
                <p className="font-display text-[15px] font-bold text-dark">
                  {currentMenuItem.megaTitle ?? currentMenuItem.label}
                </p>
                <Link
                  href={currentMenuItem.href}
                  onClick={() => setActiveMenu(null)}
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:text-dark transition-colors"
                >
                  <span>View {currentMenuItem.label}</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>

              <ul
                className={cn(
                  "grid gap-1",
                  currentMenuItem.secondaryChildren
                    ? "grid-cols-1"
                    : "grid-cols-2 gap-x-6 gap-y-2"
                )}
              >
                {currentMenuItem.children?.map((child) => (
                  <li key={child.label}>
                    <Link
                      href={child.href}
                      onClick={() => setActiveMenu(null)}
                      className="group flex flex-col gap-0.5 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-dark group-hover:text-primary transition-colors">
                          {child.label}
                        </span>
                        {child.meta && (
                          <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-semibold text-primary group-hover:bg-white">
                            {child.meta}
                          </span>
                        )}
                      </div>
                      <span className="text-[12.5px] leading-[1.45] text-muted-foreground">
                        {child.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {currentMenuItem.secondaryChildren && (
              <div className="col-span-3 flex flex-col gap-3">
                <p className="font-display text-[15px] font-bold text-dark border-b border-line pb-2.5">
                  {currentMenuItem.secondaryTitle}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {currentMenuItem.secondaryChildren.map((child) => (
                    <li key={child.label}>
                      <Link
                        href={child.href}
                        onClick={() => setActiveMenu(null)}
                        className="group flex flex-col gap-0.5 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span className="text-[14px] font-semibold text-dark group-hover:text-primary transition-colors">
                          {child.label}
                        </span>
                        <span className="text-[12.5px] leading-[1.45] text-muted-foreground">
                          {child.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentMenuItem.feature && (
              <div className="col-span-4 rounded-[14px] border border-line bg-mist/75 overflow-hidden flex flex-col">
                <div className="relative h-28 w-full overflow-hidden bg-line/40">
                  <Image
                    src={currentMenuItem.feature.image}
                    alt={currentMenuItem.feature.imageAlt}
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-dark/65 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2.5 left-3.5 text-[11.5px] font-semibold text-white">
                    {currentMenuItem.feature.eyebrow}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <h4 className="font-display text-[15.5px] font-bold leading-snug text-dark">
                    {currentMenuItem.feature.title}
                  </h4>
                  <p className="text-[12.5px] leading-[1.5] text-muted-foreground">
                    {currentMenuItem.feature.description}
                  </p>
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <Link
                      href={currentMenuItem.feature.href}
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:text-dark transition-colors"
                    >
                      <span>{currentMenuItem.feature.ctaLabel}</span>
                      <ArrowRightIcon className="size-3.5" />
                    </Link>
                    {currentMenuItem.label === "Admissions" && (
                      <a
                        href="tel:+918041238910"
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-muted-foreground hover:text-primary"
                      >
                        <PhoneIcon className="size-3.5" />
                        <span>Call desk</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </Container>
        </div>
      )}
    </nav>
  );
}
