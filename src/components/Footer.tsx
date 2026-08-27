import { Github, Linkedin, Twitter, Mail, MapPin, Sparkles, Disc as Discord } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & Department Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-slate-900 border border-white/10 p-1">
                <img src="/logo.png" alt="CSEA" className="size-full object-contain" />
              </div>
              <div>
                <span className="font-sans text-xl font-bold tracking-wider text-white">
                  CSEA
                </span>
                <p className="font-mono text-[10px] uppercase text-sky-400">
                  NIT Andhra Pradesh
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Computer Science & Engineering Association (CSEA) is the official student departmental body of NIT Andhra Pradesh, fostering innovation, algorithmic excellence, and campus digital engineering.
            </p>

            <div className="flex items-start gap-2 text-xs font-mono text-slate-400">
              <MapPin className="size-4 text-sky-400 shrink-0 mt-0.5" />
              <span>
                Department of CSE · National Institute of Technology Andhra Pradesh<br />
                Tadepalligudem, West Godavari, Andhra Pradesh — 534101
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-slate-300">
              <li>
                <a href="#home" className="hover:text-white hover:underline transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white hover:underline transition-colors">
                  About Association
                </a>
              </li>
              <li>
                <a href="#wings" className="hover:text-white hover:underline transition-colors">
                  Special Interest Wings
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-white hover:underline transition-colors">
                  Leadership Team
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-white hover:underline transition-colors">
                  Upcoming Events
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white hover:underline transition-colors">
                  Shipped Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Connect & Resources */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400 mb-4">
              Connect
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex size-9 items-center justify-center rounded-xl bg-white/5 text-slate-300 hover:bg-sky-500/20 hover:text-white transition-colors"
                aria-label="CSEA GitHub"
              >
                <Github className="size-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex size-9 items-center justify-center rounded-xl bg-white/5 text-slate-300 hover:bg-sky-500/20 hover:text-white transition-colors"
                aria-label="CSEA LinkedIn"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href="mailto:csea@nitandhra.ac.in"
                className="flex size-9 items-center justify-center rounded-xl bg-white/5 text-slate-300 hover:bg-sky-500/20 hover:text-white transition-colors"
                aria-label="CSEA Email"
              >
                <Mail className="size-4" />
              </a>
            </div>

            <p className="font-mono text-[11px] text-slate-400">
              Inquiries: <a href="mailto:csea@nitandhra.ac.in" className="text-sky-300 hover:underline">csea@nitandhra.ac.in</a>
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
          <p>© 2026 CSEA NIT Andhra Pradesh. All rights reserved.</p>
          <p className="flex items-center gap-1.5 text-slate-400">
            <Sparkles className="size-3 text-sky-400" />
            <span>Crafted by Student Developers of CSEA NITAP</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
