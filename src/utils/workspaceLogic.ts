import type {
  BookingFormInput,
  BookingRequest,
  BookingStatus,
  BriefCategory,
  BriefFilterCriteria,
  BriefPriority,
  NewBriefInput,
  NewProfileInput,
  PlaybookResource,
  UserProfile,
  ValidationResult,
  WorkspaceBrief,
  WorkspaceMetrics,
} from '../types/workspace';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PRIORITY_RANK: Record<BriefPriority, number> = {
  High: 3,
  Normal: 2,
  Low: 1,
};

export function computeInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'MD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function filterAndSortBriefs(
  briefs: WorkspaceBrief[],
  criteria: BriefFilterCriteria
): WorkspaceBrief[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();

  const filtered = briefs.filter((brief) => {
    if (criteria.category !== 'All' && brief.category !== criteria.category) {
      return false;
    }
    if (criteria.status !== 'All' && brief.status !== criteria.status) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = `${brief.code} ${brief.title} ${brief.summary} ${brief.owner} ${brief.category}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (criteria.sortBy) {
      case 'dueAsc':
        return a.dueDate.localeCompare(b.dueDate);
      case 'priorityDesc':
        return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority] || a.dueDate.localeCompare(b.dueDate);
      case 'titleAsc':
        return a.title.localeCompare(b.title);
      case 'updatedDesc':
      default:
        return b.updatedAt.localeCompare(a.updatedAt) || a.code.localeCompare(b.code);
    }
  });
}

export function filterPlaybooks(
  playbooks: PlaybookResource[],
  searchQuery: string,
  category: BriefCategory | 'All'
): PlaybookResource[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return playbooks.filter((playbook) => {
    if (category !== 'All' && playbook.category !== category) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const sectionText = playbook.sections.map((s) => `${s.heading} ${s.body}`).join(' ');
      const haystack = `${playbook.code} ${playbook.title} ${playbook.excerpt} ${playbook.author} ${sectionText}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function computeWorkspaceMetrics(
  briefs: WorkspaceBrief[],
  bookings: BookingRequest[],
  activeProfile: UserProfile | null
): WorkspaceMetrics {
  const activeBriefsCount = briefs.filter((b) => b.status === 'Active' || b.status === 'Scheduled').length;
  const inReviewCount = briefs.filter((b) => b.status === 'In Review').length;
  const savedCount = activeProfile ? activeProfile.savedItemIds.length : 0;
  const upcomingBookingsCount = bookings.filter((b) => b.status !== 'Cancelled').length;

  const allChecklistItems = briefs.flatMap((b) => b.checklist);
  const completedChecklistItems = allChecklistItems.filter((item) => item.completed).length;
  const completionRatePercent =
    allChecklistItems.length === 0
      ? 0
      : Math.round((completedChecklistItems / allChecklistItems.length) * 100);

  return {
    activeBriefsCount,
    inReviewCount,
    savedCount,
    upcomingBookingsCount,
    completionRatePercent,
  };
}

export function validateNewBriefInput(
  input: NewBriefInput
): ValidationResult<'title' | 'summary' | 'dueDate'> {
  const errors: Partial<Record<'title' | 'summary' | 'dueDate', string>> = {};

  if (input.title.trim().length < 3) {
    errors.title = 'Enter a brief title of at least 3 characters.';
  }
  if (input.summary.trim().length < 10) {
    errors.summary = 'Provide a concise summary of at least 10 characters.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate.trim())) {
    errors.dueDate = 'Select a valid target due date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateBookingInput(
  input: BookingFormInput
): ValidationResult<'fullName' | 'email' | 'date' | 'timeSlot' | 'notes'> {
  const errors: Partial<Record<'fullName' | 'email' | 'date' | 'timeSlot' | 'notes', string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Enter a valid work or personal email address.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date.trim())) {
    errors.date = 'Choose a preferred session date.';
  }
  if (input.timeSlot.trim().length === 0) {
    errors.timeSlot = 'Select an available time slot.';
  }
  if (input.notes.trim().length < 10) {
    errors.notes = 'Describe your session goals or project scope (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateProfileInput(
  input: NewProfileInput,
  existingProfiles: UserProfile[]
): ValidationResult<'name' | 'role' | 'email'> {
  const errors: Partial<Record<'name' | 'role' | 'email', string>> = {};
  const trimmedEmail = input.email.trim().toLowerCase();

  if (input.name.trim().length < 2) {
    errors.name = 'Enter a display name of at least 2 characters.';
  }
  if (input.role.trim().length < 2) {
    errors.role = 'Specify a workspace role or title.';
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  } else if (existingProfiles.some((p) => p.email.toLowerCase() === trimmedEmail)) {
    errors.email = 'A profile with this email already exists.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function toggleSavedItemForProfile(
  profiles: UserProfile[],
  activeProfileId: string | null,
  itemId: string
): UserProfile[] {
  if (!activeProfileId) return profiles;

  return profiles.map((profile) => {
    if (profile.id !== activeProfileId) return profile;
    const isAlreadySaved = profile.savedItemIds.includes(itemId);
    const nextSaved = isAlreadySaved
      ? profile.savedItemIds.filter((id) => id !== itemId)
      : [itemId, ...profile.savedItemIds];
    return {
      ...profile,
      savedItemIds: nextSaved,
    };
  });
}

export function updatePersonalNoteForProfile(
  profiles: UserProfile[],
  activeProfileId: string | null,
  itemId: string,
  note: string
): UserProfile[] {
  if (!activeProfileId) return profiles;

  return profiles.map((profile) => {
    if (profile.id !== activeProfileId) return profile;
    const nextNotes = { ...profile.personalNotes };
    if (note.trim().length === 0) {
      delete nextNotes[itemId];
    } else {
      nextNotes[itemId] = note;
    }
    return {
      ...profile,
      personalNotes: nextNotes,
    };
  });
}

export function toggleChecklistItemInBriefs(
  briefs: WorkspaceBrief[],
  briefId: string,
  checklistItemId: string,
  todayIso: string
): WorkspaceBrief[] {
  return briefs.map((brief) => {
    if (brief.id !== briefId) return brief;
    return {
      ...brief,
      updatedAt: todayIso,
      checklist: brief.checklist.map((item) =>
        item.id === checklistItemId ? { ...item, completed: !item.completed } : item
      ),
    };
  });
}

export function addChecklistItemToBrief(
  briefs: WorkspaceBrief[],
  briefId: string,
  label: string,
  todayIso: string
): WorkspaceBrief[] {
  const trimmed = label.trim();
  if (trimmed.length === 0) return briefs;

  return briefs.map((brief) => {
    if (brief.id !== briefId) return brief;
    return {
      ...brief,
      updatedAt: todayIso,
      checklist: [
        ...brief.checklist,
        {
          id: `chk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          label: trimmed,
          completed: false,
        },
      ],
    };
  });
}

export function createNewBrief(
  briefs: WorkspaceBrief[],
  input: NewBriefInput,
  ownerName: string,
  todayIso: string
): { briefs: WorkspaceBrief[]; created: WorkspaceBrief } {
  const nextNumber = 101 + briefs.length;
  const created: WorkspaceBrief = {
    id: `brief-${Date.now()}`,
    code: `MD-${nextNumber}`,
    title: input.title.trim(),
    summary: input.summary.trim(),
    category: input.category,
    status: input.status,
    priority: input.priority,
    owner: ownerName,
    dueDate: input.dueDate,
    updatedAt: todayIso,
    checklist: [
      {
        id: `chk-${Date.now()}-1`,
        label: 'Define initial deliverable milestones',
        completed: false,
      },
    ],
  };

  return {
    briefs: [created, ...briefs],
    created,
  };
}

export function updateBriefDetails(
  briefs: WorkspaceBrief[],
  briefId: string,
  updates: Partial<Pick<WorkspaceBrief, 'title' | 'summary' | 'status' | 'priority' | 'category' | 'dueDate'>>,
  todayIso: string
): WorkspaceBrief[] {
  return briefs.map((brief) => {
    if (brief.id !== briefId) return brief;
    return {
      ...brief,
      ...updates,
      updatedAt: todayIso,
    };
  });
}

export function createBooking(
  bookings: BookingRequest[],
  input: BookingFormInput,
  todayIso: string
): { bookings: BookingRequest[]; created: BookingRequest } {
  const nextNumber = 201 + bookings.length;
  const created: BookingRequest = {
    id: `book-${Date.now()}`,
    code: `BK-${nextNumber}`,
    sessionType: input.sessionType,
    date: input.date,
    timeSlot: input.timeSlot,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    company: input.company.trim() || 'Independent',
    notes: input.notes.trim(),
    status: 'Confirmed',
    createdAt: todayIso,
  };

  return {
    bookings: [created, ...bookings],
    created,
  };
}

export function updateBookingStatus(
  bookings: BookingRequest[],
  bookingId: string,
  status: BookingStatus
): BookingRequest[] {
  return bookings.map((booking) =>
    booking.id === bookingId ? { ...booking, status } : booking
  );
}
