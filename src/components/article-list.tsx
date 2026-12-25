import Link from "next/link";
import { ARTICLES, SENTRY_ARTICLES, formatDate } from "@/lib/articles";

const row =
  "group flex flex-col gap-1 border-b border-border py-5 md:flex-row md:items-baseline md:justify-between md:gap-10";
const title =
  "text-xl leading-snug font-semibold underline-offset-4 group-hover:underline md:text-2xl";

/** This site's articles, then the ones on the Sentry AI blog. */
export function ArticleList() {
  return (
    <ul className="border-t border-foreground">
      {ARTICLES.map((a) => (
        <li key={a.slug}>
          <Link href={`/writing/${a.slug}`} className={row}>
            <span className={title}>{a.title}</span>
            <time dateTime={a.date} className="shrink-0 text-muted-foreground">
              {formatDate(a.date)}
            </time>
          </Link>
        </li>
      ))}
      {SENTRY_ARTICLES.map((a) => (
        <li key={a.href}>
          <a href={a.href} className={row}>
            <span className={title}>{a.title}</span>
            <span className="shrink-0 text-muted-foreground">
              On the Sentry AI blog
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
