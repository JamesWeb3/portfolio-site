import type { ComponentType } from "react";
import MyWebsiteSaidSent from "./my-website-said-sent";

/** The text of each article, by the slug in src/lib/articles.ts. */
export const ARTICLE_BODIES: Record<string, ComponentType> = {
  "my-website-said-sent": MyWebsiteSaidSent,
};
