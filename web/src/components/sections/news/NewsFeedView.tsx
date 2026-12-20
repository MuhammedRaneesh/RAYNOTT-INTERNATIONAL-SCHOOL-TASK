"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FileTextIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import {
  LATEST_CIRCULARS,
  NEWS_ARTICLES,
  NEWS_CATEGORIES,
  type NewsCategory,
  type SchoolCircular,
} from "@/lib/news-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

const CATEGORY_BADGE_CLASS: Record<Exclude<NewsCategory, "All">, string> = {
  Notices: "bg-sky text-dark border-[#B8D5FA]",
  Achievements: "bg-mist text-primary border-line",
  Events: "bg-[#FFF3E6] text-[#9A4700] border-[#F6CCA0]",
  Academics: "bg-[#ECFDF3] text-[#15803D] border-[#C6F0D6]",
};

export function NewsFeedView() {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeCircular, setActiveCircular] = useState<SchoolCircular | null>(
    null
  );

  const featuredArticle = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCat =
        activeCategory === "All" || article.category === activeCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = filteredArticles.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCategoryChange = (cat: NewsCategory) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {/* Hero Header */}
      <section className="bg-mist border-b border-line pt-5 pb-8 lg:pt-6 lg:pb-10">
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
                  News &amp; Updates
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-dark text-balance">
                News and updates
              </h1>
              <p className="mt-3 text-[16px] sm:text-[17.5px] leading-[1.62] text-muted-foreground max-w-[56ch] text-pretty">
                Announcements, campus stories, academic notices, and parent circulars from Raynott International School.
              </p>
            </div>

            <div className="hidden lg:flex items-end gap-3 shrink-0" aria-hidden="true">
              <span className="w-11 h-16 rounded-t-full border-2 border-primary/25 bg-white/50" />
              <span className="size-3 rounded-full bg-accent mb-1" />
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Story */}
      <section className="bg-white pt-9 pb-5 lg:pt-11 lg:pb-6">
        <Container>
          <article className="rounded-[20px] border border-line bg-mist p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[360px] aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[14px] border-4 border-white bg-white shadow-[0_18px_38px_-20px_rgba(27,22,80,0.22)]">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge
                  variant="outline"
                  className={cn(
                    "rounded-[8px] px-3 py-1 text-[12px]",
                    CATEGORY_BADGE_CLASS[featuredArticle.category]
                  )}
                >
                  {featuredArticle.category}
                </Badge>
                <span className="text-[13px] font-medium text-muted-foreground">
                  {featuredArticle.date}
                </span>
                <span className="text-[13px] text-muted-foreground">
                  &bull; {featuredArticle.readTime}
                </span>
              </div>

              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.025em] text-dark text-balance">
                {featuredArticle.title}
              </h2>

              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-ink/85 max-w-[56ch] text-pretty">
                {featuredArticle.excerpt}
              </p>

              <div className="pt-2">
                <Button asChild variant="accent" size="lg" className="h-11 px-6">
                  <Link href={`/news/${featuredArticle.slug}`}>
                    <span>Read more</span>
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </article>
        </Container>
      </section>

      {/* Main Grid + Sidebar */}
      <section className="bg-white py-8 lg:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 8 cols: News Grid + Pagination */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
                <p className="text-[13.5px] font-semibold text-dark">
                  {activeCategory === "All" ? "All updates" : activeCategory}
                  <span className="ml-2 text-muted-foreground font-medium tabular-nums">
                    ({filteredArticles.length}{" "}
                    {filteredArticles.length === 1 ? "story" : "stories"})
                  </span>
                </p>
                {(activeCategory !== "All" || searchQuery.trim()) && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("All");
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <XIcon className="size-3.5" />
                    <span>Clear filters</span>
                  </button>
                )}
              </div>

              {paginatedArticles.length === 0 ? (
                <div className="rounded-card border border-line bg-mist p-10 text-center">
                  <p className="font-display text-[20px] font-bold text-dark">
                    No matching articles found
                  </p>
                  <p className="mt-1.5 text-[14.5px] text-muted-foreground">
                    Try another keyword or switch back to all categories.
                  </p>
                  <Button
                    type="button"
                    variant="default"
                    className="mt-4"
                    onClick={() => {
                      setActiveCategory("All");
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                  >
                    Show all updates
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {paginatedArticles.map((article) => (
                    <article
                      key={article.slug}
                      className="group flex flex-col overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-primary/45"
                    >
                      <Link
                        href={`/news/${article.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-mist block"
                      >
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 440px"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </Link>

                      <div className="p-5 flex flex-col gap-2.5 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <Badge
                            variant="outline"
                            className={cn(
                              "rounded-[7px] px-2.5 py-0.5 text-[11px]",
                              CATEGORY_BADGE_CLASS[article.category]
                            )}
                          >
                            {article.category}
                          </Badge>
                          <span className="text-[12px] font-medium text-muted-foreground">
                            {article.date}
                          </span>
                        </div>

                        <h3 className="font-display text-[19px] font-bold leading-snug text-dark text-balance">
                          <Link
                            href={`/news/${article.slug}`}
                            className="hover:text-primary transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="text-[14px] leading-[1.58] text-muted-foreground flex-1">
                          {article.excerpt}
                        </p>

                        <Link
                          href={`/news/${article.slug}`}
                          className="mt-2 inline-flex w-fit items-center gap-1.5 text-[13.5px] font-bold text-primary hover:text-dark transition-colors"
                        >
                          <span>Read more</span>
                          <ArrowRightIcon className="size-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="News pagination"
                  className="flex flex-wrap items-center justify-center gap-2 pt-2"
                >
                  <Button
                    type="button"
                    variant="outline"
                    disabled={safePage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  >
                    <ChevronLeftIcon className="size-4" />
                    <span>Previous</span>
                  </Button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          aria-current={isCurrent ? "page" : undefined}
                          onClick={() => setCurrentPage(pageNum)}
                          className={cn(
                            "size-9 rounded-btn text-[13.5px] font-bold transition-colors cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isCurrent
                              ? "bg-primary text-primary-foreground"
                              : "border border-line bg-white text-dark hover:border-primary/50"
                          )}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}

                  <Button
                    type="button"
                    variant="outline"
                    disabled={safePage === totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                  >
                    <span>Next</span>
                    <ChevronRightIcon className="size-4" />
                  </Button>
                </nav>
              )}

              <p className="text-[12.5px] text-muted-foreground">
                <span className="font-semibold text-dark">Editorial note:</span> Articles, dates, and circulars above are sample layout content pending official school announcements.
              </p>
            </div>

            {/* Right 4 cols: Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-[122px]">
              {/* Search Box */}
              <div className="rounded-card border border-line bg-white p-5 flex flex-col gap-3">
                <h2 className="font-display text-[19px] font-bold text-dark">
                  Search news
                </h2>
                <div className="relative">
                  <SearchIcon
                    className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search articles..."
                    aria-label="Search articles"
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="rounded-card border border-line bg-white p-5 flex flex-col gap-3">
                <h2 className="font-display text-[19px] font-bold text-dark">
                  Categories
                </h2>
                <ul className="flex flex-col gap-1">
                  {NEWS_CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;
                    const count =
                      category === "All"
                        ? NEWS_ARTICLES.length
                        : NEWS_ARTICLES.filter((a) => a.category === category)
                            .length;

                    return (
                      <li key={category}>
                        <button
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          className={cn(
                            "w-full flex items-center justify-between px-3 py-2 rounded-[9px] text-[13.5px] font-semibold transition-colors cursor-pointer",
                            isActive
                              ? "bg-mist text-primary"
                              : "text-ink hover:bg-mist/60 hover:text-primary"
                          )}
                        >
                          <span>
                            {category === "All" ? "All updates" : category}
                          </span>
                          <span className="tabular-nums text-[12px] text-muted-foreground">
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Latest Circulars */}
              <div className="rounded-card border border-line bg-white p-5 flex flex-col gap-3">
                <h2 className="font-display text-[19px] font-bold text-dark">
                  Latest circulars
                </h2>
                <ul className="divide-y divide-line">
                  {LATEST_CIRCULARS.map((circular) => (
                    <li
                      key={circular.id}
                      className="py-3 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveCircular(circular)}
                        className="flex items-start gap-2.5 text-left text-[13.5px] font-medium text-ink hover:text-primary transition-colors cursor-pointer"
                      >
                        <FileTextIcon className="size-4 text-primary shrink-0 mt-0.5" />
                        <span>{circular.title}</span>
                      </button>
                      <Badge
                        variant="secondary"
                        className="rounded-[6px] px-2 py-0.5 text-[10.5px] shrink-0"
                      >
                        PDF
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Email Subscribe */}
              <div className="rounded-card border border-[#B8D5FA] bg-sky p-6 flex flex-col gap-3">
                <h2 className="font-display text-[19px] font-bold text-dark">
                  Get updates by email
                </h2>
                <p className="text-[13.5px] leading-[1.58] text-[#1F3558]">
                  Receive weekly school notices, event reminders, and newsletters directly in your inbox.
                </p>

                {subscribed ? (
                  <div className="rounded-[10px] bg-white/90 border border-[#B8D5FA] p-3.5 flex items-start gap-2.5">
                    <CheckCircle2Icon className="size-4 text-[#15803D] shrink-0 mt-0.5" />
                    <p className="text-[13px] font-medium text-dark leading-snug">
                      Subscription preview noted locally. Connect an email service to send real newsletters.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="parent@example.com"
                      aria-label="Email address"
                      className="bg-white border-[#9EC3F5]"
                    />
                    <Button type="submit" variant="accent" size="lg" className="w-full">
                      Subscribe
                    </Button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Circular preview dialog */}
      <Dialog
        open={activeCircular !== null}
        onOpenChange={(open) => {
          if (!open) setActiveCircular(null);
        }}
      >
        <DialogContent className="sm:max-w-[440px]">
          {activeCircular && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-[20px] text-dark">
                  {activeCircular.title}
                </DialogTitle>
                <DialogDescription>
                  Published {activeCircular.date} &bull; {activeCircular.fileSize}
                </DialogDescription>
              </DialogHeader>
              <p className="text-[14px] leading-[1.6] text-muted-foreground">
                {activeCircular.summary}
              </p>
              <p className="rounded-[10px] bg-mist border border-line px-3.5 py-2.5 text-[12.5px] text-muted-foreground">
                Upload the official PDF file to <code className="font-mono text-dark">public/docs/</code> and link it here to enable live downloads.
              </p>
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveCircular(null)}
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
