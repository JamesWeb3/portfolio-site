import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/sections/footer";
import { TalkEntry } from "@/components/talk-entry";
import { TALKS } from "@/lib/talks";

const title = "Talks | James Oldham";
const description =
  "Talks and panels by James Oldham, AI entrepreneur and founder of Sentry AI, including the 2026 Australia-ASEAN Business Forum.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/talks" },
  openGraph: { title, description, url: "/talks", images: ["/avatar.jpeg"] },
};

export default function TalksPage() {
  return (
    <>
      <main className="mx-auto min-h-[80vh] max-w-7xl px-5 pb-24 sm:px-8">
        <Nav />
        <h1 className="display mt-12 text-7xl md:mt-20 md:text-9xl">Talks</h1>
        <p className="mt-6 mb-14 max-w-[55ch] text-xl leading-relaxed">
          I speak about getting teams to use AI for real work, and how to tell if
          it&apos;s helping. If you&apos;d like me at your event,{" "}
          <Link href="/#contact" className="underline underline-offset-4">
            send me a message
          </Link>
          .
        </p>
        {TALKS.map((t) => (
          <TalkEntry key={t.date} talk={t} />
        ))}
      </main>
      <Footer />
    </>
  );
}
