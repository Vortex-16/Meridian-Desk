import { CalendarPlus, Menu, Plus } from 'lucide-react';
import type { WorkspaceView } from '../types/workspace';

interface TopBarProps {
  activeView: WorkspaceView;
  onOpenMobileMenu: () => void;
  onNewBrief: () => void;
  onGoToBookings: () => void;
}

const VIEW_TITLES: Record<WorkspaceView, string> = {
  overview: 'Overview',
  briefs: 'Briefs & Tasks',
  saved: 'Saved Items',
  playbooks: 'Playbooks',
  bookings: 'Bookings & Intake',
};

export function TopBar({
  activeView,
  onOpenMobileMenu,
  onNewBrief,
  onGoToBookings,
}: TopBarProps) {
  const showBookingAction = activeView === 'playbooks' || activeView === 'saved';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#FFFFFF] px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F1F5F9] lg:hidden shrink-0"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden text-[#64748B] whitespace-nowrap sm:inline">Workspace</span>
          <span aria-hidden="true" className="hidden text-[#CBD5E1] sm:inline">
            /
          </span>
          <span className="truncate font-medium text-[#0F172A]">{VIEW_TITLES[activeView]}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {showBookingAction ? (
          <button
            type="button"
            onClick={onGoToBookings}
            className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            <span>Book Session</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onNewBrief}
            className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Brief</span>
          </button>
        )}
      </div>
    </header>
  );
}
