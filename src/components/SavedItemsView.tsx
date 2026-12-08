import { ArrowRight, Bookmark, BookOpen, FolderKanban, UserCheck } from 'lucide-react';
import type {
  PlaybookResource,
  UserProfile,
  WorkspaceBrief,
  WorkspaceView,
} from '../types/workspace';

interface SavedItemsViewProps {
  activeProfile: UserProfile | null;
  briefs: WorkspaceBrief[];
  playbooks: PlaybookResource[];
  onOpenAccountModal: () => void;
  onSelectBrief: (briefId: string) => void;
  onSelectPlaybook: (playbookId: string) => void;
  onToggleSave: (itemId: string) => void;
  onNavigate: (view: WorkspaceView) => void;
}

export function SavedItemsView({
  activeProfile,
  briefs,
  playbooks,
  onOpenAccountModal,
  onSelectBrief,
  onSelectPlaybook,
  onToggleSave,
  onNavigate,
}: SavedItemsViewProps) {
  if (!activeProfile) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-6 py-16 text-center">
        <UserCheck className="h-9 w-9 text-[#94A3B8]" />
        <h1 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
          Sign in to access your saved queue
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#475569]">
          Saved briefs, bookmarked playbooks, and personal notes are stored per workspace profile in your browser.
        </p>
        <button
          type="button"
          onClick={onOpenAccountModal}
          className="mt-5 rounded-md bg-[#0F172A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#1E293B]"
        >
          Sign In or Create Profile
        </button>
      </div>
    );
  }

  const savedSet = new Set(activeProfile.savedItemIds);
  const savedBriefs = briefs.filter((b) => savedSet.has(b.id));
  const savedPlaybooks = playbooks.filter((p) => savedSet.has(p.id));
  const totalSaved = savedBriefs.length + savedPlaybooks.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] text-balance">
            Saved Items · {activeProfile.name}
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            <span className="font-mono tabular-nums font-medium text-[#0F172A]">{totalSaved}</span>{' '}
            bookmarked briefs and reference playbooks with your personal annotations.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAccountModal}
          className="self-start rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] whitespace-nowrap sm:self-auto"
        >
          Switch Profile
        </button>
      </div>

      {totalSaved === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-6 py-14 text-center">
          <Bookmark className="h-8 w-8 text-[#94A3B8]" />
          <h2 className="mt-3 font-display text-base font-semibold text-[#0F172A]">
            Your saved queue is empty
          </h2>
          <p className="mt-1 max-w-md text-sm text-[#475569]">
            Bookmark any project brief or operational playbook to keep it pinned here alongside your private notes.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('briefs')}
              className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E293B]"
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span>Browse Briefs</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('playbooks')}
              className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Explore Playbooks</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {savedBriefs.length > 0 && (
            <section>
              <h2 className="mb-3 font-display text-base font-semibold text-[#0F172A]">
                Saved Briefs ({savedBriefs.length})
              </h2>
              <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]">
                {savedBriefs.map((brief) => {
                  const note = activeProfile.personalNotes[brief.id];
                  return (
                    <div
                      key={brief.id}
                      className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs text-[#64748B]">
                          <span className="font-mono tabular-nums font-medium text-[#0F172A]">
                            {brief.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{brief.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{brief.status}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">Due {brief.dueDate}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectBrief(brief.id)}
                          className="mt-1 text-left font-display text-base font-semibold text-[#0F172A] hover:text-[#1D4ED8] hover:underline"
                        >
                          {brief.title}
                        </button>
                        <p className="mt-1 text-sm text-[#475569]">{brief.summary}</p>
                        {note && (
                          <p className="mt-2.5 rounded-md border border-[#E2E8F0] bg-[#FAFAFA] px-3 py-2 text-xs text-[#0F172A]">
                            <span className="font-medium text-[#475569]">Personal note: </span>
                            {note}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectBrief(brief.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
                        >
                          <span>Open</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(brief.id)}
                          aria-label={`Remove ${brief.title} from saved`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                        >
                          <Bookmark className="h-4 w-4 fill-current" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {savedPlaybooks.length > 0 && (
            <section>
              <h2 className="mb-3 font-display text-base font-semibold text-[#0F172A]">
                Saved Playbooks ({savedPlaybooks.length})
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {savedPlaybooks.map((playbook) => {
                  const note = activeProfile.personalNotes[playbook.id];
                  return (
                    <article
                      key={playbook.id}
                      className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                          <span>
                            <span className="font-mono tabular-nums font-medium text-[#0F172A]">
                              {playbook.code}
                            </span>{' '}
                            · {playbook.category} ·{' '}
                            <span className="font-mono tabular-nums">
                              {playbook.readMinutes} min
                            </span>{' '}
                            read
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleSave(playbook.id)}
                            aria-label={`Remove ${playbook.title} from saved`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                          >
                            <Bookmark className="h-4 w-4 fill-current" />
                          </button>
                        </div>
                        <h3 className="mt-2 font-display text-base font-semibold text-[#0F172A]">
                          {playbook.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#475569]">{playbook.excerpt}</p>
                        {note && (
                          <p className="mt-3 rounded-md border border-[#E2E8F0] bg-[#FAFAFA] px-3 py-2 text-xs text-[#0F172A]">
                            <span className="font-medium text-[#475569]">Personal note: </span>
                            {note}
                          </p>
                        )}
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
          )}
        </div>
      )}
    </div>
  );
}
