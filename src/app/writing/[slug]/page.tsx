import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import Nav from "@/components/nav";
import Footer from "@/components/sections/footer";
import { ARTICLE_BODIES } from "@/content";
import { ARTICLES, formatDate } from "@/lib/articles";
import { breadcrumbs, PERSON_REF } from "@/lib/schema";
import { SITE_URL, TAGLINE } from "@/lib/site";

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

  const url = `${SITE_URL}/writing/${slug}`;

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: article.title,
            description: article.description,
            datePublished: article.date,
            dateModified: article.date,
            inLanguage: "en-NZ",
            url,
            mainEntityOfPage: url,
            image: `${SITE_URL}/avatar.jpeg`,
            author: PERSON_REF,
            publisher: PERSON_REF,
          },
          breadcrumbs(
            { name: "Writing", path: "/writing" },
            { name: article.title, path: `/writing/${slug}` },
          ),
        ]}
      />
      <main className="mx-auto max-w-3xl px-6 pb-16">
        <Nav />
        <article className="mt-10">
          <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-muted-foreground">
            By James Oldham,{" "}
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
          <div className="mt-10 space-y-5 text-lg leading-relaxed [&_h2]:pt-4 [&_h2]:text-2xl [&_h2]:font-bold">
            <Body />
          </div>
        </article>
        <aside className="mt-16 flex items-center gap-4 border-t pt-6">
          <Image
            src="/avatar.jpeg"
            alt="James Oldham"
            width={72}
            height={72}
            className="size-16 rounded-full object-cover"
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
