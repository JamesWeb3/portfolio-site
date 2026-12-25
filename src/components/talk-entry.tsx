import { formatDate } from "@/lib/articles";
import type { Talk } from "@/lib/talks";

export function TalkEntry({
  talk,
  as: Heading = "h2",
}: {
  talk: Talk;
  as?: "h2" | "h3";
}) {
  return (
    <article className="flex flex-col gap-4 text-lg leading-relaxed">
      <div>
        <Heading className="text-xl font-semibold">{talk.event}</Heading>
        <p className="text-base text-muted-foreground">
          {talk.kind}, <time dateTime={talk.date}>{formatDate(talk.date)}</time>,{" "}
          {talk.place}
        </p>
      </div>
      <p className="font-medium">{talk.title}</p>
      <p>{talk.summary}</p>
      <div>
        <p>What I came to talk about:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {talk.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
