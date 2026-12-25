import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import Nav from "@/components/nav";
import Footer from "@/components/sections/footer";
import { TalkEntry } from "@/components/talk-entry";
import { breadcrumbs, PERSON_REF } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { TALKS } from "@/lib/talks";

const title = "AI Talks and Panels | James Oldham";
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
      <JsonLd
        graph={[
          {
            "@type": "CollectionPage",
            name: title,
            description,
            url: `${SITE_URL}/talks`,
            about: PERSON_REF,
          },
          breadcrumbs({ name: "Talks", path: "/talks" }),
        ]}
      />
      <main className="mx-auto min-h-[80vh] max-w-3xl px-6 pb-16">
        <Nav />
        <h1 className="mt-10 text-5xl font-bold tracking-tight">Talks</h1>
        <p className="mt-4 mb-12 text-lg leading-relaxed text-muted-foreground">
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
