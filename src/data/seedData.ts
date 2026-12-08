import type {
  BookingRequest,
  PlaybookResource,
  UserProfile,
  WorkspaceBrief,
  WorkspaceState,
} from '../types/workspace';

export const SEED_PROFILES: UserProfile[] = [
  {
    id: 'profile-claire',
    name: 'Claire Bennett',
    role: 'Operations Lead',
    email: 'claire.bennett@meridiandesk.io',
    initials: 'CB',
    avatarUrl: '/src/assets/images/avatar_priya_nair_1796712433489.jpg',
    savedItemIds: ['brief-101', 'brief-104', 'playbook-01', 'playbook-04'],
    personalNotes: {
      'brief-101': 'Confirm final vendor sign-off before Thursday leadership review.',
      'playbook-01': 'Share Section 2 cadence checklist with onboarding cohort.',
    },
  },
  {
    id: 'profile-marcus',
    name: 'Marcus Chen',
    role: 'Principal Architect',
    email: 'marcus.chen@meridiandesk.io',
    initials: 'MC',
    avatarUrl: '/src/assets/images/avatar_marcus_chen_1796712431253.jpg',
    savedItemIds: ['brief-102', 'brief-106', 'playbook-02'],
    personalNotes: {
      'brief-102': 'Audit read-replica latency thresholds prior to cutover.',
    },
  },
  {
    id: 'profile-elena',
    name: 'Elena Vance',
    role: 'Creative Director',
    email: 'elena.vance@meridiandesk.io',
    initials: 'EV',
    savedItemIds: ['brief-103', 'brief-105', 'playbook-03'],
    personalNotes: {
      'brief-103': 'Align editorial grid margins across desktop and tablet breakpoints.',
    },
  },
];

export const SEED_BRIEFS: WorkspaceBrief[] = [
  {
    id: 'brief-101',
    code: 'MD-101',
    title: 'Q1 Partner Onboarding Workflow Overhaul',
    summary:
      'Standardize intake handoffs between client services and delivery leads, cutting manual kickoff setup from five days to under 24 hours.',
    category: 'Operations',
    status: 'Active',
    priority: 'High',
    owner: 'Claire Bennett',
    dueDate: '2026-12-18',
    updatedAt: '2026-12-07',
    checklist: [
      { id: 'c-101-1', label: 'Audit existing client intake questionnaires', completed: true },
      { id: 'c-101-2', label: 'Publish unified kickoff brief template', completed: true },
      { id: 'c-101-3', label: 'Run pilot with two active retainer accounts', completed: false },
    ],
  },
  {
    id: 'brief-102',
    code: 'MD-102',
    title: 'API Gateway Rate-Limiting & Telemetry Spec',
    summary:
      'Define deterministic token-bucket quotas and structured audit logging across external partner endpoints before public release.',
    category: 'Engineering',
    status: 'In Review',
    priority: 'High',
    owner: 'Marcus Chen',
    dueDate: '2026-12-14',
    updatedAt: '2026-12-07',
    checklist: [
      { id: 'c-102-1', label: 'Document burst limits per tier', completed: true },
      { id: 'c-102-2', label: 'Verify 429 retry-after header behavior', completed: false },
      { id: 'c-102-3', label: 'Complete security sign-off checklist', completed: false },
    ],
  },
  {
    id: 'brief-103',
    code: 'MD-103',
    title: 'Editorial Design System Typography & Grid Audit',
    summary:
      'Consolidate spacing tokens, tabular numeral rules, and accessible contrast thresholds across customer-facing workspace views.',
    category: 'Design',
    status: 'Active',
    priority: 'Normal',
    owner: 'Elena Vance',
    dueDate: '2026-12-22',
    updatedAt: '2026-12-06',
    checklist: [
      { id: 'c-103-1', label: 'Verify WCAG AA contrast on muted slate labels', completed: true },
      { id: 'c-103-2', label: 'Replace legacy pill tags with inline typographic metadata', completed: true },
      { id: 'c-103-3', label: 'Publish responsive drawer spacing specs', completed: false },
    ],
  },
  {
    id: 'brief-104',
    code: 'MD-104',
    title: 'Annual Retainer Capacity & Margin Forecast',
    summary:
      'Model studio utilization across strategy, design, and engineering pods for Q1–Q2 commitments and identify hiring buffers.',
    category: 'Strategy',
    status: 'Scheduled',
    priority: 'High',
    owner: 'Claire Bennett',
    dueDate: '2026-12-20',
    updatedAt: '2026-12-05',
    checklist: [
      { id: 'c-104-1', label: 'Collect pod allocation actuals from Q4', completed: true },
      { id: 'c-104-2', label: 'Validate contractor bench availability', completed: false },
    ],
  },
  {
    id: 'brief-105',
    code: 'MD-105',
    title: 'Interactive Documentation Reader Component',
    summary:
      'Build a distraction-free reading surface for long-form client playbooks with clean section anchors and bookmark persistence.',
    category: 'Design',
    status: 'In Review',
    priority: 'Normal',
    owner: 'Elena Vance',
    dueDate: '2026-12-16',
    updatedAt: '2026-12-05',
    checklist: [
      { id: 'c-105-1', label: 'Finalize 68ch reading measure on desktop', completed: true },
      { id: 'c-105-2', label: 'Test keyboard Escape and focus trap in modal', completed: true },
    ],
  },
  {
    id: 'brief-106',
    code: 'MD-106',
    title: 'Zero-Downtime Schema Migration Runbook',
    summary:
      'Establish expand-and-contract deployment steps for production database updates with automated rollback verification.',
    category: 'Engineering',
    status: 'Active',
    priority: 'Normal',
    owner: 'Marcus Chen',
    dueDate: '2026-12-28',
    updatedAt: '2026-12-04',
    checklist: [
      { id: 'c-106-1', label: 'Draft dual-write verification script', completed: true },
      { id: 'c-106-2', label: 'Schedule staging rehearsal window', completed: false },
    ],
  },
  {
    id: 'brief-107',
    code: 'MD-107',
    title: 'Enterprise Discovery Call Qualification Rubric',
    summary:
      'Define structured discovery prompts and scope-sizing tiers so every consultation booking arrives with clear technical context.',
    category: 'Strategy',
    status: 'Active',
    priority: 'Normal',
    owner: 'Claire Bennett',
    dueDate: '2026-12-24',
    updatedAt: '2026-12-03',
    checklist: [
      { id: 'c-107-1', label: 'Review last 15 discovery transcripts', completed: true },
      { id: 'c-107-2', label: 'Embed required scope prompt in booking form', completed: true },
    ],
  },
  {
    id: 'brief-108',
    code: 'MD-108',
    title: 'Vendor Security & SOC2 Evidence Archive',
    summary:
      'Centralize quarterly access reviews, subprocessor attestations, and incident drill logs for annual compliance audits.',
    category: 'Operations',
    status: 'Archived',
    priority: 'Low',
    owner: 'Claire Bennett',
    dueDate: '2026-11-30',
    updatedAt: '2026-12-01',
    checklist: [
      { id: 'c-108-1', label: 'Archive Q4 access review export', completed: true },
      { id: 'c-108-2', label: 'Confirm subprocessor register accuracy', completed: true },
    ],
  },
];

export const SEED_PLAYBOOKS: PlaybookResource[] = [
  {
    id: 'playbook-01',
    code: 'PB-01',
    title: 'Running Structured Weekly Operations Reviews',
    excerpt:
      'A 30-minute agenda framework for surfacing blockers, verifying delivery commitments, and keeping cross-functional briefs moving without status-meeting fatigue.',
    category: 'Operations',
    author: 'Claire Bennett',
    readMinutes: 5,
    updatedAt: '2026-12-04',
    sections: [
      {
        heading: '01. Asynchronous Pre-Read Before the Call',
        body: 'Every brief owner updates status and checklist completion two hours prior to the weekly review. Live time is reserved strictly for exceptions, resource bottlenecks, and decisions requiring two or more leads.',
      },
      {
        heading: '02. Exception-First Triage Order',
        body: 'Review High-priority briefs marked In Review or approaching due dates within 72 hours first. Items tracking on schedule require zero verbal narration during the meeting.',
      },
      {
        heading: '03. Explicit Next-Owner Handoffs',
        body: 'Close every flagged brief with a single named owner, a concrete next action, and an updated target date recorded directly inside the brief drawer before ending the session.',
      },
    ],
  },
  {
    id: 'playbook-02',
    code: 'PB-02',
    title: 'Architecture Review Checklist for Production Releases',
    excerpt:
      'Pre-flight verification criteria covering API contracts, failure isolation, observability, and rollback safety prior to shipping core platform changes.',
    category: 'Engineering',
    author: 'Marcus Chen',
    readMinutes: 7,
    updatedAt: '2026-12-06',
    sections: [
      {
        heading: '01. Contract Compatibility & Backward Safety',
        body: 'All schema and payload updates must remain backward-compatible with in-flight clients for at least one release cycle. Breaking changes require explicit versioned routes and deprecation notices.',
      },
      {
        heading: '02. Bounded Latency & Graceful Degradation',
        body: 'External dependencies must define hard timeouts, bounded retries with jitter, and deterministic fallback behavior so partial outages never cascade into full workspace unavailability.',
      },
      {
        heading: '03. Verification & Rollback Drill',
        body: 'Document the exact rollback command or feature-flag toggle alongside automated smoke checks so on-call engineers can recover within five minutes.',
      },
    ],
  },
  {
    id: 'playbook-03',
    code: 'PB-03',
    title: 'Editorial Restraint in High-Density Product Interfaces',
    excerpt:
      'Practical rules for typographic hierarchy, hairline spatial separation, and contrast discipline when designing analytical tools and client workspaces.',
    category: 'Design',
    author: 'Elena Vance',
    readMinutes: 6,
    updatedAt: '2026-12-05',
    sections: [
      {
        heading: '01. Replace Ornamental Containers With Alignment',
        body: 'Avoid stacking bordered cards inside shadowed panels. Let consistent horizontal rules, generous outer margins, and aligned tabular figures establish hierarchy naturally.',
      },
      {
        heading: '02. Reserve Accent Color for Decisions',
        body: 'When 90% of the canvas stays calm alabaster and deep slate ink, a single crisp cobalt accent immediately communicates focus, active state, and primary intent without visual fatigue.',
      },
      {
        heading: '03. Unboxed Metadata Over Badge Clutter',
        body: 'Render categories, timestamps, and reading durations as quiet inline text separated by typographic middots so titles remain the unmistakable focal anchor on every card.',
      },
    ],
  },
  {
    id: 'playbook-04',
    code: 'PB-04',
    title: 'Scoping Client Discovery & Advisory Retainers',
    excerpt:
      'How to translate open-ended stakeholder requests into measurable milestones, clear review cadences, and realistic delivery boundaries.',
    category: 'Strategy',
    author: 'Claire Bennett',
    readMinutes: 4,
    updatedAt: '2026-12-02',
    sections: [
      {
        heading: '01. Separate Symptoms From Root Constraints',
        body: 'Begin every discovery session by mapping the stakeholder workflow end-to-end. Identify where decisions stall rather than jumping directly to feature wishlists.',
      },
      {
        heading: '02. Define Verifiable Phase Gates',
        body: 'Anchor each milestone to an inspectable artifact—such as a validated prototype, architecture specification, or pilot rollout—rather than vague progress percentages.',
      },
    ],
  },
  {
    id: 'playbook-05',
    code: 'PB-05',
    title: 'Accessible Form Validation & Error Recovery',
    excerpt:
      'Standards for inline validation messaging, keyboard focus management, and preserving user input across multi-field booking and intake workflows.',
    category: 'Design',
    author: 'Elena Vance',
    readMinutes: 5,
    updatedAt: '2026-11-29',
    sections: [
      {
        heading: '01. Specific, Constructive Error Copy',
        body: 'State exactly what is missing or malformed and how to resolve it directly beneath the affected field. Never rely on color alone to signal invalid input.',
      },
      {
        heading: '02. Preserve State on Submission Failure',
        body: 'Never clear user-entered notes or selections when a validation check triggers. Move focus cleanly to the first invalid control so keyboard users can recover immediately.',
      },
    ],
  },
  {
    id: 'playbook-06',
    code: 'PB-06',
    title: 'Deterministic Client State & Local Persistence Patterns',
    excerpt:
      'Structuring browser storage with schema versioning, pure state reducers, and predictable seed fallbacks for offline-capable productivity tools.',
    category: 'Engineering',
    author: 'Marcus Chen',
    readMinutes: 6,
    updatedAt: '2026-12-01',
    sections: [
      {
        heading: '01. Pure Reducers Outside UI Components',
        body: 'Keep filtering, validation, and state transitions in framework-agnostic TypeScript modules so business rules can be unit tested in milliseconds.',
      },
      {
        heading: '02. Defensive Storage Hydration',
        body: 'Validate parsed localStorage payloads against expected shape and version markers before hydrating application state, falling back cleanly to curated seed defaults if needed.',
      },
    ],
  },
];

export const SEED_BOOKINGS: BookingRequest[] = [
  {
    id: 'book-201',
    code: 'BK-201',
    sessionType: 'Architecture Review',
    date: '2026-12-10',
    timeSlot: '10:00 AM',
    fullName: 'Daniela Ortiz',
    email: 'd.ortiz@northstarlabs.co',
    company: 'Northstar Labs',
    notes: 'Review multi-tenant API rate-limiting thresholds and failover readiness prior to Q1 launch.',
    status: 'Confirmed',
    createdAt: '2026-12-05',
  },
  {
    id: 'book-202',
    code: 'BK-202',
    sessionType: 'Design Critique',
    date: '2026-12-11',
    timeSlot: '02:00 PM',
    fullName: 'Thomas Lindqvist',
    email: 'thomas@kestrelpress.org',
    company: 'Kestrel Press',
    notes: 'Evaluate editorial archive reading layouts and mobile drawer navigation patterns.',
    status: 'Confirmed',
    createdAt: '2026-12-06',
  },
  {
    id: 'book-203',
    code: 'BK-203',
    sessionType: 'Discovery Call',
    date: '2026-12-15',
    timeSlot: '11:30 AM',
    fullName: 'Nadia Al-Mansoor',
    email: 'nadia@veridianops.com',
    company: 'Veridian Operations',
    notes: 'Scope a 6-week operational workflow consolidation engagement for 18 regional leads.',
    status: 'Pending Review',
    createdAt: '2026-12-07',
  },
];

export function createInitialWorkspaceState(): WorkspaceState {
  return {
    profiles: SEED_PROFILES.map((profile) => ({
      ...profile,
      savedItemIds: [...profile.savedItemIds],
      personalNotes: { ...profile.personalNotes },
    })),
    activeProfileId: SEED_PROFILES[0].id,
    briefs: SEED_BRIEFS.map((brief) => ({
      ...brief,
      checklist: brief.checklist.map((item) => ({ ...item })),
    })),
    playbooks: SEED_PLAYBOOKS.map((playbook) => ({
      ...playbook,
      sections: playbook.sections.map((section) => ({ ...section })),
    })),
    bookings: SEED_BOOKINGS.map((booking) => ({ ...booking })),
  };
}
