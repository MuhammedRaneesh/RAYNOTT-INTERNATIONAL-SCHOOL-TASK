import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckCircle2Icon, ChevronRightIcon } from "lucide-react";
import {
  getArticleBySlug,
  getRelatedArticles,
  NEWS_ARTICLES,
  type NewsCategory,
} from "@/lib/news-data";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/badge";
import { ArticleShareBar } from "@/components/sections/news/ArticleShareBar";
import { cn } from "@/lib/utils";

const CATEGORY_BADGE_CLASS: Record<Exclude<NewsCategory, "All">, string> = {
  Notices: "bg-sky text-dark border-[#B8D5FA]",
  Achievements: "bg-mist text-primary border-line",
  Events: "bg-[#FFF3E6] text-[#9A4700] border-[#F6CCA0]",
  Academics: "bg-[#ECFDF3] text-[#15803D] border-[#C6F0D6]",
};

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: "Article Not Found | Raynott International School",
    };
  }
  return {
    title: `${article.title} | Raynott International School`,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article.slug, 3);

  return (
    <>
      {/* Article Header */}
      <section className="bg-mist border-b border-line pt-5 pb-8 lg:pt-6 lg:pb-10">
        <Container className="max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRightIcon className="size-3.5 opacity-60" />
                <Link href="/news" className="hover:text-primary transition-colors">
                  News &amp; Updates
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRightIcon className="size-3.5 opacity-60" />
                <span className="font-semibold text-primary" aria-current="page">
                  Article
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
            <Badge
              variant="outline"
              className={cn(
                "rounded-[8px] px-3 py-1 text-[12px]",
                CATEGORY_BADGE_CLASS[article.category]
              )}
            >
              {article.category}
            </Badge>
            <span className="text-[13px] font-medium text-muted-foreground">
              {article.date}
            </span>
            <span className="text-[13px] text-muted-foreground">
              &bull; {article.readTime}
            </span>
          </div>

          <h1 className="font-display text-[30px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.08] tracking-[-0.03em] text-dark text-balance">
            {article.title}
          </h1>
        </Container>
      </section>

      {/* Hero Image & Body */}
      <article className="bg-white py-9 lg:py-12">
        <Container className="max-w-4xl flex flex-col gap-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] border border-line bg-mist">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-5 text-[16.5px] sm:text-[17.5px] leading-[1.76] text-ink/90 max-w-[70ch]">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {article.highlights && article.highlights.length > 0 && (
            <div className="rounded-card border border-line bg-mist p-5 sm:p-6 max-w-[70ch]">
              <h2 className="font-display text-[18px] font-bold text-dark mb-3">
                Key highlights
              </h2>
              <ul className="space-y-2">
                {article.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-ink"
                  >
                    <CheckCircle2Icon className="size-4 text-primary shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-[12.5px] text-muted-foreground">
            Sample article and placeholder image shown for layout preview — replace with verified school reporting before publishing.
          </p>

          <ArticleShareBar title={article.title} slug={article.slug} />
        </Container>
      </article>

      {/* Related News */}
      <section className="bg-mist border-t border-line py-11 lg:py-14">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
              Related news
            </h2>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:text-dark transition-colors"
            >
              <span>All news &amp; updates</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col rounded-card border border-line bg-white p-5 transition-colors hover:border-primary/45"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge
                    variant="outline"
                    className={cn(
                      "rounded-[7px] px-2.5 py-0.5 text-[11px]",
                      CATEGORY_BADGE_CLASS[item.category]
                    )}
                  >
                    {item.category}
                  </Badge>
                  <span className="text-[12px] text-muted-foreground">
                    {item.date}
                  </span>
                </div>

                <h3 className="font-display text-[18px] font-bold leading-snug text-dark text-balance flex-1">
                  <Link
                    href={`/news/${item.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {item.title}
                  </Link>
                </h3>

                <Link
                  href={`/news/${item.slug}`}
                  className="mt-4 inline-flex w-fit items-center gap-1.5 text-[13.5px] font-bold text-primary hover:text-dark transition-colors"
                >
                  <span>Read more</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
