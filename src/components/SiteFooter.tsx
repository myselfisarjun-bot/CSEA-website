const SOCIALS = [
  { label: "IG", href: "https://instagram.com" },
  { label: "X", href: "https://x.com" },
  { label: "LI", href: "https://linkedin.com" },
];

export function SiteFooter() {
  return (
    <footer className="motion-safe:animate-rise pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-6 pb-5 text-invert mix-blend-difference [animation-delay:360ms] md:px-10 md:pb-6">
      <p className="font-mono text-[9px] uppercase tracking-[0.26em] md:text-[10px]">
        © 2026 Nullfield Studio
      </p>
      <p className="hidden font-mono text-[9px] uppercase tracking-[0.26em] md:block md:text-[10px]">
        52.5200° N — 13.4050° E · Berlin
      </p>
      <ul className="pointer-events-auto flex items-center gap-5">
        {SOCIALS.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[9px] uppercase tracking-[0.26em] decoration-1 underline-offset-4 hover:line-through md:text-[10px]"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
