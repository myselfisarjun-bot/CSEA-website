import React, { useState } from "react";
import { X, Upload, Camera, Shield, Check, User, Github, Linkedin, Sparkles, Loader2, CloudUpload } from "lucide-react";
import type { AuthUser, TeamMember } from "../types/csea";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onUpdateUser: (updates: Partial<AuthUser>) => void;
  onUpdateMember: (memberId: string, updates: Partial<TeamMember>) => void;
  onUploadCloudPhoto?: (file: File | Blob, memberId?: string) => Promise<string>;
  members: TeamMember[];
}

export function ProfileModal({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser,
  onUpdateMember,
  onUploadCloudPhoto,
  members,
}: ProfileModalProps) {
  if (!isOpen || !currentUser) return null;

  const currentMember = currentUser.memberProfileId
    ? members.find((m) => m.id === currentUser.memberProfileId)
    : null;

  const [avatarPreview, setAvatarPreview] = useState<string>(
    currentMember?.avatarUrl || currentUser.avatarUrl || ""
  );
  const [name, setName] = useState<string>(currentMember?.name || currentUser.name || "");
  const [bio, setBio] = useState<string>(currentMember?.bio || currentUser.bio || "");
  const [githubUrl, setGithubUrl] = useState<string>(
    currentMember?.githubUrl || currentUser.githubUrl || ""
  );
  const [linkedinUrl, setLinkedinUrl] = useState<string>(
    currentMember?.linkedinUrl || currentUser.linkedinUrl || ""
  );
  const [isUploading, setIsUploading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // File upload handler with cloud storage integration
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview immediately
    const reader = new FileReader();
    reader.onload = (event) => {
      setAvatarPreview(event.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload to Firebase Cloud Storage if handler is available
    if (onUploadCloudPhoto) {
      setIsUploading(true);
      try {
        const cloudUrl = await onUploadCloudPhoto(file, currentMember?.id);
        setAvatarPreview(cloudUrl);
      } catch (err) {
        console.warn("Cloud upload fallback to local preview", err);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Update auth profile
    onUpdateUser({
      name,
      avatarUrl: avatarPreview,
      bio,
      githubUrl,
      linkedinUrl,
    });

    // 2. If this user is a club member, update the official team card
    if (currentMember) {
      onUpdateMember(currentMember.id, {
        name,
        avatarUrl: avatarPreview,
        bio,
        githubUrl,
        linkedinUrl,
      });
    }

    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-slate-950 p-6 sm:p-8 shadow-2xl overflow-hidden">
        
        {/* Header Ambient Glow */}
        <div className="pointer-events-none absolute -top-20 -right-20 size-60 bg-sky-500/15 blur-3xl rounded-full" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="size-4" />
        </button>

        {/* Modal Title */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-[10px] font-semibold text-sky-300">
            <Sparkles className="size-3" />
            <span>Profile & Cloud Storage</span>
          </div>
          <h3 className="mt-3 font-sans text-2xl font-bold text-white">
            Update Profile & Photo
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            {currentUser.isClubMember
              ? `You are recognized as ${currentUser.clubRole}. Uploading your photo syncs to Firebase Cloud Storage and updates your official card in real time.`
              : "Upload your student profile photo and customize your member info."}
          </p>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          
          {/* Avatar Upload Area */}
          <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-slate-900 border border-white/10 relative">
            <div className="relative size-20 sm:size-24 shrink-0 rounded-2xl overflow-hidden bg-slate-950 border border-sky-400/40">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt={name}
                  className="size-full object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-slate-950 font-mono text-xl font-bold text-sky-400">
                  {name.slice(0, 2).toUpperCase()}
                </div>
              )}

              {isUploading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-xs">
                  <Loader2 className="size-5 animate-spin text-sky-400" />
                  <span className="mt-1 font-mono text-[8px] text-sky-300">Uploading...</span>
                </div>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <label className="inline-flex items-center gap-2 rounded-xl bg-sky-500/20 border border-sky-500/30 px-4 py-2 font-mono text-xs font-semibold text-sky-300 hover:bg-sky-500/30 cursor-pointer transition-colors">
                <CloudUpload className="size-3.5" />
                <span>Upload to Cloud Storage</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <p className="mt-1.5 font-mono text-[10px] text-slate-400">
                Persistent storage on Firebase Cloud Storage
              </p>
            </div>
          </div>

          {/* Name Field */}
          <div>
            <label className="block font-mono text-xs font-medium text-slate-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 px-3.5 font-mono text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          {/* Bio Field */}
          <div>
            <label className="block font-mono text-xs font-medium text-slate-300 mb-1.5">
              Bio / Research Interests
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Short bio or technical specialties..."
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 px-3.5 font-mono text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-mono text-[11px] text-slate-300 mb-1">
                GitHub URL
              </label>
              <div className="relative">
                <Github className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-400" />
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 pl-9 pr-3 font-mono text-[11px] text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] text-slate-300 mb-1">
                LinkedIn URL
              </label>
              <div className="relative">
                <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-400" />
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/..."
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 pl-9 pr-3 font-mono text-[11px] text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-4 py-2.5 font-mono text-xs font-semibold text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-sky-400 shadow-md shadow-sky-500/20 transition-colors"
            >
              {isSaved ? (
                <>
                  <Check className="size-4" />
                  <span>Saved to Cloud!</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
