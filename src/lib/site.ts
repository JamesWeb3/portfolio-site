/** Who this site is about, in one place. Keep in step with the founder page at
 *  https://sentrysolutions.ai/about/james-oldham: same line, same person. */
export const SITE_URL = "https://www.jamesoldham.dev";
export const FOUNDER_PAGE = "https://sentrysolutions.ai/about/james-oldham";
export const TAGLINE =
  "AI entrepreneur and founder of Sentry AI, based in Auckland, New Zealand";
export const TITLE = "James Oldham | AI Entrepreneur, Founder of Sentry AI";
export const DESCRIPTION =
  "James Oldham is an AI entrepreneur in Auckland, New Zealand. He founded Sentry AI, which moves teams onto Claude and ChatGPT.";

export const PROFILES = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jamesoldham-ai/" },
  { label: "GitHub", href: "https://github.com/JamesWeb3" },
  { label: "Sentry AI", href: FOUNDER_PAGE },
];

export type Project = {
  slug: string;
  title: string;
  /** For the browser tab and search results: says what the project is. */
  seoTitle: string;
  description: string;
  image?: string;
  video?: string;
};

/** The case studies on this site. The home page, page metadata and sitemap all
 *  read this list. No figures here: a number belongs on the page that backs it. */
export const PROJECTS: Project[] = [
  {
    slug: "agentive-ai-saas",
    title: "Agentive",
    seoTitle: "Agentive: No-Code AI Agent Platform",
    description:
      "A no-code platform for building AI agents and putting them on WhatsApp, websites and Telegram.",
    image: "/agentive.png",
  },
  {
    slug: "voice-ai-for-recruitment",
    title: "Voice AI for recruitment",
    seoTitle: "AI Voice Agent for Recruitment",
    description:
      "A voice agent that calls job applicants, checks their CV and works out whether they fit the role.",
    video: "/recruitment_video.mp4",
  },
  {
    slug: "healthcare-voice-ai",
    title: "Healthcare voice AI agent",
    seoTitle: "Healthcare Voice AI Agent",
    description:
      "A voice agent inside a mobile app that answers questions about your own health data, meals and exercise.",
    image: "/bucks_linkedin.jpeg",
  },
  {
    slug: "conversa",
    title: "Conversa",
    seoTitle: "Conversa: AI Front Desk",
    description:
      "An AI front desk for service businesses that handles phone, SMS and email.",
    image: "/conversa_crm.png",
  },
  {
    slug: "hr-training-platform",
    title: "HR and safety training platform",
    seoTitle: "AI HR and Safety Training Platform",
    description:
      "A training platform for a nursing home provider, with AI-written assessments and compliance tracking.",
    video: "/hr-platform.mp4",
  },
  {
    slug: "readyrns",
    title: "ReadyRNs",
    seoTitle: "ReadyRNs: AI Nursing Education",
    description:
      "A nursing education platform with AI study tools and clinical scenario training.",
    video: "/read_rns_video.mp4",
  },
];
