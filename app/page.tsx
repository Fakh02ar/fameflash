import Script from "next/script";
import { ArticleGrid } from "@/components/article-grid";
import { BreakingTicker } from "@/components/breaking-ticker";
import { EditorsPicks } from "@/components/home/editors-picks";
import { ExploreCategories } from "@/components/home/explore-categories";
import { Hero } from "@/components/home/hero";
import { Newsletter } from "@/components/newsletter";
import { SectionHeading } from "@/components/section-heading";
import { TrendingList } from "@/components/trending-list";
import {
  getAllArticles,
  getArticlesByCategory,
  getBreakingArticles,
  getCategories,
  getEditorsPicks,
  getFeaturedArticles,
  getTrendingArticles,
} from "@/lib/articles";
import { siteConfig } from "@/lib/site";

export default async function HomePage() {
  const [all, featured, breaking, trending, picks] = await Promise.all([
    getAllArticles(),
    getFeaturedArticles(),
    getBreakingArticles(),
    getTrendingArticles(6),
    getEditorsPicks(),
  ]);

  const [main, ...side] = featured;

  const heroSlugs = new Set(featured.slice(0, 3).map((a) => a.slug));
  const latest = all.filter((a) => !heroSlugs.has(a.slug));

  const categoryItems = await Promise.all(
    getCategories().map(async (category) => {
      const items = await getArticlesByCategory(category.slug);
      return { category, lead: items[0], count: items.length };
    })
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <BreakingTicker
        items={breaking.map((a) => ({
          title: a.title,
          slug: a.slug,
        }))}
      />

      <Hero main={main} side={side.slice(0, 2)} />

      <div className="mx-auto mt-16 grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:gap-10 lg:px-6">
        <section aria-labelledby="latest-heading" className="lg:col-span-2">
          <SectionHeading
            id="latest-heading"
            title="Latest news"
            href="/search"
            linkLabel="All stories"
          />
          <ArticleGrid articles={latest} pageSize={4} columns="two" />
        </section>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          {/* Adsterra Native Banner */}
          <div className="mb-8 flex justify-center">
            <div id="container-d5277304938476b76560deaedd489815"></div>

            <Script
              id="adsterra-native-banner"
              src="https://bicea.org/21/d5277304938476b76560deaedd489815"
              strategy="afterInteractive"
              data-cfasync="false"
            />
          </div>

          <TrendingList articles={trending} />
        </aside>
      </div>

      <div className="mt-20 flex flex-col gap-20">
        <ExploreCategories items={categoryItems} />
        <EditorsPicks articles={picks} />
        <Newsletter />
      </div>
    </>
  );
}
