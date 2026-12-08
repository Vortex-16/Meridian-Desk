import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialWorkspaceState } from '../data/seedData';
import {
  addChecklistItemToBrief,
  computeInitials,
  computeWorkspaceMetrics,
  createBooking,
  createNewBrief,
  filterAndSortBriefs,
  filterPlaybooks,
  toggleChecklistItemInBriefs,
  toggleSavedItemForProfile,
  updateBookingStatus,
  updatePersonalNoteForProfile,
  validateBookingInput,
  validateNewBriefInput,
  validateProfileInput,
} from './workspaceLogic';

test('computeInitials formats single and multi-word names', () => {
  assert.equal(computeInitials('Claire Bennett'), 'CB');
  assert.equal(computeInitials('Elena Marie Vance'), 'EV');
  assert.equal(computeInitials('Marcus'), 'MA');
  assert.equal(computeInitials('   '), 'MD');
});

test('filterAndSortBriefs filters by search query, category, and status', () => {
  const state = createInitialWorkspaceState();

  const engineering = filterAndSortBriefs(state.briefs, {
    searchQuery: '',
    category: 'Engineering',
    status: 'All',
    sortBy: 'updatedDesc',
  });
  assert.equal(engineering.length, 2);
  assert.ok(engineering.every((b) => b.category === 'Engineering'));

  const apiMatch = filterAndSortBriefs(state.briefs, {
    searchQuery: 'rate-limiting',
    category: 'All',
    status: 'All',
    sortBy: 'updatedDesc',
  });
  assert.equal(apiMatch.length, 1);
  assert.equal(apiMatch[0].code, 'MD-102');

  const sortedByDue = filterAndSortBriefs(state.briefs, {
    searchQuery: '',
    category: 'All',
    status: 'Active',
    sortBy: 'dueAsc',
  });
  assert.ok(sortedByDue.length >= 2);
  assert.ok(sortedByDue[0].dueDate <= sortedByDue[1].dueDate);
});

test('filterPlaybooks narrows by keyword and category', () => {
  const state = createInitialWorkspaceState();
  const designPlaybooks = filterPlaybooks(state.playbooks, '', 'Design');
  assert.equal(designPlaybooks.length, 2);

  const searchPlaybooks = filterPlaybooks(state.playbooks, 'rollback', 'All');
  assert.equal(searchPlaybooks.length, 1);
  assert.equal(searchPlaybooks[0].code, 'PB-02');
});

test('computeWorkspaceMetrics calculates active counts and checklist completion accurately', () => {
  const state = createInitialWorkspaceState();
  const activeProfile = state.profiles[0];
  const metrics = computeWorkspaceMetrics(state.briefs, state.bookings, activeProfile);

  assert.equal(metrics.activeBriefsCount, 5);
  assert.equal(metrics.inReviewCount, 2);
  assert.equal(metrics.savedCount, activeProfile.savedItemIds.length);
  assert.equal(metrics.upcomingBookingsCount, 3);
  assert.ok(metrics.completionRatePercent > 0 && metrics.completionRatePercent <= 100);
});

test('validateBookingInput rejects missing fields and accepts valid consultation requests', () => {
  const invalid = validateBookingInput({
    sessionType: 'Design Critique',
    date: '',
    timeSlot: '',
    fullName: 'A',
    email: 'invalid-email',
    company: '',
    notes: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.date);
  assert.ok(invalid.errors.timeSlot);
  assert.ok(invalid.errors.notes);

  const valid = validateBookingInput({
    sessionType: 'Architecture Review',
    date: '2026-12-21',
    timeSlot: '10:00 AM',
    fullName: 'Jordan Ellis',
    email: 'jordan@acme.io',
    company: 'Acme Corp',
    notes: 'Walk through production ingestion pipeline and caching tier.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateProfileInput detects duplicate emails and invalid fields', () => {
  const state = createInitialWorkspaceState();
  const dup = validateProfileInput(
    {
      name: 'Claire Clone',
      role: 'Designer',
      email: 'claire.bennett@meridiandesk.io',
    },
    state.profiles
  );
  assert.equal(dup.valid, false);
  assert.ok(dup.errors.email);

  const ok = validateProfileInput(
    {
      name: 'Samira Patel',
      role: 'Product Strategist',
      email: 'samira@meridiandesk.io',
    },
    state.profiles
  );
  assert.equal(ok.valid, true);
});

test('validateNewBriefInput enforces title, summary, and dueDate', () => {
  const invalid = validateNewBriefInput({
    title: 'Hi',
    summary: 'Too short',
    category: 'Design',
    priority: 'Normal',
    status: 'Active',
    dueDate: 'not-a-date',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.summary);
  assert.ok(invalid.errors.dueDate);
});

test('profile bookmarks, personal notes, checklist toggles, briefs, and bookings mutate cleanly', () => {
  const state = createInitialWorkspaceState();
  const profileId = state.profiles[0].id;

  // Toggle saved item off then on
  const removed = toggleSavedItemForProfile(state.profiles, profileId, 'brief-101');
  assert.equal(removed[0].savedItemIds.includes('brief-101'), false);
  const reAdded = toggleSavedItemForProfile(removed, profileId, 'brief-101');
  assert.equal(reAdded[0].savedItemIds.includes('brief-101'), true);

  // Personal notes update & delete when blank
  const noted = updatePersonalNoteForProfile(reAdded, profileId, 'brief-102', 'Verify latency logs');
  assert.equal(noted[0].personalNotes['brief-102'], 'Verify latency logs');
  const clearedNote = updatePersonalNoteForProfile(noted, profileId, 'brief-102', '   ');
  assert.equal(clearedNote[0].personalNotes['brief-102'], undefined);

  // Checklist toggle & append
  const toggledBriefs = toggleChecklistItemInBriefs(state.briefs, 'brief-101', 'c-101-3', '2026-12-07');
  const targetBrief = toggledBriefs.find((b) => b.id === 'brief-101');
  assert.equal(targetBrief?.checklist[2].completed, true);

  const appendedBriefs = addChecklistItemToBrief(toggledBriefs, 'brief-101', 'Share rollout recap', '2026-12-07');
  assert.equal(appendedBriefs.find((b) => b.id === 'brief-101')?.checklist.length, 4);

  // Create brief
  const { briefs: withNewBrief, created: newBrief } = createNewBrief(
    appendedBriefs,
    {
      title: 'Client Portal Accessibility Pass',
      summary: 'Run full keyboard navigation and contrast verification across portal screens.',
      category: 'Design',
      priority: 'High',
      status: 'Active',
      dueDate: '2026-12-29',
    },
    'Claire Bennett',
    '2026-12-07'
  );
  assert.equal(withNewBrief.length, state.briefs.length + 1);
  assert.equal(newBrief.owner, 'Claire Bennett');

  // Create & cancel booking
  const { bookings: withNewBooking, created: newBooking } = createBooking(
    state.bookings,
    {
      sessionType: 'Operations Audit',
      date: '2026-12-23',
      timeSlot: '03:30 PM',
      fullName: 'Ava Reynolds',
      email: 'ava@studio.co',
      company: 'Studio Co',
      notes: 'Review Q1 intake pipeline bottlenecks and staffing schedule.',
    },
    '2026-12-07'
  );
  assert.equal(withNewBooking.length, state.bookings.length + 1);
  assert.equal(newBooking.status, 'Confirmed');

  const cancelled = updateBookingStatus(withNewBooking, newBooking.id, 'Cancelled');
  assert.equal(cancelled.find((b) => b.id === newBooking.id)?.status, 'Cancelled');
});
