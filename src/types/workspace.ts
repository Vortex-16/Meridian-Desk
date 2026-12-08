export type WorkspaceView = 'overview' | 'briefs' | 'saved' | 'playbooks' | 'bookings';

export type BriefCategory = 'Strategy' | 'Design' | 'Engineering' | 'Operations';

export type BriefStatus = 'Active' | 'In Review' | 'Scheduled' | 'Archived';

export type BriefPriority = 'High' | 'Normal' | 'Low';

export type BriefSortKey = 'updatedDesc' | 'dueAsc' | 'priorityDesc' | 'titleAsc';

export type SessionType =
  | 'Design Critique'
  | 'Architecture Review'
  | 'Discovery Call'
  | 'Operations Audit';

export type BookingStatus = 'Confirmed' | 'Pending Review' | 'Cancelled';

export interface BriefChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface WorkspaceBrief {
  id: string;
  code: string;
  title: string;
  summary: string;
  category: BriefCategory;
  status: BriefStatus;
  priority: BriefPriority;
  owner: string;
  dueDate: string;
  updatedAt: string;
  checklist: BriefChecklistItem[];
}

export interface PlaybookSection {
  heading: string;
  body: string;
}

export interface PlaybookResource {
  id: string;
  code: string;
  title: string;
  excerpt: string;
  category: BriefCategory;
  author: string;
  readMinutes: number;
  updatedAt: string;
  sections: PlaybookSection[];
}

export interface BookingRequest {
  id: string;
  code: string;
  sessionType: SessionType;
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  company: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  email: string;
  initials: string;
  avatarUrl?: string;
  savedItemIds: string[];
  personalNotes: Record<string, string>;
}

export interface WorkspaceState {
  profiles: UserProfile[];
  activeProfileId: string | null;
  briefs: WorkspaceBrief[];
  playbooks: PlaybookResource[];
  bookings: BookingRequest[];
}

export interface BriefFilterCriteria {
  searchQuery: string;
  category: BriefCategory | 'All';
  status: BriefStatus | 'All';
  sortBy: BriefSortKey;
}

export interface NewBriefInput {
  title: string;
  summary: string;
  category: BriefCategory;
  priority: BriefPriority;
  status: BriefStatus;
  dueDate: string;
}

export interface BookingFormInput {
  sessionType: SessionType;
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  company: string;
  notes: string;
}

export interface NewProfileInput {
  name: string;
  role: string;
  email: string;
}

export interface ValidationResult<T extends string> {
  valid: boolean;
  errors: Partial<Record<T, string>>;
}

export interface WorkspaceMetrics {
  activeBriefsCount: number;
  inReviewCount: number;
  savedCount: number;
  upcomingBookingsCount: number;
  completionRatePercent: number;
}
