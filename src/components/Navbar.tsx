import React from "react";
import { User, LogIn, UserCheck, Shield, ChevronDown } from "lucide-react";
import type { AuthUser } from "../types/csea";

interface NavbarProps {
  currentUser: AuthUser | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onLogout: () => void;
}

export function Navbar({ currentUser, onOpenAuth, onOpenProfile, onLogout }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 md:px-8">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        
        {/* Upper-left: Logo and just the association name (CSEA), nothing extra */}
        <a href="#home" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-slate-900 border border-white/10 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/logo.png"
              alt="CSEA Logo"
              className="h-full w-full object-contain p-1"
            />
          </div>
          <span className="font-sans text-xl font-bold tracking-wider text-white">
            CSEA
          </span>
        </a>

        {/* Upper-middle: Navigation links – Home, About, Team, Events, Projects */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1">
          <a
            href="#home"
            className="rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
          >
            Home
          </a>
          <a
            href="#about"
            className="rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
          >
            About
          </a>
          <a
            href="#wings"
            className="rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
          >
            Wings
          </a>
          <a
            href="#team"
            className="rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
          >
            Team
          </a>
          <a
            href="#events"
            className="rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
          >
            Events
          </a>
          <a
            href="#projects"
            className="rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
          >
            Projects
          </a>
        </nav>

        {/* Upper-right: Login/Signup CTA + Profile Bubble */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 rounded-full border border-white/15 bg-slate-900/80 py-1.5 pl-2 pr-3.5 transition-all hover:border-sky-400/50 hover:bg-slate-800"
                aria-label="User Profile Menu"
              >
                {currentUser.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="size-7 rounded-full object-cover ring-1 ring-sky-400/60"
                  />
                ) : (
                  <div className="flex size-7 items-center justify-center rounded-full bg-sky-500/20 font-mono text-xs font-bold text-sky-400">
                    {currentUser.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-semibold text-white leading-tight">
                    {currentUser.name}
                  </p>
                  <p className="font-mono text-[9px] text-sky-400 leading-tight">
                    {currentUser.isClubMember ? currentUser.clubRole : "Student"}
                  </p>
                </div>
                <ChevronDown className="size-3.5 text-slate-400" />
              </button>

              {/* Profile Bubble Dropdown Menu */}
              {dropdownOpen && (
                <div className="glass-strong absolute right-0 mt-2 w-64 rounded-2xl border border-white/10 p-2 shadow-2xl z-50">
                  <div className="border-b border-white/10 px-3 py-2.5">
                    <p className="text-sm font-semibold text-white truncate">{currentUser.name}</p>
                    <p className="font-mono text-xs text-slate-400 truncate">{currentUser.email}</p>
                    {currentUser.isClubMember && (
                      <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                        <Shield className="size-3" /> {currentUser.clubRole}
                      </span>
                    )}
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onOpenProfile();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 hover:text-white text-left"
                    >
                      <UserCheck className="size-4 text-sky-400" /> Update Profile & Photo
                    </button>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onLogout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 text-left"
                    >
                      <LogIn className="size-4 rotate-180" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-950 transition-all duration-300 hover:bg-sky-400 hover:shadow-lg hover:shadow-sky-500/25"
            >
              <User className="size-3.5" />
              <span>Login / Signup</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
