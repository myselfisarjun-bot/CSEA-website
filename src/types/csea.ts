export type MemberRole =
  | "Faculty Advisor"
  | "Secretary"
  | "Joint Secretary"
  | "Executive Member"
  | "SIG Lead"
  | "Student Member";

export interface TeamMember {
  id: string;
  name: string;
  role: MemberRole;
  designation?: string | undefined;
  email: string;
  department?: string | undefined;
  bio: string;
  avatarUrl: string;
  skills: string[];
  wing?: string | undefined;
  githubUrl?: string | undefined;
  linkedinUrl?: string | undefined;
  twitterUrl?: string | undefined;
  order: number;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  category: "Hackathon" | "Workshop" | "Contest" | "Seminar" | "Tech Talk";
  status: "upcoming" | "live" | "past";
  coverImage?: string | undefined;
  registeredCount: number;
  maxSeats?: number | undefined;
  registrationLink?: string | undefined;
  speakers?: string[] | undefined;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  version: string;
  category: "Campus Infra" | "Competitive Platform" | "Academic Archive" | "AI & ML" | "Open Source";
  technologies: string[];
  contributorsCount: number;
  githubUrl?: string | undefined;
  liveUrl?: string | undefined;
  featured?: boolean | undefined;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  year: string;
  description: string;
  teamMembers: string[];
  badge: string;
}

export interface SpecialInterestWing {
  id: string;
  name: string;
  sigCode: string;
  leadName: string;
  description: string;
  iconName: string;
  activeCount: number;
  deliverablesCount: number;
  deliverablesLabel: string;
  topics: string[];
  colorTheme: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  rollNumber?: string | undefined;
  avatarUrl?: string | undefined;
  isClubMember: boolean;
  clubRole?: MemberRole | undefined;
  memberProfileId?: string | undefined;
  bio?: string | undefined;
  githubUrl?: string | undefined;
  linkedinUrl?: string | undefined;
  rsvps: string[];
}
