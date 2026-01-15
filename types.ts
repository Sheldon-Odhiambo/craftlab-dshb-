
export enum UserRole {
  ORGANIZATION = 'ORGANIZATION',
  STUDENT = 'STUDENT'
}

export enum WorkMode {
  REMOTE = 'Remote',
  ONSITE = 'Onsite',
  HYBRID = 'Hybrid'
}

export enum PostType {
  UPDATE = 'Update',
  TALENT_CALL = 'Talent Call',
  OPPORTUNITY_SPOTLIGHT = 'Opportunity Spotlight',
  EVENT = 'Event',
  IMPACT = 'Impact',
  COLLAB_REQUEST = 'Collab Request',
  RESOURCE = 'Resource',
  SHOWCASE = 'Showcase',
  SKILL_DEMO = 'Skill Demo',
  LEARNING = 'Learning'
}

export enum OpportunityType {
  INTERNSHIP = 'Internship',
  ATTACHMENT = 'Attachment',
  VOLUNTEER = 'Volunteer',
  APPRENTICESHIP = 'Apprenticeship'
}

export interface SkillAlignment {
  matching: string[];
  missingRequired: string[];
  missingPreferred: string[];
  bonus: string[];
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorType: UserRole;
  authorAvatar: string;
  type: PostType;
  title: string;
  content: string;
  tags: string[];
  likes: number;
  comments: Comment[];
  timestamp: Date;
  isPinned?: boolean;
}

export interface Comment {
  id: string;
  authorName: string;
  content: string;
  timestamp: Date;
}

export interface Organization {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  isVerified: boolean;
  mission: string;
  workModes: WorkMode[];
  website: string;
  contact: {
    name: string;
    email: string;
    phone: string;
  };
  tags: string[];
  skillsGrown: string[];
  followers: number;
  following: number;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  headline: string;
  location: string;
  completeness: number;
  summary: string;
  education: string;
  skills: string[];
  interests: string[];
  availability: {
    start: string;
    end: string;
    hoursPerWeek: number;
    mode: WorkMode;
    notes: string;
  };
  followers: number;
  following: number;
}

export interface Opportunity {
  id: string;
  title: string;
  orgId: string;
  orgName: string;
  type: OpportunityType;
  skillsRequired: string[];
  skillsPreferred: string[];
  startDate: string;
  endDate: string;
  hoursPerWeek: number;
  isPublic: boolean;
}

export interface CandidateMatch {
  studentId: string;
  studentName: string;
  studentAvatar: string;
  institution: string;
  topSkills: string[];
  matchScore: number;
  timelineFit: 'Fits' | 'Partial' | 'No Fit';
  alignment: SkillAlignment;
  reasons: string[];
  gaps: string[];
}
