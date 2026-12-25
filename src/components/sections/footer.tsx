import { PROFILES } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-baseline justify-between gap-x-10 gap-y-4 px-5 py-8 sm:px-8">
        <p>James Oldham, Auckland, New Zealand</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {PROFILES.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                rel="me"
                className="underline underline-offset-4 hover:decoration-2"
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
