import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/nav";
import Footer from "@/components/sections/footer";
import { ARTICLE_BODIES } from "@/content";
import { ARTICLES, formatDate } from "@/lib/articles";
import { FOUNDER_PAGE, SITE_URL, TAGLINE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} | James Oldham`,
    description: article.description,
    authors: [{ name: "James Oldham", url: SITE_URL }],
    alternates: { canonical: `/writing/${slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `/writing/${slug}`,
      type: "article",
      publishedTime: article.date,
      authors: [SITE_URL],
      images: ["/avatar.jpeg"],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  const Body = ARTICLE_BODIES[slug];
  if (!article || !Body) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    url: `${SITE_URL}/writing/${slug}`,
    image: `${SITE_URL}/avatar.jpeg`,
    author: {
      "@type": "Person",
      "@id": `${FOUNDER_PAGE}#person`,
      name: "James Oldham",
      url: FOUNDER_PAGE,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Nav />
        <article className="mt-12 md:mt-20">
          <h1 className="display max-w-[18ch] text-6xl md:text-8xl">
            {article.title}
          </h1>
          <p className="mt-8 text-muted-foreground">
            By James Oldham,{" "}
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
          <div className="mt-12 max-w-[62ch] space-y-6 text-xl leading-relaxed [&_h2]:pt-6 [&_h2]:text-3xl [&_h2]:font-bold">
            <Body />
          </div>
        </article>
        <aside className="mt-20 flex max-w-[44rem] items-center gap-5 border-t border-foreground pt-6">
          <Image
            src="/avatar.jpeg"
            alt="James Oldham"
            width={72}
            height={72}
            className="size-18 object-cover"
          />
          <p>
            <Link href="/" className="font-bold underline underline-offset-4">
              James Oldham
            </Link>{" "}
            is an {TAGLINE}.
          </p>
        </aside>
      </main>
      <Footer />
    </>
  );
}
