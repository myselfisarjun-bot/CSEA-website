import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useClubStore } from "../lib/club-store";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { WingsSection } from "../components/WingsSection";
import { TeamSection } from "../components/TeamSection";
import { EventsSection } from "../components/EventsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { Footer } from "../components/Footer";
import { AuthModal } from "../components/AuthModal";
import { ProfileModal } from "../components/ProfileModal";
import { PixelField } from "../components/PixelField";
import type { TeamMember } from "../types/csea";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CSEA — Computer Science & Engineering Association · NIT Andhra Pradesh" },
      {
        name: "description",
        content:
          "Official website of the Computer Science & Engineering Association (CSEA), NIT Andhra Pradesh. Empowering student innovators through hackathons, algorithms, machine learning, and scalable systems.",
      },
      { property: "og:title", content: "CSEA · NIT Andhra Pradesh" },
      {
        property: "og:description",
        content:
          "Computer Science & Engineering Association (CSEA) — National Institute of Technology Andhra Pradesh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const {
    members,
    events,
    projects,
    wings,
    achievements,
    currentUser,
    authError,
    loginWithGoogle,
    loginWithEmail,
    logout,
    uploadAndSetAvatar,
    updateMemberProfile,
    updateUserProfile,
    toggleEventRSVP,
    initialPredefinedMembers,
  } = useClubStore();

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  // Scroll helpers
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToEvents = () => {
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleEditMemberCard = (member: TeamMember) => {
    if (!currentUser) {
      setAuthModalOpen(true);
    } else {
      setProfileModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#04070D] py-2 md:py-4">
      {/* Outer rounded frame with constant distance to viewport edges */}
      <div className="outer-frame min-h-[96vh] relative flex flex-col justify-between">
        
        {/* Subtle dynamic background pixel terrain */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[20%] z-0 opacity-25">
          <PixelField />
        </div>

        {/* Global Grid Overlay Texture */}
        <div className="pointer-events-none absolute inset-0 grid-overlay opacity-60 z-0" />

        {/* Top Navbar */}
        <Navbar
          currentUser={currentUser}
          onOpenAuth={() => setAuthModalOpen(true)}
          onOpenProfile={() => setProfileModalOpen(true)}
          onLogout={logout}
        />

        {/* Main Content Area */}
        <main className="relative z-10 flex-1">
          {/* Hero Section */}
          <HeroSection
            onExploreProjects={scrollToProjects}
            onViewEvents={scrollToEvents}
            onOpenAuth={() => setAuthModalOpen(true)}
          />

          {/* About Section */}
          <AboutSection />

          {/* Special Interest Wings */}
          <WingsSection wings={wings} />

          {/* Team Section with Hierarchical Cards & Real-Time Photo Updates */}
          <TeamSection
            members={members}
            currentUser={currentUser}
            onEditMember={handleEditMemberCard}
            onOpenAuth={() => setAuthModalOpen(true)}
          />

          {/* Events Section */}
          <EventsSection
            events={events}
            currentUser={currentUser}
            onToggleRSVP={toggleEventRSVP}
            onOpenAuth={() => setAuthModalOpen(true)}
          />

          {/* Shipped Projects & Achievements */}
          <ProjectsSection
            projects={projects}
            achievements={achievements}
          />
        </main>

        {/* Footer */}
        <Footer />

      </div>

      {/* Student Authentication Modal with Google OAuth & @nitandhra.ac.in restriction */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLogin={loginWithEmail}
        onGoogleLogin={loginWithGoogle}
        authError={authError}
        predefinedMembers={initialPredefinedMembers}
      />

      {/* Profile & Cloud Storage Photo Upload Modal */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        currentUser={currentUser}
        onUpdateUser={updateUserProfile}
        onUpdateMember={updateMemberProfile}
        onUploadCloudPhoto={uploadAndSetAvatar}
        members={members}
      />
    </div>
  );
}
