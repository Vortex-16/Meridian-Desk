import {
  Bookmark,
  BookOpen,
  CalendarClock,
  ChevronRight,
  FolderKanban,
  LayoutDashboard,
  UserCheck,
  X,
} from 'lucide-react';
import type { BriefCategory, UserProfile, WorkspaceView } from '../types/workspace';
import { ProfileAvatar } from './ProfileAvatar';

interface SidebarProps {
  activeView: WorkspaceView;
  onSelectView: (view: WorkspaceView) => void;
  onQuickCategorySelect: (category: BriefCategory) => void;
  activeProfile: UserProfile | null;
  onOpenAccountModal: () => void;
  counts: {
    briefs: number;
    saved: number;
    playbooks: number;
    bookings: number;
  };
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: WorkspaceView;
  label: string;
  icon: typeof LayoutDashboard;
  countKey?: keyof SidebarProps['counts'];
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'briefs', label: 'Briefs & Tasks', icon: FolderKanban, countKey: 'briefs' },
  { id: 'saved', label: 'Saved Items', icon: Bookmark, countKey: 'saved' },
  { id: 'playbooks', label: 'Playbooks', icon: BookOpen, countKey: 'playbooks' },
  { id: 'bookings', label: 'Bookings & Intake', icon: CalendarClock, countKey: 'bookings' },
];

const QUICK_CATEGORIES: BriefCategory[] = ['Strategy', 'Design', 'Engineering', 'Operations'];

export function Sidebar({
  activeView,
  onSelectView,
  onQuickCategorySelect,
  activeProfile,
  onOpenAccountModal,
  counts,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#FFFFFF] border-r border-[#E2E8F0]">
      <div>
        <div className="flex h-14 items-center justify-between border-b border-[#E2E8F0] px-5">
          <button
            type="button"
            onClick={() => {
              onSelectView('overview');
              onCloseMobile();
            }}
            className="font-display text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Meridian Desk
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Primary workspace navigation" className="px-3 py-4">
          <p className="px-2 pb-2 text-xs font-medium text-[#64748B]">Workspace</p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              const count = item.countKey ? counts[item.countKey] : null;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectView(item.id);
                      onCloseMobile();
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                      isActive
                        ? 'bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0]'
                        : 'text-[#475569] border border-transparent hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-[#1D4ED8]' : 'text-[#64748B]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    {count !== null && (
                      <span className="font-mono text-xs tabular-nums text-[#64748B]">{count}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-7 border-t border-[#E2E8F0] pt-5">
            <p className="px-2 pb-2 text-xs font-medium text-[#64748B]">Categories</p>
            <ul className="space-y-0.5">
              {QUICK_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => {
                      onQuickCategorySelect(category);
                      onCloseMobile();
                    }}
                    className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>{category}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-[#E2E8F0] p-3">
        <button
          type="button"
          onClick={onOpenAccountModal}
          aria-label={activeProfile ? `Switch account, current user ${activeProfile.name}` : 'Sign in to workspace account'}
          className="flex w-full items-center gap-3 rounded-md border border-[#E2E8F0] bg-[#FAFAFA] px-3 py-2.5 text-left transition-colors duration-150 hover:bg-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          {activeProfile ? (
            <>
              <ProfileAvatar
                name={activeProfile.name}
                initials={activeProfile.initials}
                avatarUrl={activeProfile.avatarUrl}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#0F172A]">{activeProfile.name}</p>
                <p className="truncate text-xs text-[#64748B]">{activeProfile.role}</p>
              </div>
            </>
          ) : (
            <>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#475569]">
                <UserCheck className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#0F172A]">Guest Session</p>
                <p className="truncate text-xs text-[#1D4ED8]">Sign in or create profile</p>
              </div>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Workspace navigation">
          <div
            className="fixed inset-0 bg-[#0F172A]/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw]">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
