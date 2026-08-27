import { useState } from "react";
import { X, Mail, User, Shield, CheckCircle2, Sparkles, ArrowRight, AlertCircle, Loader2 } from "lucide-react";
import type { TeamMember, AuthUser } from "../types/csea";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, name?: string, rollNumber?: string) => AuthUser;
  onGoogleLogin: () => Promise<AuthUser>;
  authError: string | null;
  predefinedMembers: TeamMember[];
}

export function AuthModal({
  isOpen,
  onClose,
  onLogin,
  onGoogleLogin,
  authError,
  predefinedMembers,
}: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [activeTab, setActiveTab] = useState<"google" | "email" | "presets">("google");
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setIsLoadingGoogle(true);
    setLocalError(null);
    try {
      await onGoogleLogin();
      onClose();
    } catch (err: any) {
      setLocalError(err.message || "Failed to sign in with Google.");
    } finally {
      setIsLoadingGoogle(false);
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    onLogin(email, name, rollNumber);
    onClose();
  };

  const handleSelectPreset = (presetEmail: string, presetName: string) => {
    onLogin(presetEmail, presetName);
    onClose();
  };

  const matchedMember = predefinedMembers.find(
    (m) => m.email.toLowerCase() === email.trim().toLowerCase()
  );

  const displayError = localError || authError;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-slate-950 p-6 sm:p-8 shadow-2xl overflow-hidden">
        
        {/* Glow Header */}
        <div className="pointer-events-none absolute -top-20 -right-20 size-60 bg-sky-500/15 blur-3xl rounded-full" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="size-4" />
        </button>

        {/* Title */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-[10px] font-semibold text-sky-300">
            <Sparkles className="size-3" />
            <span>NIT AP Student & Member Portal</span>
          </div>
          <h3 className="mt-3 font-sans text-2xl font-bold text-white">
            Sign In to CSEA
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Authentication is restricted to official <b className="text-sky-300">@nitandhra.ac.in</b> / <b className="text-sky-300">@student.nitandhra.ac.in</b> accounts.
          </p>
        </div>

        {/* Error Alert if non-domain email or failure */}
        {displayError && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-red-500/15 border border-red-500/30 p-3.5 text-xs text-red-300 animate-rise">
            <AlertCircle className="size-4 text-red-400 shrink-0 mt-0.5" />
            <span>{displayError}</span>
          </div>
        )}

        {/* Mode Tabs */}
        <div className="mt-6 flex rounded-2xl bg-slate-900 p-1 border border-white/5 font-mono text-xs">
          <button
            onClick={() => setActiveTab("google")}
            className={`flex-1 rounded-xl py-2 font-semibold transition-all ${
              activeTab === "google"
                ? "bg-sky-500 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Google OAuth
          </button>
          <button
            onClick={() => setActiveTab("email")}
            className={`flex-1 rounded-xl py-2 font-semibold transition-all ${
              activeTab === "email"
                ? "bg-sky-500 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Student Email
          </button>
          <button
            onClick={() => setActiveTab("presets")}
            className={`flex-1 rounded-xl py-2 font-semibold transition-all ${
              activeTab === "presets"
                ? "bg-sky-500 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ⚡ Test Roles
          </button>
        </div>

        {/* TAB 1: Google OAuth */}
        {activeTab === "google" && (
          <div className="mt-6 space-y-4 text-center">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-white shadow-lg">
                <svg className="size-6" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.27 21.36 7.34 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.16 0 9.94 0 12s.46 3.84 1.26 5.42l4.02-3.15Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.27 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"
                  />
                </svg>
              </div>

              <h4 className="font-sans text-base font-bold text-white">
                Institutional Google Sign-In
              </h4>
              <p className="mt-1 text-xs text-slate-400 max-w-xs mx-auto">
                Click below to authenticate securely using your official NIT Andhra Pradesh Google Workspace account.
              </p>

              <button
                onClick={handleGoogleSignIn}
                disabled={isLoadingGoogle}
                className="mt-5 w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3 font-mono text-xs font-bold text-slate-900 transition-all hover:bg-slate-100 hover:shadow-lg disabled:opacity-50"
              >
                {isLoadingGoogle ? (
                  <>
                    <Loader2 className="size-4 animate-spin text-slate-900" />
                    <span>Verifying @nitandhra.ac.in domain...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in with Google (@nitandhra.ac.in)</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </div>

            <p className="font-mono text-[10px] text-slate-500">
              🔒 Domain restriction enforced: non-NITAP domains are automatically rejected.
            </p>
          </div>
        )}

        {/* TAB 2: Email Sign In */}
        {activeTab === "email" && (
          <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block font-mono text-xs font-medium text-slate-300 mb-1.5">
                Student Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="e.g. 421100@student.nitandhra.ac.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              {matchedMember && (
                <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-sky-500/15 border border-sky-500/30 p-2.5 font-mono text-xs text-sky-300 animate-rise">
                  <Shield className="size-4 text-sky-400 shrink-0" />
                  <span>Recognized Core Club Member: <b>{matchedMember.role}</b></span>
                </div>
              )}
            </div>

            <div>
              <label className="block font-mono text-xs font-medium text-slate-300 mb-1.5">
                Full Name (Optional)
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs font-medium text-slate-300 mb-1.5">
                Roll Number (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. 421124"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-4 font-mono text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 py-3 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-sky-400 transition-colors shadow-lg shadow-sky-500/20"
            >
              <span>Continue to CSEA</span>
              <ArrowRight className="size-4" />
            </button>
          </form>
        )}

        {/* TAB 3: 1-Click Role Presets */}
        {activeTab === "presets" && (
          <div className="mt-6 space-y-2.5 max-h-72 overflow-y-auto pr-1">
            <p className="font-mono text-[11px] text-slate-400 mb-2">
              Select any role to test instant profile picture updates and permissions:
            </p>

            {predefinedMembers.map((m) => (
              <button
                key={m.id}
                onClick={() => handleSelectPreset(m.email, m.name)}
                className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/80 p-3 text-left hover:border-sky-400/50 hover:bg-slate-850 transition-all"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={m.avatarUrl}
                    alt={m.name}
                    className="size-8 rounded-full object-cover ring-1 ring-sky-400/40"
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(m.name)}`;
                    }}
                  />
                  <div>
                    <p className="text-xs font-bold text-white">{m.name}</p>
                    <p className="font-mono text-[10px] text-sky-400">{m.role}</p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-slate-400">{m.email}</span>
              </button>
            ))}

            <button
              onClick={() => handleSelectPreset("student@nitandhra.ac.in", "Aditya Sharma")}
              className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/80 p-3 text-left hover:border-sky-400/50 hover:bg-slate-850 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-full bg-slate-800 flex items-center justify-center font-mono text-xs text-slate-300 font-bold">
                  AS
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Aditya Sharma</p>
                  <p className="font-mono text-[10px] text-slate-400">Regular Student Member</p>
                </div>
              </div>
              <span className="font-mono text-[10px] text-slate-400">student@nitandhra.ac.in</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
