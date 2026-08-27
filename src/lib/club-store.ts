import { useState, useEffect } from "react";
import type { TeamMember, EventItem, ProjectItem, AchievementItem, SpecialInterestWing, AuthUser } from "../types/csea";
import {
  auth,
  signInWithGoogleRestricted,
  uploadAvatarToCloudStorage,
  isAllowedNitapEmail,
} from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const INITIAL_MEMBERS: TeamMember[] = [
  {
    id: "member-advisor",
    name: "Dr. K. Himabindu",
    role: "Faculty Advisor",
    designation: "Assistant Professor",
    email: "himabinduk@nitandhra.ac.in",
    department: "Department of Computer Science & Engineering",
    bio: "Dr. K. Himabindu is an Assistant Professor at NIT Andhra Pradesh specializing in Artificial Intelligence and Natural Language Processing. She actively guides CSEA initiatives, fostering departmental research, technical excellence, and industry alignment.",
    avatarUrl: "http://nitandhra.ac.in/faculty/assets/uploads/profile_images/16909.jpg",
    skills: ["Natural Language Processing", "Explainable AI", "Few Shot Learning", "Educational Data Mining"],
    githubUrl: "https://github.com",
    linkedinUrl: "https://www.linkedin.com",
    order: 1,
  },
  {
    id: "member-sec-soham",
    name: "SOHAM TRIPATHY",
    role: "Secretary",
    designation: "General Secretary · CSEA",
    email: "soham.csea@nitandhra.ac.in",
    department: "B.Tech CSE · Final Year",
    bio: "Computer Science student driven by turning ambitious ideas into production-ready software. Leading CSEA initiatives, hackathons, and technical mentorship across campus.",
    avatarUrl: "https://pzwpsybuqxbqufwxrnhd.supabase.co/storage/v1/object/public/club-assets/profile/1787084494791-7f3c5346cd2d1160b12cdf33.jpg",
    skills: ["Java", "Python", "C++", "MERN Stack", "Spring Framework", "PostgreSQL", "Deep Learning"],
    githubUrl: "https://github.com/SOHAM-3T",
    linkedinUrl: "https://www.linkedin.com/in/sohamtripathy/",
    twitterUrl: "https://x.com/soham4net",
    order: 2,
  },
  {
    id: "member-js-navadeep",
    name: "Navadeep Maganti",
    role: "Joint Secretary",
    designation: "Joint Secretary · CP & Algorithms",
    email: "navadeep.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Problem solver, algorithm enthusiast, and full-stack builder. Leading weekly algorithmic challenges, contest platforms, and competitive programming cohorts.",
    avatarUrl: "https://pzwpsybuqxbqufwxrnhd.supabase.co/storage/v1/object/public/club-assets/profile/1787144145902-109dc86131178864a51a3a8b.jpg",
    skills: ["C++", "Python", "JavaScript", "React", "Django", "SQL", "Data Structures"],
    githubUrl: "https://github.com/Navadeep-maganti",
    linkedinUrl: "https://www.linkedin.com/in/navadeep-maganti-735250349/",
    order: 3,
  },
  {
    id: "member-js-bhanu",
    name: "Bhanu Phanindra",
    role: "Joint Secretary",
    designation: "Joint Secretary · Dev & Systems",
    email: "bhanu.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Developer & AI/ML enthusiast focused on scalable web systems, backend infrastructure, and software engineering best practices.",
    avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocKbRVQQ19qQrEgSI9f9YK2T-NHNRYyhQKikJOD_2qEHyQ7C1g=s96-c",
    skills: ["Software Development", "Machine Learning", "System Design", "Cloud Infrastructure"],
    githubUrl: "https://github.com/BHANU-PHANINDRA-V",
    linkedinUrl: "https://www.linkedin.com/in/bhanu-phanindra-269651377",
    order: 4,
  },
  {
    id: "member-js-nagashiva",
    name: "Poojari Nagashiva",
    role: "Joint Secretary",
    designation: "Joint Secretary · AI/ML & Vision",
    email: "nagashiva.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Passionate about Computer Vision, Deep Learning, Generative AI, and AI Safety. Leading research reading cohorts and machine learning workshops.",
    avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocJgPS_U5hkCoH_dLsQAYnHT7tgVnO9E26rnkxsTEKd6RQCAXQ=s96-c",
    skills: ["Computer Vision", "Deep Learning", "Python", "Generative AI", "PyTorch"],
    githubUrl: "https://github.com/Shivacodehub",
    linkedinUrl: "https://www.linkedin.com/in/poojari-nagashiva-6aa52b363",
    order: 5,
  },
  {
    id: "member-js-saathvik",
    name: "Saathvik Reddy Dandu",
    role: "Joint Secretary",
    designation: "Joint Secretary · Web & Cloud",
    email: "saathvik.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Curious builder passionate about emerging web technologies, cloud deployments, and collaborative open-source tooling.",
    avatarUrl: "https://pzwpsybuqxbqufwxrnhd.supabase.co/storage/v1/object/public/club-assets/profile/1787233970176-08fd26c1dccb562d0f3fbf10.jpg",
    skills: ["React", "TypeScript", "Node.js", "Docker", "REST APIs"],
    githubUrl: "https://github.com/Saathvikreddy3236",
    linkedinUrl: "https://www.linkedin.com/in/saathvik-reddy-dandu-4080a9378/",
    order: 6,
  },
  {
    id: "member-js-surendra",
    name: "J Surendra Reddy",
    role: "Joint Secretary",
    designation: "Joint Secretary · Events & Operations",
    email: "surendra.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Organizing lead coordinating departmental seminars, technical hackathons, guest lectures, and student engagement activities.",
    avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocLaEXqtIrjw7wkNS3N3xABCfPyJzrXzWGbbYbOJv75qQ7Pfcw=s96-c",
    skills: ["Event Operations", "Public Relations", "Team Leadership", "Web Technologies"],
    linkedinUrl: "https://www.linkedin.com",
    order: 7,
  },
  {
    id: "member-exec-chenna",
    name: "Chenna Sai Charan",
    role: "Executive Member",
    designation: "SIG DEV Lead",
    email: "saicharan.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Backend & distributed systems enthusiast. Building robust campus digital infrastructure and open-source tools.",
    avatarUrl: "https://pzwpsybuqxbqufwxrnhd.supabase.co/storage/v1/object/public/club-assets/profile/1787383730985-0c7477697612a989a23d062b.jpg",
    skills: ["Node.js", "Express", "PostgreSQL", "Docker", "C++"],
    githubUrl: "https://github.com/SaiCharan007-max",
    linkedinUrl: "https://linkedin.com/in/sai-charan-chenna-b48b31368",
    order: 8,
  },
  {
    id: "member-exec-arpit",
    name: "Arpit Kumar Ranjan",
    role: "Executive Member",
    designation: "Executive Coordinator",
    email: "arpit.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Technical coordinator helping drive workshops, problem setting for programming contests, and student outreach.",
    avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocLWxGGzFC08VilJUfOIsYQk_vzKWI7NcrnZDmi6S6b2rPsm6g=s96-c",
    skills: ["Data Structures", "C++", "Web Development", "Python"],
    linkedinUrl: "https://www.linkedin.com/in/arpit-kumar-ranjan-b5957a393",
    order: 9,
  },
  {
    id: "member-exec-jaswanth",
    name: "Jaswanth M",
    role: "Executive Member",
    designation: "Interactive & Systems Builder",
    email: "jaswanth.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Exploring web systems, native tooling, and interactive game/software development.",
    avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocKPA6-6FDRUexTr--kph_L3wINs5s7p-E5pGBj6vic7ywLCSAU=s96-c",
    skills: ["C", "Python", "Data Analysis", "Game Engines"],
    githubUrl: "https://github.com/jaswanth25052008",
    order: 10,
  },
  {
    id: "member-exec-saketh",
    name: "Saketh Indurthi",
    role: "Executive Member",
    designation: "Algorithms & Security",
    email: "saketh.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Focused on algorithmic problem solving, CTF challenges, and backend APIs.",
    avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocIIzG7eT-bfmsaGFpLN8GXBsRGXtUJ1kt0Gbh2pxp22E-qIsw=s96-c",
    skills: ["C++", "Algorithms", "Cybersecurity", "Python"],
    githubUrl: "https://github.com/redkab",
    order: 11,
  },
  {
    id: "member-exec-vidhit",
    name: "Vidhit Oswal",
    role: "Executive Member",
    designation: "Full Stack & DevOps",
    email: "vidhit.csea@nitandhra.ac.in",
    department: "B.Tech CSE",
    bio: "Passionate about full-stack engineering, microservices, and student community building.",
    avatarUrl: "https://lh3.googleusercontent.com/a/ACg8ocIctrBuD8JULAs0U3PGOa3Y4rHc03RwLtjOnzD0aOdq8-qAGA=s96-c",
    skills: ["React", "Go", "Docker", "Cloud"],
    order: 12,
  },
];

const INITIAL_EVENTS: EventItem[] = [
  {
    id: "event-codecraft-2026",
    title: "CodeCraft Winter Hackathon 2026",
    description: "36-hour flagship hackathon building real-world software and generative AI applications for campus digital systems and industry use-cases.",
    date: "Dec 14–15, 2026",
    time: "09:00 AM IST",
    venue: "Main Auditorium & Computing Lab Wing",
    category: "Hackathon",
    status: "upcoming",
    registeredCount: 142,
    maxSeats: 250,
    coverImage: "https://pzwpsybuqxbqufwxrnhd.supabase.co/storage/v1/object/public/club-assets/general/1787084808801-e2b636cc3ebf4e0a987f4a17.jpeg",
    tags: ["Hackathon", "AI/ML", "Web3", "Prize Pool ₹35,000"],
    speakers: ["Industry Mentors", "CSEA Alumni"],
  },
  {
    id: "event-raft-consensus",
    title: "Deep Dive: Distributed Consensus & Raft from Scratch",
    description: "Hands-on engineering workshop exploring state machine replication, leader election, and distributed consensus logs in Go and Rust.",
    date: "Nov 27, 2026",
    time: "06:00 PM IST",
    venue: "CS Seminar Hall · Block IV",
    category: "Workshop",
    status: "upcoming",
    registeredCount: 88,
    maxSeats: 120,
    tags: ["Distributed Systems", "Go", "Backend"],
    speakers: ["SIG Systems Cohort"],
  },
  {
    id: "event-nitap-contest-14",
    title: "NITAP Algorithmic Challenge #14",
    description: "Bi-weekly competitive programming contest formatted after ICPC regional rounds with live dynamic leaderboards and rating updates.",
    date: "Nov 30, 2026",
    time: "08:00 PM IST",
    venue: "Online Judge (Arena)",
    category: "Contest",
    status: "upcoming",
    registeredCount: 196,
    tags: ["ICPC Format", "DSA", "Live Leaderboard"],
  },
  {
    id: "event-ai-vision-bootcamp",
    title: "Computer Vision & Diffusion Models Bootcamp",
    description: "Intensive 3-day deep dive into modern vision transformers, segmentation, and generative diffusion architectures with PyTorch.",
    date: "Oct 12–14, 2026",
    time: "05:30 PM IST",
    venue: "Central Computing Center",
    category: "Workshop",
    status: "past",
    registeredCount: 165,
    tags: ["PyTorch", "Diffusion", "Transformers"],
  },
  {
    id: "event-git-open-source",
    title: "Git & Open Source Kickstart for Beginners",
    description: "Foundational workshop teaching version control, branch workflows, pull requests, and making your first open-source contributions.",
    date: "Sep 20, 2026",
    time: "04:30 PM IST",
    venue: "Virtual via Discord & Meet",
    category: "Tech Talk",
    status: "past",
    registeredCount: 220,
    tags: ["Git", "GitHub", "FirstPR"],
  },
];

const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: "proj-campus-pulse",
    title: "Campus Pulse",
    tagline: "Centralized Student Directory & Operations Portal",
    description: "A comprehensive digital campus portal for NIT Andhra Pradesh featuring real-time event registration, mess feedback telemetry, and student directory.",
    version: "v1.4",
    category: "Campus Infra",
    technologies: ["TypeScript", "React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    contributorsCount: 12,
    githubUrl: "https://github.com",
    liveUrl: "https://campus-pulse.nitandhra.ac.in",
    featured: true,
  },
  {
    id: "proj-algorithmic-arena",
    title: "Algorithmic Arena",
    tagline: "Distributed Online Judge & Code Sandbox",
    description: "High-performance distributed code execution engine supporting C++, Python, and Rust with isolated Docker sandbox containers and sub-second grading latency.",
    version: "v2.0",
    category: "Competitive Platform",
    technologies: ["Go", "Docker", "gRPC", "Redis", "React"],
    contributorsCount: 8,
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "proj-paper-db",
    title: "NITAP PaperDB",
    tagline: "Semantic Search Archive for Academic Resources",
    description: "AI-powered semantic search archive of past semester examination papers, faculty lecture slides, and curated subject syllabi.",
    version: "v1.1",
    category: "Academic Archive",
    technologies: ["Python", "FastAPI", "ChromaDB", "React"],
    contributorsCount: 6,
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "proj-csea-bot",
    title: "CSEA Discord Ops Bot",
    tagline: "Automated community moderation and contest alerts",
    description: "Custom Discord bot integrating Codeforces / LeetCode contest schedules, role verification for NIT AP students, and workshop announcements.",
    version: "v3.2",
    category: "Open Source",
    technologies: ["TypeScript", "Discord.js", "SQLite"],
    contributorsCount: 4,
    githubUrl: "https://github.com",
  },
];

const INITIAL_WINGS: SpecialInterestWing[] = [
  {
    id: "sig-cp",
    name: "Competitive Programming & Algorithms",
    sigCode: "SIG · CP & DSA",
    leadName: "Navadeep Maganti",
    description: "Weekly problem-solving rounds, algorithmic masterclasses, ICPC regional preparation cohorts, and internal rating contests.",
    iconName: "Code",
    activeCount: 58,
    deliverablesCount: 14,
    deliverablesLabel: "Contests Held",
    topics: ["Graph Algorithms", "Dynamic Programming", "Number Theory", "Segment Trees", "ICPC Cohort"],
    colorTheme: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "sig-dev",
    name: "Open Source & Scalable Systems",
    sigCode: "SIG · DEV",
    leadName: "Chenna Sai Charan",
    description: "Building scalable campus digital infrastructure, web & mobile applications, and contributing to global open-source ecosystems.",
    iconName: "Globe",
    activeCount: 72,
    deliverablesCount: 18,
    deliverablesLabel: "Repositories",
    topics: ["Distributed Systems", "Full Stack Web", "Docker & Kubernetes", "API Design", "Open Source"],
    colorTheme: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "sig-ai",
    name: "Artificial Intelligence & Data Science",
    sigCode: "SIG · AI/ML",
    leadName: "Poojari Nagashiva",
    description: "Paper discussion reading groups, deep learning bootcamps, NLP and computer vision projects, and Kaggle hackathon cohorts.",
    iconName: "Brain",
    activeCount: 49,
    deliverablesCount: 8,
    deliverablesLabel: "Research Papers Studied",
    topics: ["Computer Vision", "LLMs & NLP", "Diffusion Models", "AI Safety", "PyTorch"],
    colorTheme: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "sig-sec",
    name: "Systems, Cloud & Cybersecurity",
    sigCode: "SIG · SEC",
    leadName: "Bhanu Phanindra",
    description: "Kernel internals, Linux administration, Docker/Kubernetes containerization, and CTF offensive/defensive security labs.",
    iconName: "Shield",
    activeCount: 35,
    deliverablesCount: 6,
    deliverablesLabel: "CTFs Solved",
    topics: ["Web Exploitation", "Reverse Engineering", "Cloud Architecture", "Linux Internals"],
    colorTheme: "from-amber-500/20 to-orange-500/20",
  },
];

const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: "ICPC Asia-Amritapuri Regional Finalists",
    event: "ICPC 2025–2026",
    year: "2026",
    description: "Two CSEA student teams qualified for the prestigious ICPC Regional Onsite rounds, placing in the top 5% nationally.",
    teamMembers: ["Navadeep M.", "Soham T.", "Arpit R."],
    badge: "Top 5% Nationally",
  },
  {
    id: "ach-2",
    title: "Smart India Hackathon (SIH) Winners",
    event: "SIH Grand Finale",
    year: "2025",
    description: "Winner of the Ministry Problem Statement for automated document verification & telemetry using computer vision.",
    teamMembers: ["CSEA Innovation Cohort"],
    badge: "1st Prize",
  },
  {
    id: "ach-3",
    title: "Google Summer of Code (GSoC) Selections",
    event: "GSoC Open Source",
    year: "2025",
    description: "3 CSEA members contributed to Apache Software Foundation and CNCF repositories under GSoC mentorship.",
    teamMembers: ["Student Developers"],
    badge: "GSoC Scholars",
  },
];

const STORAGE_KEYS = {
  MEMBERS: "csea_members_v1",
  EVENTS: "csea_events_v1",
  AUTH: "csea_auth_user_v1",
};

export function getStoredMembers(): TeamMember[] {
  if (typeof window === "undefined") return INITIAL_MEMBERS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MEMBERS);
    return raw ? JSON.parse(raw) : INITIAL_MEMBERS;
  } catch {
    return INITIAL_MEMBERS;
  }
}

export function saveStoredMembers(members: TeamMember[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
  } catch (e) {
    console.error("Failed to save members to localStorage", e);
  }
}

export function getStoredEvents(): EventItem[] {
  if (typeof window === "undefined") return INITIAL_EVENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return raw ? JSON.parse(raw) : INITIAL_EVENTS;
  } catch {
    return INITIAL_EVENTS;
  }
}

export function saveStoredEvents(events: EventItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  } catch (e) {
    console.error("Failed to save events to localStorage", e);
  }
}

export function getStoredAuth(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveStoredAuth(user: AuthUser | null) {
  if (typeof window === "undefined") return;
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    }
  } catch (e) {
    console.error("Failed to save auth to localStorage", e);
  }
}

// React Hook for CSEA Store
export function useClubStore() {
  const [members, setMembers] = useState<TeamMember[]>(getStoredMembers);
  const [events, setEvents] = useState<EventItem[]>(getStoredEvents);
  const [projects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [wings] = useState<SpecialInterestWing[]>(INITIAL_WINGS);
  const [achievements] = useState<AchievementItem[]>(INITIAL_ACHIEVEMENTS);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(getStoredAuth);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    saveStoredMembers(members);
  }, [members]);

  useEffect(() => {
    saveStoredEvents(events);
  }, [events]);

  useEffect(() => {
    saveStoredAuth(currentUser);
  }, [currentUser]);

  // Sync Firebase Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser && fbUser.email) {
        const cleanEmail = fbUser.email.toLowerCase();
        if (isAllowedNitapEmail(cleanEmail)) {
          const matchedMember = members.find((m) => m.email.toLowerCase() === cleanEmail);
          const user: AuthUser = {
            id: fbUser.uid,
            name: fbUser.displayName || matchedMember?.name || (cleanEmail.split("@")[0] ?? "STUDENT").toUpperCase(),
            email: cleanEmail,
            avatarUrl: fbUser.photoURL || matchedMember?.avatarUrl || "",
            isClubMember: !!matchedMember,
            clubRole: matchedMember ? matchedMember.role : "Student Member",
            memberProfileId: matchedMember ? matchedMember.id : undefined,
            bio: matchedMember ? matchedMember.bio : "NIT Andhra Pradesh Student",
            rsvps: currentUser?.rsvps || [],
          };
          setCurrentUser(user);
        }
      }
    });

    return () => unsubscribe();
  }, [members]);

  // 1. Google OAuth with @nitandhra.ac.in domain restriction
  const loginWithGoogle = async (): Promise<AuthUser> => {
    setAuthError(null);
    try {
      const fbUser = await signInWithGoogleRestricted();
      const cleanEmail = (fbUser.email || "").toLowerCase();
      const matchedMember = members.find((m) => m.email.toLowerCase() === cleanEmail);

      const user: AuthUser = {
        id: fbUser.uid,
        name: fbUser.displayName || matchedMember?.name || (cleanEmail.split("@")[0] ?? "STUDENT").toUpperCase(),
        email: cleanEmail,
        avatarUrl: fbUser.photoURL || matchedMember?.avatarUrl || "",
        isClubMember: !!matchedMember,
        clubRole: matchedMember ? matchedMember.role : "Student Member",
        memberProfileId: matchedMember ? matchedMember.id : undefined,
        bio: matchedMember ? matchedMember.bio : "NIT Andhra Pradesh Student",
        rsvps: [],
      };

      setCurrentUser(user);
      return user;
    } catch (err: any) {
      setAuthError(err.message || "Google Authentication failed");
      throw err;
    }
  };

  // 2. Email Login Fallback
  const loginWithEmail = (email: string, name?: string, rollNumber?: string): AuthUser => {
    setAuthError(null);
    const cleanEmail = email.trim().toLowerCase();
    const matchedMember = members.find((m) => m.email.toLowerCase() === cleanEmail);

    const user: AuthUser = {
      id: `user-${Date.now()}`,
      name: matchedMember ? matchedMember.name : (name || (cleanEmail.split("@")[0] ?? "STUDENT").toUpperCase()),
      email: cleanEmail,
      rollNumber: rollNumber || "421100",
      avatarUrl: matchedMember?.avatarUrl || "",
      isClubMember: !!matchedMember,
      clubRole: matchedMember ? matchedMember.role : "Student Member",
      memberProfileId: matchedMember ? matchedMember.id : undefined,
      bio: matchedMember ? matchedMember.bio : "NIT Andhra Pradesh Student",
      rsvps: [],
    };

    setCurrentUser(user);
    return user;
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("SignOut error:", e);
    }
    setCurrentUser(null);
  };

  // 3. Upload photo to Cloud Storage + Update member
  const uploadAndSetAvatar = async (
    fileOrBlob: Blob | File,
    memberId?: string
  ): Promise<string> => {
    const userId = currentUser?.id || memberId || `user-${Date.now()}`;
    const cloudUrl = await uploadAvatarToCloudStorage(fileOrBlob, userId);

    if (memberId) {
      updateMemberProfile(memberId, { avatarUrl: cloudUrl });
    }
    if (currentUser) {
      updateUserProfile({ avatarUrl: cloudUrl });
    }

    return cloudUrl;
  };

  // Update profile details
  const updateMemberProfile = (memberId: string, updates: Partial<TeamMember>) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id === memberId) {
          const updated = { ...m, ...updates };
          if (currentUser?.memberProfileId === memberId) {
            setCurrentUser((u) => (u ? { ...u, avatarUrl: updated.avatarUrl, name: updated.name, bio: updated.bio } : null));
          }
          return updated;
        }
        return m;
      })
    );
  };

  const updateUserProfile = (updates: Partial<AuthUser>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);

    if (updated.memberProfileId) {
      const memberUpdates: Partial<TeamMember> = {};
      if (updated.avatarUrl !== undefined) memberUpdates.avatarUrl = updated.avatarUrl;
      if (updated.name !== undefined) memberUpdates.name = updated.name;
      if (updated.bio !== undefined) memberUpdates.bio = updated.bio;
      if (updated.githubUrl !== undefined) memberUpdates.githubUrl = updated.githubUrl;
      if (updated.linkedinUrl !== undefined) memberUpdates.linkedinUrl = updated.linkedinUrl;

      updateMemberProfile(updated.memberProfileId, memberUpdates);
    }
  };

  // RSVP Event
  const toggleEventRSVP = (eventId: string) => {
    if (!currentUser) return;
    const hasRSVP = currentUser.rsvps.includes(eventId);
    const updatedRSVPs = hasRSVP
      ? currentUser.rsvps.filter((id) => id !== eventId)
      : [...currentUser.rsvps, eventId];

    setCurrentUser({ ...currentUser, rsvps: updatedRSVPs });

    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id === eventId) {
          return {
            ...ev,
            registeredCount: hasRSVP ? Math.max(0, ev.registeredCount - 1) : ev.registeredCount + 1,
          };
        }
        return ev;
      })
    );
  };

  return {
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
    initialPredefinedMembers: INITIAL_MEMBERS,
  };
}
