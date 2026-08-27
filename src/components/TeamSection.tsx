import { useState } from "react";
import { Github, Linkedin, Twitter, Mail, Camera, Sparkles, Shield, UserCheck, ChevronDown, ChevronUp } from "lucide-react";
import type { TeamMember, AuthUser } from "../types/csea";

interface TeamSectionProps {
  members: TeamMember[];
  currentUser: AuthUser | null;
  onEditMember: (member: TeamMember) => void;
  onOpenAuth: () => void;
}

export function TeamSection({ members, currentUser, onEditMember, onOpenAuth }: TeamSectionProps) {
  const [showDirectory, setShowDirectory] = useState(false);

  // Group members by role
  const advisor = members.find((m) => m.role === "Faculty Advisor");
  const secretary = members.find((m) => m.role === "Secretary");
  const jointSecretaries = members.filter((m) => m.role === "Joint Secretary");
  const executiveMembers = members.filter((m) => m.role === "Executive Member" || m.role === "SIG Lead");

  const renderMemberCard = (member: TeamMember, priority = false) => {
    const isCurrentUserThisMember = currentUser?.memberProfileId === member.id || currentUser?.email.toLowerCase() === member.email.toLowerCase();

    return (
      <div
        key={member.id}
        className={`glass-card rounded-3xl overflow-hidden flex flex-col justify-between relative group border ${
          isCurrentUserThisMember
            ? "border-sky-400/50 ring-2 ring-sky-400/20 shadow-xl shadow-sky-500/10"
            : "border-white/10 hover:border-sky-500/30"
        } transition-all duration-300`}
      >
        {/* Active Member Glow */}
        {isCurrentUserThisMember && (
          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-full bg-sky-500/90 px-3 py-1 font-mono text-[10px] font-bold text-slate-950 shadow-md">
            <UserCheck className="size-3" />
            <span>YOU</span>
          </div>
        )}

        <div>
          {/* Card Top / Photo Container */}
          <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900/80">
            {member.avatarUrl ? (
              <img
                src={member.avatarUrl}
                alt={member.name}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  // Fallback on error
                  e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=0D1322&color=38BDF8&size=256`;
                }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-900 font-sans text-4xl font-extrabold text-sky-400">
                {member.name.slice(0, 2).toUpperCase()}
              </div>
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

            {/* Quick Photo Update Button for Logged-in Club Member */}
            {isCurrentUserThisMember && (
              <button
                onClick={() => onEditMember(member)}
                className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-xl bg-slate-900/90 border border-sky-400/40 px-3 py-1.5 font-mono text-xs font-semibold text-sky-300 backdrop-blur-md transition-transform hover:scale-105"
              >
                <Camera className="size-3.5 text-sky-400" />
                <span>Update Photo</span>
              </button>
            )}

            {/* Role Badge */}
            <div className="absolute bottom-3 left-4 z-10">
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-slate-900/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 backdrop-blur-md">
                <Shield className="size-3 text-sky-400" />
                {member.role}
              </span>
            </div>
          </div>

          {/* Member Details */}
          <div className="p-6">
            <h3 className="font-sans text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
              {member.name}
            </h3>
            {member.designation && (
              <p className="mt-1 font-mono text-xs text-sky-400 font-medium">
                {member.designation}
              </p>
            )}
            <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-3">
              {member.bio}
            </p>

            {/* Skills / Tech Stack */}
            {member.skills && member.skills.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {member.skills.slice(0, 4).map((skill, idx) => (
                  <span
                    key={idx}
                    className="rounded-md bg-slate-900/90 border border-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
                {member.skills.length > 4 && (
                  <span className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                    +{member.skills.length - 4}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Card Footer Social & Contact */}
        <div className="border-t border-white/10 p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {member.githubUrl && (
              <a
                href={member.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex size-8 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-colors hover:bg-sky-500/20 hover:text-white"
                aria-label={`${member.name}'s GitHub`}
              >
                <Github className="size-4" />
              </a>
            )}
            {member.linkedinUrl && (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex size-8 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-colors hover:bg-sky-500/20 hover:text-white"
                aria-label={`${member.name}'s LinkedIn`}
              >
                <Linkedin className="size-4" />
              </a>
            )}
            {member.twitterUrl && (
              <a
                href={member.twitterUrl}
                target="_blank"
                rel="noreferrer"
                className="flex size-8 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-colors hover:bg-sky-500/20 hover:text-white"
                aria-label={`${member.name}'s Twitter`}
              >
                <Twitter className="size-4" />
              </a>
            )}
            <a
              href={`mailto:${member.email}`}
              className="flex size-8 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-colors hover:bg-sky-500/20 hover:text-white"
              aria-label={`Email ${member.name}`}
            >
              <Mail className="size-4" />
            </a>
          </div>

          <span className="font-mono text-[10px] text-slate-400 truncate max-w-[120px]">
            {member.email}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="team" className="relative px-6 py-20 md:px-12 md:py-28 border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-sky-300">
            <Sparkles className="size-3.5 text-sky-400" />
            <span>Leadership & Core Committee</span>
          </div>
          <h2 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Meet Our <span className="text-gradient-cyan">Team</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Passionate student leaders and coordinators driving technical initiatives, research, and collaborative problem-solving across NIT Andhra Pradesh.
          </p>

          {/* Club Member Login / Self Update Hint */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {!currentUser ? (
              <button
                onClick={onOpenAuth}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 font-mono text-xs text-sky-300 transition-colors hover:bg-sky-500/20"
              >
                <Camera className="size-3.5" />
                <span>Are you a club member? Login to update your profile & photo</span>
              </button>
            ) : currentUser.isClubMember ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-4 py-1.5 font-mono text-xs text-emerald-300">
                <UserCheck className="size-3.5" />
                <span>Logged in as {currentUser.clubRole}. You can update your picture and bio anytime.</span>
              </div>
            ) : null}

            <button
              onClick={() => setShowDirectory(!showDirectory)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>View Predefined Member Directory</span>
              {showDirectory ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
            </button>
          </div>
        </div>

        {/* Predefined Member Emails & Positions Directory Accordion */}
        {showDirectory && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950 p-6 sm:p-8 animate-rise">
            <h3 className="font-sans text-lg font-bold text-white mb-2">
              Predefined Club Members & Positions Directory
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              When any of these student email addresses log in, the system automatically links their account to their predefined role, enabling live profile picture and bio updates on their corresponding team card.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="pb-3 pr-4 font-semibold">Position</th>
                    <th className="pb-3 pr-4 font-semibold">Member Name</th>
                    <th className="pb-3 pr-4 font-semibold">Registered Email</th>
                    <th className="pb-3 font-semibold">Live Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 pr-4 text-sky-400 font-semibold">{m.role}</td>
                      <td className="py-3 pr-4 text-white font-sans font-medium">{m.name}</td>
                      <td className="py-3 pr-4 text-slate-400">{m.email}</td>
                      <td className="py-3">
                        <span className="inline-flex items-center gap-1 text-emerald-400">
                          ● Configured
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 1. General Secretary Spotlight */}
        {secretary && (
          <div className="mt-14 max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
                — General Secretary —
              </span>
            </div>
            {renderMemberCard(secretary, true)}
          </div>
        )}

        {/* 2. Joint Secretaries */}
        {jointSecretaries.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
                — Joint Secretaries —
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {jointSecretaries.map((m) => renderMemberCard(m))}
            </div>
          </div>
        )}

        {/* 3. Executive Members & SIG Leads */}
        {executiveMembers.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
                — Executive Members & SIG Coordinators —
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {executiveMembers.map((m) => renderMemberCard(m))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
