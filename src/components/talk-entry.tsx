import { formatDate } from "@/lib/articles";
import type { Talk } from "@/lib/talks";

export function TalkEntry({ talk, as: Heading = "h2" }: { talk: Talk; as?: "h2" | "h3" }) {
  return (
    <article className="grid gap-x-12 gap-y-6 border-t border-foreground py-8 lg:grid-cols-[2fr_3fr]">
      <div className="flex flex-col gap-1">
        <p className="text-lg font-semibold">{talk.event}</p>
        <p className="text-muted-foreground">
          {talk.kind}, <time dateTime={talk.date}>{formatDate(talk.date)}</time>
        </p>
        <p className="text-muted-foreground">{talk.place}</p>
      </div>
      <div className="flex max-w-[65ch] flex-col gap-5">
        <Heading className="text-2xl leading-tight font-semibold md:text-3xl">
          {talk.title}
        </Heading>
        <p className="text-lg leading-relaxed">{talk.summary}</p>
        <div>
          <p className="font-semibold">What I came to talk about</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-lg leading-relaxed">
            {talk.topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
