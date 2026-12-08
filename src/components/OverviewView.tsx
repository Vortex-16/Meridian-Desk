import {
  ArrowRight,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  CircleDot,
  Clock,
  XCircle,
} from 'lucide-react';
import type {
  BookingRequest,
  PlaybookResource,
  UserProfile,
  WorkspaceBrief,
  WorkspaceMetrics,
  WorkspaceView,
} from '../types/workspace';

interface OverviewViewProps {
  metrics: WorkspaceMetrics;
  briefs: WorkspaceBrief[];
  bookings: BookingRequest[];
  playbooks: PlaybookResource[];
  activeProfile: UserProfile | null;
  onNavigate: (view: WorkspaceView) => void;
  onSelectBrief: (briefId: string) => void;
  onSelectPlaybook: (playbookId: string) => void;
  onToggleSave: (itemId: string) => void;
}

function StatusLabel({ status }: { status: WorkspaceBrief['status'] }) {
  if (status === 'Active') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8]">
        <CircleDot className="h-3.5 w-3.5" />
        <span>Active</span>
      </span>
    );
  }
  if (status === 'In Review') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B45309]">
        <Clock className="h-3.5 w-3.5" />
        <span>In Review</span>
      </span>
    );
  }
  if (status === 'Scheduled') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
        <CheckCircle2 className="h-3.5 w-3.5" />
        <span>Scheduled</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
      <span>Archived</span>
    </span>
  );
}

export function OverviewView({
  metrics,
  briefs,
  bookings,
  playbooks,
  activeProfile,
  onNavigate,
  onSelectBrief,
  onSelectPlaybook,
  onToggleSave,
}: OverviewViewProps) {
  const priorityBriefs = briefs
    .filter((b) => b.status !== 'Archived')
    .slice(0, 5);
  const upcomingBookings = bookings.filter((b) => b.status !== 'Cancelled').slice(0, 3);
  const featuredPlaybooks = playbooks.slice(0, 3);
  const savedSet = new Set(activeProfile?.savedItemIds ?? []);

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
            {activeProfile ? `Operations Desk, ${activeProfile.name.split(' ')[0]}` : 'Operations Desk'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#475569]">
            Track active project briefs, review scheduled client consultations, and reference studio playbooks from one structured workspace.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('bookings')}
          className="inline-flex items-center gap-2 self-start rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] whitespace-nowrap shrink-0 sm:self-auto"
        >
          <CalendarClock className="h-3.5 w-3.5 text-[#1D4ED8]" />
          <span>Schedule Consultation</span>
        </button>
      </section>

      <section aria-label="Workspace summary metrics">
        <div className="grid grid-cols-2 border border-[#E2E8F0] bg-[#FFFFFF] rounded-lg divide-y divide-[#E2E8F0] sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
          <div className="p-5">
            <p className="text-xs font-medium text-[#64748B]">Active Briefs</p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
              {metrics.activeBriefsCount}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              <span className="font-mono tabular-nums">{metrics.completionRatePercent}%</span> tasks complete
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#64748B]">In Review</p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
              {metrics.inReviewCount}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">Awaiting stakeholder sign-off</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#64748B]">Saved Queue</p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
              {metrics.savedCount}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              {activeProfile ? 'Pinned to your profile' : 'Sign in to save items'}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#64748B]">Upcoming Sessions</p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
              {metrics.upcomingBookingsCount}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">Confirmed &amp; pending calls</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        <div className="flex flex-col rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Priority Briefs Queue
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('briefs')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
            >
              <span>View all briefs</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <ul className="divide-y divide-[#E2E8F0] flex-1">
            {priorityBriefs.map((brief) => {
              const isSaved = savedSet.has(brief.id);
              const doneCount = brief.checklist.filter((c) => c.completed).length;
              return (
                <li key={brief.id} className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#F8FAFC] transition-colors duration-150">
                  <button
                    type="button"
                    onClick={() => onSelectBrief(brief.id)}
                    className="min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-mono tabular-nums font-medium text-[#0F172A]">
                        {brief.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{brief.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{brief.owner}</span>
                    </div>
                    <p className="mt-1 truncate text-sm font-medium text-[#0F172A]">{brief.title}</p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-[#64748B]">
                      <StatusLabel status={brief.status} />
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {doneCount}/{brief.checklist.length} steps
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">Due {brief.dueDate}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(brief.id)}
                    aria-label={isSaved ? `Remove ${brief.title} from saved` : `Save ${brief.title}`}
                    aria-pressed={isSaved}
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                      isSaved
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Upcoming Consultations
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('bookings')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
            >
              <span>Manage bookings</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {upcomingBookings.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <CalendarClock className="h-6 w-6 text-[#94A3B8]" />
              <p className="mt-3 text-sm font-medium text-[#0F172A]">No active consultations</p>
              <p className="mt-1 text-xs text-[#64748B]">
                Schedule a review or discovery call using the booking desk.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('bookings')}
                className="mt-4 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E293B]"
              >
                Book Session
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E8F0] flex-1">
              {upcomingBookings.map((booking) => (
                <li key={booking.id} className="px-5 py-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono tabular-nums text-[#64748B]">
                      {booking.date} · {booking.timeSlot}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        booking.status === 'Confirmed'
                          ? 'text-[#15803D]'
                          : booking.status === 'Pending Review'
                          ? 'text-[#B45309]'
                          : 'text-[#B91C1C]'
                      }`}
                    >
                      {booking.status === 'Confirmed' && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {booking.status === 'Pending Review' && <Clock className="h-3.5 w-3.5" />}
                      {booking.status === 'Cancelled' && <XCircle className="h-3.5 w-3.5" />}
                      <span>{booking.status}</span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#0F172A]">
                    {booking.sessionType}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {booking.fullName} · {booking.company}
                  </p>
                </li>
              ))}
            </ul>
          )}

          <div className="border-t border-[#E2E8F0] bg-[#FAFAFA] px-5 py-3.5">
            <button
              type="button"
              onClick={() => onNavigate('bookings')}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] transition-colors duration-150"
            >
              <span>Open Consultation &amp; Intake Form</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            Reference Playbooks
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('playbooks')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
          >
            <span>Browse all {playbooks.length} playbooks</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {featuredPlaybooks.map((playbook) => {
            const isSaved = savedSet.has(playbook.id);
            return (
              <article
                key={playbook.id}
                className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                    <span>
                      {playbook.category} ·{' '}
                      <span className="font-mono tabular-nums">{playbook.readMinutes} min</span> read
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(playbook.id)}
                      aria-label={isSaved ? `Remove ${playbook.title} from saved` : `Save ${playbook.title}`}
                      aria-pressed={isSaved}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                        isSaved
                          ? 'text-[#1D4ED8] bg-[#EFF6FF]'
                          : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#0F172A]">
                    {playbook.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                    {playbook.excerpt}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#E2E8F0] pt-3 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">{playbook.author}</span>
                  <button
                    type="button"
                    onClick={() => onSelectPlaybook(playbook.id)}
                    className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
