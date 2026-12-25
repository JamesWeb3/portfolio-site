import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleList } from "@/components/article-list";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import Footer from "@/components/sections/footer";
import { TalkEntry } from "@/components/talk-entry";
import { Button } from "@/components/ui/button";
import { PERSON_REF } from "@/lib/schema";
import {
  DESCRIPTION,
  FOUNDER_PAGE,
  PROFILES,
  PROJECTS,
  SITE_URL,
  TAGLINE,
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
const siteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "James Oldham",
  url: SITE_URL,
  inLanguage: "en-NZ",
  publisher: PERSON_REF,
};

const profileSchema = {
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

const link = "underline underline-offset-4 hover:text-muted-foreground";
const h2 = "text-3xl font-bold tracking-tight";

export default function Home() {
  return (
    <main>
      <JsonLd graph={[siteSchema, profileSchema]} />

      <div className="mx-auto flex max-w-3xl flex-col gap-20 px-6 py-16 md:py-24">
        <header className="flex flex-col gap-6">
          <Image
            src="/avatar.jpeg"
            alt="James Oldham"
            width={160}
            height={160}
            priority
            className="size-32 rounded-full object-cover md:size-40"
          />
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            James Oldham
          </h1>
          <p className="text-xl text-muted-foreground md:text-2xl">{TAGLINE}.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="https://sentrysolutions.ai">Visit Sentry AI</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Get in touch</a>
            </Button>
          </div>
        </header>

        <section id="about" className="flex flex-col gap-4 text-lg leading-relaxed">
          <h2 className={h2}>About me</h2>
          <p>
            I&apos;m the founder of{" "}
            <a href="https://sentrysolutions.ai" className={link}>
              Sentry AI
            </a>
            , an AI consulting and development agency in Auckland. We move teams
            across New Zealand and Australia onto Claude and ChatGPT, one workflow
            at a time. I do the engineering, and I teach it in person.
          </p>
          <p>
            Before Sentry AI I built custom AI systems for large enterprise teams,
            including the NBA, and worked on startups like Agentive. I studied
            mechanical engineering at Auckland University of Technology, then
            moved to software pretty quickly.
          </p>
          <p>
            There&apos;s more on{" "}
            <a href={FOUNDER_PAGE} className={link}>
              my founder page at Sentry AI
            </a>
            .
          </p>
        </section>

        <section id="writing" className="flex flex-col gap-4">
          <h2 className={h2}>What I write about</h2>
          <p className="text-lg text-muted-foreground">
            Mostly how to get a team using AI for real work.
          </p>
          <ArticleList />
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/writing" className={link}>
              See my writing page
            </Link>
            <a href="https://sentrysolutions.ai/blog" className={link}>
              Read the rest on the Sentry AI blog
            </a>
          </p>
        </section>

        <section id="talks" className="flex flex-col gap-6">
          <h2 className={h2}>Talks</h2>
          <TalkEntry talk={TALKS[0]} as="h3" />
          <p>
            <Link href="/talks" className={link}>
              See my talks page
            </Link>
          </p>
        </section>
      </div>

      <section id="portfolio" className="bg-muted px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          <h2 className={h2}>Things I&apos;ve built</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/${project.slug}`}
                  className="flex h-full flex-col gap-4 rounded-xl bg-background p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  {project.video ? (
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-hidden
                      className="aspect-video w-full rounded-lg object-cover"
                    />
                  ) : (
                    <Image
                      src={project.image!}
                      alt={`Screenshot of ${project.title}`}
                      width={640}
                      height={360}
                      className="aspect-video w-full rounded-lg object-cover"
                    />
                  )}
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto flex max-w-3xl flex-col gap-20 px-6 py-20">
        <section id="contact" className="flex flex-col gap-6">
          <h2 className={h2}>Get in touch</h2>
          <p className="text-lg text-muted-foreground">
            For a podcast, a talk, press or a project, send me a message here.
          </p>
          <ContactForm />
        </section>

        <nav aria-label="Profiles" className="flex flex-wrap gap-6 text-lg">
          {PROFILES.map((profile) => (
            <a key={profile.href} href={profile.href} rel="me" className={link}>
              {profile.label}
            </a>
          ))}
        </nav>
      </div>

      <Footer />
    </main>
  );
}
