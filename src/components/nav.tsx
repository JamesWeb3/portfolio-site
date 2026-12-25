import Link from "next/link";

const LINKS = [
  { label: "Writing", href: "/writing" },
  { label: "Talks", href: "/talks" },
  { label: "Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6 text-foreground"
    >
      <Link href="/" className="font-bold">
        James Oldham
      </Link>
      <ul className="flex gap-5 sm:gap-8">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="underline-offset-4 hover:underline"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
