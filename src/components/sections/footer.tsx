export default function Footer() {
  return (
    <footer className="py-10 text-center">
      <p className="text-muted-foreground text-sm">James Oldham © {new Date().getFullYear()}</p>
      <p className="text-muted-foreground/60 text-xs mt-1">Auckland, New Zealand</p>
    </footer>
  );
}
