import { Mail, GraduationCap, Award, Compass, Cpu, BookOpen } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-20 md:px-12 md:py-28 border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-sky-300">
            <Compass className="size-3.5 text-sky-400" />
            <span>Mission & Departmental Vision</span>
          </div>
          <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Empowering the Next Generation of <span className="text-gradient-cyan">Engineers</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
            The Computer Science & Engineering Association (CSEA) is the premier student-led technical body of the Department of Computer Science & Engineering at the National Institute of Technology, Andhra Pradesh.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                <Cpu className="size-6" />
              </div>
              <h3 className="font-sans text-xl font-bold text-white">
                Technical Depth & Algorithms
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Mastering core fundamentals from data structures and distributed consensus to modern deep learning and systems architecture through hands-on hackathons and ICPC cohorts.
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-sky-400">
              01 // CORE COMPETENCE
            </div>
          </div>

          <div className="glass-card rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <BookOpen className="size-6" />
              </div>
              <h3 className="font-sans text-xl font-bold text-white">
                Open Source & Real Platforms
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Building scalable digital infrastructure for the institute (Campus Pulse, Online Judge Arena, PaperDB) and contributing actively to global open-source ecosystems.
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-emerald-400">
              02 // CAMPUS INFRASTRUCTURE
            </div>
          </div>

          <div className="glass-card rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-400">
                <Award className="size-6" />
              </div>
              <h3 className="font-sans text-xl font-bold text-white">
                Mentorship & Research
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Collaborative research reading groups, paper publication cohorts, industry tech talks, and continuous peer-to-peer mentoring across all academic years.
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-purple-400">
              03 // CONTINUOUS LEARNING
            </div>
          </div>
        </div>

        {/* Faculty Advisor Spotlight */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-900 p-8 sm:p-10 md:p-12 relative shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -top-20 size-80 bg-sky-500/10 blur-3xl rounded-full" />
          
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative z-10">
            {/* Advisor Image */}
            <div className="relative shrink-0">
              <div className="size-44 sm:size-48 overflow-hidden rounded-3xl border-2 border-sky-400/30 p-1 bg-slate-950 shadow-2xl">
                <img
                  src="http://nitandhra.ac.in/faculty/assets/uploads/profile_images/16909.jpg"
                  alt="Dr. K. Himabindu"
                  className="size-full rounded-2xl object-cover"
                />
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-sky-400/40 bg-slate-900 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 shadow-md">
                Faculty Advisor
              </span>
            </div>

            {/* Advisor Info */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-400 uppercase tracking-widest">
                <GraduationCap className="size-4" />
                <span>Department of Computer Science & Engineering</span>
              </div>
              <h3 className="mt-2 font-sans text-2xl sm:text-3xl font-bold text-white">
                Dr. K. Himabindu
              </h3>
              <p className="font-mono text-xs text-slate-400 mt-1">
                Assistant Professor & CSEA Faculty Mentor · NIT Andhra Pradesh
              </p>

              <blockquote className="mt-4 text-sm sm:text-base text-slate-300 italic leading-relaxed">
                &ldquo;The Computer Science & Engineering Association represents the vibrant spirit of technical curiosity and collaboration at NIT Andhra Pradesh. We take immense pride in mentoring our students to build impactful software, conduct groundbreaking research, and lead the technological future.&rdquo;
              </blockquote>

              {/* Research Tags */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="rounded-xl bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-xs text-sky-300">
                  Natural Language Processing
                </span>
                <span className="rounded-xl bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-xs text-sky-300">
                  Explainable AI
                </span>
                <span className="rounded-xl bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-xs text-sky-300">
                  Few Shot Learning
                </span>
                <span className="rounded-xl bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-xs text-sky-300">
                  Educational Data Mining
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center lg:justify-start">
                <a
                  href="mailto:himabinduk@nitandhra.ac.in"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Mail className="size-3.5 text-sky-400" />
                  <span>himabinduk@nitandhra.ac.in</span>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
