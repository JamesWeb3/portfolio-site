export type Article = {
  slug: string;
  title: string;
  description: string;
  /** The day it went live, YYYY-MM-DD. */
  date: string;
};

/** Articles on this site, newest first. The text of each one is in
 *  src/content/<slug>.tsx, listed in src/content/index.ts. */
export const ARTICLES: Article[] = [
  {
    slug: "my-website-said-sent",
    title: "My website said “sent”. Nobody got the message.",
    description:
      "James Oldham on a contact form that lied, and why the same check matters when an AI tells you a job is done.",
    date: "2026-12-25",
  },
];

/** Pieces James wrote on the Sentry AI blog. Linked, never copied here. */
export const SENTRY_ARTICLES = [
  {
    title: "How to get your whole team actually using Claude, not just paying for it",
    href: "https://sentrysolutions.ai/blog/get-your-team-actually-using-claude",
  },
  {
    title: "Does your business need its own AI model, or is Claude or ChatGPT enough?",
    href: "https://sentrysolutions.ai/blog/do-you-need-your-own-ai-model",
  },
  {
    title: "Knowledge graph, second brain or plain search: what is a company brain made of?",
    href: "https://sentrysolutions.ai/blog/knowledge-graph-vs-second-brain",
  },
];

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-NZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
