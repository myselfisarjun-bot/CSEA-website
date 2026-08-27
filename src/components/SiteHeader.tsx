import { Link } from "@tanstack/react-router";

const NAV_ITEMS = [
  { index: "01", label: "Work", href: "#", className: "" },
  { index: "02", label: "Studio", href: "#", className: "hidden sm:inline" },
  { index: "03", label: "Journal", href: "#", className: "hidden md:inline" },
  {
    index: "04",
    label: "Contact",
    href: "mailto:hello@nullfield.studio",
    className: "",
  },
];

export function SiteHeader() {
  return (
    <header className="motion-safe:animate-rise absolute inset-x-0 top-0 z-20 flex items-start justify-between px-6 pt-6 md:px-10 md:pt-8">
      <Link
        to="/"
        className="group flex items-center gap-2.5"
        aria-label="Nullfield — home"
      >
        <span className="block size-2.5 bg-foreground transition-transform duration-500 group-hover:rotate-45" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em]">
          Nullfield<sup className="text-[8px]">®</sup>
        </span>
      </Link>

      <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6 md:gap-9">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={
              item.href === "#"
                ? (e) => e.preventDefault()
                : undefined
            }
            className={`group font-mono text-[10px] uppercase tracking-[0.22em] text-foreground md:text-[11px] ${item.className}`}
          >
            <span className="mr-1.5 hidden text-[8px] text-muted-foreground sm:inline">
              {item.index}
            </span>
            <span className="decoration-1 underline-offset-4 group-hover:line-through">
              {item.label}
            </span>
          </a>
        ))}
      </nav>
    </header>
  );
}
