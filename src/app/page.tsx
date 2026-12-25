import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ArticleList } from "@/components/article-list";
import Nav from "@/components/nav";
import Footer from "@/components/sections/footer";
import { TalkEntry } from "@/components/talk-entry";
import { Button } from "@/components/ui/button";
import {
  DESCRIPTION,
  FOUNDER_PAGE,
  PROFILES,
  PROJECTS,
  SITE_URL,
  TITLE,
} from "@/lib/site";
import { TALKS } from "@/lib/talks";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    type: "profile",
    firstName: "James",
    lastName: "Oldham",
    images: [{ url: "/avatar.jpeg", alt: "James Oldham" }],
  },
};

// The Person @id is the one sentrysolutions.ai uses, so search engines read
// both sites as describing the same James Oldham.
const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#page`,
  url: SITE_URL,
  name: TITLE,
  mainEntity: {
    "@type": "Person",
    "@id": `${FOUNDER_PAGE}#person`,
    name: "James Oldham",
    givenName: "James",
    familyName: "Oldham",
    jobTitle: "Founder",
    description: DESCRIPTION,
    disambiguatingDescription:
      "AI entrepreneur in Auckland, New Zealand. Not the civil engineer (1801 to 1890), the surgeon (1817 to 1881) or the baseball pitcher (1893 to 1930) of the same name.",
    url: FOUNDER_PAGE,
    image: `${SITE_URL}/avatar.jpeg`,
    worksFor: {
      "@type": "Organization",
      "@id": "https://sentrysolutions.ai/#organization",
      name: "Sentry AI",
      url: "https://sentrysolutions.ai",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Auckland University of Technology",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Auckland",
      addressCountry: "NZ",
    },
    sameAs: [
      SITE_URL,
      ...PROFILES.map((p) => p.href).filter((href) => href !== FOUNDER_PAGE),
    ],
  },
};

/** The other James Oldhams people find first. Facts from the linked pages. */
const NAMESAKES = [
  {
    who: "Civil engineer, Hull",
    years: "1801 to 1890",
    href: "https://en.wikipedia.org/wiki/James_Oldham",
  },
  {
    who: "Surgeon",
    years: "1817 to 1881",
    href: "https://livesonline.rcseng.ac.uk/biogs/E002841b.htm",
  },
  {
    who: "Baseball pitcher, St. Louis",
    years: "1893 to 1930",
    href: "https://en.wikipedia.org/wiki/Jimmy_Oldham",
  },
];

const link = "underline underline-offset-4 hover:decoration-2";
const h2 = "display text-6xl md:text-8xl";
const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const entry =
  "grid grid-cols-[1fr_auto] items-baseline gap-x-6 px-3 py-3 sm:grid-cols-[8rem_1fr_auto] md:grid-cols-[11.5rem_1fr_auto]";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <main>
        <header className={`${wrap} pb-20 md:pb-28`}>
          <Nav />
          <h1 className="display mt-8 -ml-[0.03em] text-[calc((100vw-2.5rem)/5)] whitespace-nowrap sm:text-[min(calc((100vw-4rem)/5),15.4rem)]">
            James Oldham
          </h1>
          <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <div>
              <p className="max-w-[40ch] text-xl md:text-2xl">
                There have been a few of us. You&apos;re probably after the one
                who builds AI.
              </p>
              <ul className="mt-8 border-t border-foreground">
                {NAMESAKES.map((n) => (
                  <li key={n.href} className="border-b border-border">
                    <a
                      href={n.href}
                      className={`${entry} text-muted-foreground hover:text-foreground`}
                    >
                      <span className="hidden sm:block">Oldham, James</span>
                      <span>{n.who}</span>
                      <span className="tabular-nums">{n.years}</span>
                    </a>
                  </li>
                ))}
                <li
                  className={`${entry} marker-stroke py-5 text-xl font-bold md:text-2xl`}
                >
                  <span className="hidden whitespace-nowrap md:block">
                    Oldham, James
                  </span>
                  <span className="sm:col-span-2 md:col-span-1">AI entrepreneur and founder of Sentry AI, Auckland</span>
                  <span>Now</span>
                </li>
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button asChild size="lg" className="h-12 px-7 text-base">
                  <a href="https://sentrysolutions.ai">Visit Sentry AI</a>
                </Button>
                <a href="#contact" className={`${link} text-lg`}>
                  Get in touch
                </a>
              </div>
            </div>
            <Image
              src="/avatar.jpeg"
              alt="James Oldham, founder of Sentry AI"
              width={640}
              height={800}
              priority
              className="aspect-[4/5] w-full object-cover sm:max-w-80"
            />
          </div>
        </header>

        <section
          id="about"
          className={`${wrap} grid gap-8 pb-24 md:pb-32 lg:grid-cols-[2fr_3fr] lg:gap-16`}
        >
          <h2 className={h2}>About me</h2>
          <div className="flex max-w-[62ch] flex-col gap-6 text-xl leading-relaxed">
            <p>
              I&apos;m the founder of{" "}
              <a href="https://sentrysolutions.ai" className={link}>
                Sentry AI
              </a>
              , an AI consulting and development agency in Auckland. We move teams
              across New Zealand and Australia onto Claude and ChatGPT, one
              workflow at a time. I do the engineering, and I teach it in person.
            </p>
            <p>
              Before Sentry AI I built custom AI systems for large enterprise
              teams, including the NBA, and worked on startups like Agentive. I
              studied mechanical engineering at Auckland University of Technology,
              then moved to software pretty quickly.
            </p>
            <p>
              There&apos;s more on{" "}
              <a href={FOUNDER_PAGE} className={link}>
                my founder page at Sentry AI
              </a>
              .
            </p>
          </div>
        </section>

        <section id="writing" className={`${wrap} pb-24 md:pb-32`}>
          <h2 className={`${h2} mb-10`}>Writing</h2>
          <ArticleList />
        </section>

        <section id="talks" className={`${wrap} pb-24 md:pb-32`}>
          <h2 className={`${h2} mb-10`}>Talks</h2>
          <TalkEntry talk={TALKS[0]} as="h3" />
          <Link href="/talks" className={`${link} text-lg`}>
            Ask me to speak
          </Link>
        </section>

        <section id="work" className={`${wrap} pb-24 md:pb-32`}>
          <h2 className={`${h2} mb-10`}>Things I&apos;ve built</h2>
          <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <li key={project.slug}>
                <Link href={`/${project.slug}`} className="group block">
                  {project.video ? (
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-hidden
                      className="aspect-video w-full bg-muted object-cover"
                    />
                  ) : (
                    <Image
                      src={project.image!}
                      alt={`Screenshot of ${project.title}`}
                      width={960}
                      height={540}
                      className="aspect-video w-full bg-muted object-cover"
                    />
                  )}
                  <h3 className="mt-5 text-2xl font-bold underline-offset-4 group-hover:underline">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[50ch] text-lg text-muted-foreground">
                    {project.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="bg-marker">
          <div
            className={`${wrap} grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-16`}
          >
            <div>
              <h2 className={h2}>You found the right one</h2>
              <p className="mt-6 max-w-[40ch] text-xl leading-relaxed">
                For a podcast, a talk, press or a project, send me a message. It
                goes straight to my inbox.
              </p>
            </div>
            <div className="bg-background p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
