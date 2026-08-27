import { useState } from "react";
import { Calendar, MapPin, Clock, Users, ArrowUpRight, Check, Sparkles, Filter } from "lucide-react";
import type { EventItem, AuthUser } from "../types/csea";

interface EventsSectionProps {
  events: EventItem[];
  currentUser: AuthUser | null;
  onToggleRSVP: (eventId: string) => void;
  onOpenAuth: () => void;
}

export function EventsSection({ events, currentUser, onToggleRSVP, onOpenAuth }: EventsSectionProps) {
  const [filter, setFilter] = useState<string>("all");

  const filteredEvents = events.filter((ev) => {
    if (filter === "all") return true;
    if (filter === "upcoming") return ev.status === "upcoming" || ev.status === "live";
    if (filter === "past") return ev.status === "past";
    return ev.category.toLowerCase() === filter.toLowerCase();
  });

  return (
    <section id="events" className="relative px-6 py-20 md:px-12 md:py-28 border-t border-white/5 bg-slate-950/30">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-sky-300">
              <Calendar className="size-3.5 text-sky-400" />
              <span>Department Calendar</span>
            </div>
            <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Events & <span className="text-gradient-cyan">Workshops</span>
            </h2>
            <p className="mt-2 text-base text-slate-300 max-w-2xl">
              Flagship hackathons, hands-on engineering masterclasses, ICPC algorithm contests, and distinguished guest seminars.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Sessions" },
              { id: "upcoming", label: "Upcoming" },
              { id: "Hackathon", label: "Hackathons" },
              { id: "Workshop", label: "Workshops" },
              { id: "Contest", label: "Contests" },
              { id: "past", label: "Past" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                  filter === tab.id
                    ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((ev) => {
            const isRSVPed = currentUser?.rsvps.includes(ev.id);
            const isPast = ev.status === "past";

            return (
              <div
                key={ev.id}
                className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group border border-white/10 hover:border-sky-500/30 transition-all duration-300"
              >
                <div>
                  {/* Event Top Banner / Image */}
                  {ev.coverImage ? (
                    <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                      <img
                        src={ev.coverImage}
                        alt={ev.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                      <span className="absolute top-3 left-3 rounded-full bg-sky-500/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950">
                        {ev.category}
                      </span>
                      {ev.status === "live" && (
                        <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-red-500/90 px-3 py-1 font-mono text-[10px] font-bold text-white animate-pulse">
                          <span className="size-1.5 rounded-full bg-white" /> LIVE NOW
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="p-6 pb-0 flex items-center justify-between">
                      <span className="rounded-full bg-sky-500/15 border border-sky-500/20 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-400">
                        {ev.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {ev.status.toUpperCase()}
                      </span>
                    </div>
                  )}

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="font-sans text-xl font-bold text-white group-hover:text-sky-300 transition-colors leading-snug">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed line-clamp-3">
                      {ev.description}
                    </p>

                    {/* Metadata Items */}
                    <div className="mt-5 space-y-2 text-xs font-mono text-slate-300">
                      <div className="flex items-center gap-2">
                        <Calendar className="size-4 text-sky-400 shrink-0" />
                        <span>{ev.date} · {ev.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-sky-400 shrink-0" />
                        <span className="truncate">{ev.venue}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="size-4 text-sky-400 shrink-0" />
                        <span>
                          <b className="text-white font-sans">{ev.registeredCount}</b>
                          {ev.maxSeats ? ` / ${ev.maxSeats}` : ""} Attendees
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    {ev.tags && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {ev.tags.map((t, idx) => (
                          <span
                            key={idx}
                            className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="border-t border-white/10 p-4 px-6">
                  {isPast ? (
                    <button
                      disabled
                      className="w-full rounded-xl bg-white/5 py-2.5 font-mono text-xs font-semibold text-slate-400 cursor-not-allowed"
                    >
                      Session Completed
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        if (!currentUser) {
                          onOpenAuth();
                        } else {
                          onToggleRSVP(ev.id);
                        }
                      }}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                        isRSVPed
                          ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                          : "bg-sky-500 text-slate-950 hover:bg-sky-400 shadow-md shadow-sky-500/20"
                      }`}
                    >
                      {isRSVPed ? (
                        <>
                          <Check className="size-4" />
                          <span>Registered (Attending)</span>
                        </>
                      ) : (
                        <>
                          <span>Register / RSVP</span>
                          <ArrowUpRight className="size-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
