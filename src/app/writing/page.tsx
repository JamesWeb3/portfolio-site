import type { Metadata } from "next";
import { ArticleList } from "@/components/article-list";
import Nav from "@/components/nav";
import Footer from "@/components/sections/footer";

const title = "Writing | James Oldham";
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
      <main className="mx-auto min-h-[80vh] max-w-7xl px-5 pb-24 sm:px-8">
        <Nav />
        <h1 className="display mt-12 text-7xl md:mt-20 md:text-9xl">Writing</h1>
        <p className="mt-6 mb-14 max-w-[55ch] text-xl leading-relaxed">
          What I&apos;m building, what broke, and what I think about AI at work.
        </p>
        <ArticleList />
      </main>
      <Footer />
    </>
  );
}
