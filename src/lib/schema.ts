import { FOUNDER_PAGE, SITE_URL } from "@/lib/site";

/** The one James Oldham every page on this site refers to. */
export const PERSON_REF = {
  "@type": "Person",
  "@id": `${FOUNDER_PAGE}#person`,
  name: "James Oldham",
  url: FOUNDER_PAGE,
};

/** Home, then each step down to the current page. */
export function breadcrumbs(...steps: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "James Oldham", path: "" }, ...steps].map(
      (step, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: step.name,
        item: `${SITE_URL}${step.path}`,
      }),
    ),
  };
}
