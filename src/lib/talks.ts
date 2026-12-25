export type Talk = {
  date: string;
  kind: string;
  event: string;
  place: string;
  title: string;
  summary: string;
  topics: string[];
};

/** Talks James has given, newest first. Only add one once it has happened. */
export const TALKS: Talk[] = [
  {
    date: "2026-09-30",
    kind: "Panel",
    event: "Australia-ASEAN Business Forum 2026",
    place: "Adelaide Convention Centre, Australia",
    title:
      "Harnessing Artificial Intelligence to Drive the Australia-ASEAN Innovation Economy",
    summary:
      "I joined the AI panel as the founder of Sentry AI, alongside speakers from Aspen Medical, Vietnamobile and AirTrunk. Singapore's High Commissioner to Australia, H.E. Anil Kumar Nayar, moderated.",
    topics: [
      "What actually stops people using AI at work",
      "How a business can tell whether AI is saving it time",
      "What AI sovereignty means for a small country like New Zealand",
    ],
  },
];
