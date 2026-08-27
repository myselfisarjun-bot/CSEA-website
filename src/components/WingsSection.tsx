import { Code2, Globe2, BrainCircuit, ShieldAlert, CheckCircle2, ChevronRight } from "lucide-react";
import type { SpecialInterestWing } from "../types/csea";

interface WingsSectionProps {
  wings: SpecialInterestWing[];
}

export function WingsSection({ wings }: WingsSectionProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case "Code":
        return <Code2 className="size-6 text-sky-400" />;
      case "Globe":
        return <Globe2 className="size-6 text-emerald-400" />;
      case "Brain":
        return <BrainCircuit className="size-6 text-purple-400" />;
      case "Shield":
        return <ShieldAlert className="size-6 text-amber-400" />;
      default:
        return <Code2 className="size-6 text-sky-400" />;
    }
  };

  return (
    <section id="wings" className="relative px-6 py-20 md:px-12 md:py-28 border-t border-white/5 bg-slate-950/40">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-sky-300">
              <span>Technical Divisions</span>
            </div>
            <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Special Interest <span className="text-gradient-cyan">Wings</span>
            </h2>
            <p className="mt-2 text-base text-slate-300 max-w-2xl">
              Student-led technical divisions driving algorithm mastery, software engineering, machine intelligence, and systems security.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400">
            4 ACTIVE DIVISIONS // 214+ MEMBERS
          </div>
        </div>

        {/* Wings Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {wings.map((wing) => (
            <div
              key={wing.id}
              className="glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group"
            >
              <div className={`pointer-events-none absolute -right-16 -top-16 size-48 bg-gradient-to-br ${wing.colorTheme} blur-3xl rounded-full opacity-40 group-hover:opacity-70 transition-opacity`} />
              
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 shadow-inner">
                    {getIcon(wing.iconName)}
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] font-semibold text-slate-300">
                    {wing.sigCode}
                  </span>
                </div>

                <h3 className="mt-6 font-sans text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                  {wing.name}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {wing.description}
                </p>

                {/* Topics / Tech Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {wing.topics.map((t, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-slate-900/80 border border-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Wing Stats Footer */}
              <div className="mt-8 border-t border-white/10 pt-4 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-4 text-slate-400">
                  <span>
                    <b className="text-white font-sans text-sm">{wing.activeCount}</b> Members
                  </span>
                  <span>·</span>
                  <span>
                    <b className="text-white font-sans text-sm">{wing.deliverablesCount}</b> {wing.deliverablesLabel}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sky-400 group-hover:translate-x-1 transition-transform">
                  <span className="text-[11px] uppercase">Led by {wing.leadName.split(" ")[0]}</span>
                  <ChevronRight className="size-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
