/**
 * Canonical domain schema for OMNQOR.
 * Postgres DDL lives in supabase/migrations.
 * Local development uses a file-backed store with the same shapes.
 */

export type UserRole = "user" | "admin" | "moderator";

export type ProjectStatus =
  | "concept"
  | "in_development"
  | "internal"
  | "public_beta"
  | "launched"
  | "archived";

export type ApplicationStatus =
  | "new"
  | "reviewing"
  | "interview"
  | "accepted"
  | "declined";

export type ContactStatus = "new" | "read" | "archived" | "responded";

export interface User {
  id: string;
  email: string;
  fullName: string | null;
  role: UserRole;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DeveloperProfile {
  id: string;
  userId: string;
  headline: string | null;
  bio: string | null;
  location: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  availability: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string | null;
  createdAt: string;
}

export interface UserSkill {
  id: string;
  userId: string;
  skillId: string;
  proficiency: number | null;
  createdAt: string;
}

export interface Application {
  id: string;
  fullName: string;
  email: string;
  role: string;
  experienceLevel: string;
  skills: string;
  portfolioUrl: string | null;
  linkedinUrl: string | null;
  introduction: string;
  motivation: string;
  status: ApplicationStatus;
  internalNotes: string | null;
  ipHash: string | null;
  userAgent: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ContactSubmission {
  id: string;
  category: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactStatus;
  internalNotes: string | null;
  ipHash: string | null;
  userAgent: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  coverImage: string | null;
  isPublic: boolean;
  isConcept: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  role: string;
  createdAt: string;
}

export interface ProjectApplication {
  id: string;
  projectId: string;
  userId: string;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  readAt: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string | null;
  actorEmail: string | null;
  action: string;
  entityType: string;
  entityId: string | null;
  metadata: Record<string, unknown> | null;
  ipHash: string | null;
  createdAt: string;
}

export interface OmnqorDataStore {
  users: User[];
  developerProfiles: DeveloperProfile[];
  skills: Skill[];
  userSkills: UserSkill[];
  applications: Application[];
  contactSubmissions: ContactSubmission[];
  projects: Project[];
  projectMembers: ProjectMember[];
  projectApplications: ProjectApplication[];
  notifications: Notification[];
  auditLogs: AuditLog[];
}

export function emptyStore(): OmnqorDataStore {
  return {
    users: [],
    developerProfiles: [],
    skills: [],
    userSkills: [],
    applications: [],
    contactSubmissions: [],
    projects: [],
    projectMembers: [],
    projectApplications: [],
    notifications: [],
    auditLogs: [],
  };
}
