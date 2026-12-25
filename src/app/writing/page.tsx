import type { Metadata } from "next";
import { ArticleList } from "@/components/article-list";
import { JsonLd } from "@/components/json-ld";
import Nav from "@/components/nav";
import Footer from "@/components/sections/footer";
import { ARTICLES } from "@/lib/articles";
import { breadcrumbs, PERSON_REF } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

const title = "Writing on AI at Work | James Oldham";
const description =
  "Articles by James Oldham, AI entrepreneur and founder of Sentry AI, on building AI systems and getting teams to use them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/writing" },
  openGraph: { title, description, url: "/writing", images: ["/avatar.jpeg"] },
};

export default function WritingPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Blog",
            "@id": `${SITE_URL}/writing#blog`,
            name: title,
            description,
            url: `${SITE_URL}/writing`,
            author: PERSON_REF,
            blogPost: ARTICLES.map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              url: `${SITE_URL}/writing/${a.slug}`,
              datePublished: a.date,
              author: PERSON_REF,
            })),
          },
          breadcrumbs({ name: "Writing", path: "/writing" }),
        ]}
      />
      <main className="mx-auto min-h-[80vh] max-w-3xl px-6 pb-16">
        <Nav />
        <h1 className="mt-10 text-5xl font-bold tracking-tight">Writing</h1>
        <p className="mt-4 mb-12 text-lg leading-relaxed text-muted-foreground">
          What I&apos;m building, what broke, and what I think about AI at work.
        </p>
        <ArticleList />
      </main>
      <Footer />
    </>
  );
}
