import { ArrowRight, Calendar, Code, Users, Trophy, Sparkles, Layers } from "lucide-react";

interface HeroSectionProps {
  onExploreProjects: () => void;
  onViewEvents: () => void;
  onOpenAuth: () => void;
}

export function HeroSection({ onExploreProjects, onViewEvents, onOpenAuth }: HeroSectionProps) {
  return (
    <section id="home" className="relative px-6 pt-16 pb-20 md:px-12 md:pt-24 md:pb-28 text-center overflow-hidden">
      
      {/* Background Ambience & Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-full max-w-4xl bg-sky-500/10 blur-[130px] rounded-full" />
      <div className="pointer-events-none absolute top-1/3 right-10 h-72 w-72 bg-blue-600/10 blur-[100px] rounded-full" />

      <div className="relative mx-auto max-w-5xl">
        
        {/* Aesthetic Subline Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-sky-300">
          <Sparkles className="size-3.5 text-sky-400" />
          <span>Departmental Technical Association · Established NIT AP</span>
        </div>

        {/* Center of the page: Association Name */}
        <h1 className="mt-8 font-sans font-extrabold tracking-tight text-white">
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] text-gradient">
            Computer Science & Engineering Association
          </span>
          <span className="mt-2 block font-medium text-2xl sm:text-4xl md:text-5xl tracking-normal text-gradient-cyan">
            NIT Andhra Pradesh
          </span>
        </h1>

        {/* Supporting description */}
        <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg md:text-xl font-normal leading-relaxed text-slate-300">
          214 student members, 37 projects shipped, and 26 technical events hosted — fostering algorithmic mastery, scalable web systems, artificial intelligence, and open-source innovation.
        </p>

        {/* Hero Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onExploreProjects}
            className="group inline-flex items-center gap-2.5 rounded-2xl bg-sky-500 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 transition-all duration-300 hover:bg-sky-400 hover:scale-105 hover:shadow-xl hover:shadow-sky-500/25"
          >
            <Code className="size-4" />
            <span>Explore Projects</span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={onViewEvents}
            className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-sky-400/40"
          >
            <Calendar className="size-4 text-sky-400" />
            <span>Upcoming Events</span>
          </button>

          <button
            onClick={onOpenAuth}
            className="inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300 transition-all duration-300 hover:text-white hover:border-white/20"
          >
            <Layers className="size-4 text-slate-400" />
            <span>Member Login</span>
          </button>
        </div>

        {/* Live Metrics Grid */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="mx-auto mb-2 flex size-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
              <Users className="size-5" />
            </div>
            <p className="font-sans text-3xl font-extrabold text-white">214+</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Active Members
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="mx-auto mb-2 flex size-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
              <Code className="size-5" />
            </div>
            <p className="font-sans text-3xl font-extrabold text-white">37+</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Projects Shipped
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="mx-auto mb-2 flex size-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Calendar className="size-5" />
            </div>
            <p className="font-sans text-3xl font-extrabold text-white">26+</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Technical Events
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 text-center">
            <div className="mx-auto mb-2 flex size-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
              <Trophy className="size-5" />
            </div>
            <p className="font-sans text-3xl font-extrabold text-white">4</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Special Interest Wings
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
