import Link from "next/link";
import { ARTICLES, SENTRY_ARTICLES, formatDate } from "@/lib/articles";

/** This site's articles, then the ones on the Sentry AI blog. */
export function ArticleList() {
  return (
    <ul className="divide-y border-y">
      {ARTICLES.map((a) => (
        <li key={a.slug} className="py-4">
          <Link href={`/writing/${a.slug}`} className="text-lg hover:underline">
            {a.title}
          </Link>
          <p className="text-sm text-muted-foreground">
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </p>
        </li>
      ))}
      {SENTRY_ARTICLES.map((a) => (
        <li key={a.href} className="py-4">
          <a href={a.href} className="text-lg hover:underline">
            {a.title}
          </a>
          <p className="text-sm text-muted-foreground">On the Sentry AI blog</p>
        </li>
      ))}
    </ul>
  );
}
