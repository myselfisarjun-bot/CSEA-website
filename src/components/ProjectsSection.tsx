import { Code2, Github, ExternalLink, Trophy, Star, Terminal, CheckCircle2 } from "lucide-react";
import type { ProjectItem, AchievementItem } from "../types/csea";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  achievements: AchievementItem[];
}

export function ProjectsSection({ projects, achievements }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative px-6 py-20 md:px-12 md:py-28 border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-sky-300">
            <Terminal className="size-3.5 text-sky-400" />
            <span>Built by CSEA Engineers</span>
          </div>
          <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Projects & <span className="text-gradient-cyan">Achievements</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            From distributed online judges to campus management platforms, explore real-world software designed and shipped by students of NIT Andhra Pradesh.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="glass-card rounded-3xl p-8 flex flex-col justify-between group border border-white/10 hover:border-sky-500/30 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-[10px] font-bold uppercase text-sky-400">
                    {proj.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {proj.version}
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                  {proj.title}
                </h3>
                <p className="font-mono text-xs text-sky-400 font-medium mt-1">
                  {proj.tagline}
                </p>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {proj.description}
                </p>

                {/* Tech Chips */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {proj.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-slate-900 border border-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Card Footer */}
              <div className="mt-8 border-t border-white/10 pt-4 flex items-center justify-between">
                <span className="font-mono text-xs text-slate-400">
                  <b className="text-white font-sans">{proj.contributorsCount}</b> Student Contributors
                </span>

                <div className="flex items-center gap-2">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex size-9 items-center justify-center rounded-xl bg-white/5 text-slate-300 hover:bg-sky-500/20 hover:text-white transition-colors"
                      aria-label={`${proj.title} GitHub`}
                    >
                      <Github className="size-4" />
                    </a>
                  )}
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex size-9 items-center justify-center rounded-xl bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors shadow-md shadow-sky-500/20"
                      aria-label={`${proj.title} Live`}
                    >
                      <ExternalLink className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Department Achievements Banner & Cards */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-amber-300">
              <Trophy className="size-3.5 text-amber-400" />
              <span>Hall of Fame</span>
            </div>
            <h3 className="mt-3 font-sans text-2xl sm:text-3xl font-bold text-white">
              Student Accomplishments & Recognitions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="glass-card rounded-3xl p-6 border border-white/10 hover:border-amber-400/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 font-mono text-[10px] font-bold text-amber-300">
                    {ach.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{ach.year}</span>
                </div>

                <h4 className="font-sans text-lg font-bold text-white mb-1">
                  {ach.title}
                </h4>
                <p className="font-mono text-xs text-sky-400 mb-3">{ach.event}</p>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {ach.description}
                </p>

                <div className="border-t border-white/10 pt-3 text-[11px] font-mono text-slate-400">
                  Team: {ach.teamMembers.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
