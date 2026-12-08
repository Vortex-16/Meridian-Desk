import { Bookmark, X } from 'lucide-react';
import type { PlaybookResource, UserProfile } from '../types/workspace';

interface PlaybookModalProps {
  playbook: PlaybookResource | null;
  activeProfile: UserProfile | null;
  onClose: () => void;
  onToggleSave: (itemId: string) => void;
  onUpdatePersonalNote: (itemId: string, note: string) => void;
  onOpenAccountModal: () => void;
}

export function PlaybookModal({
  playbook,
  activeProfile,
  onClose,
  onToggleSave,
  onUpdatePersonalNote,
  onOpenAccountModal,
}: PlaybookModalProps) {
  if (!playbook) return null;

  const isSaved = activeProfile ? activeProfile.savedItemIds.includes(playbook.id) : false;
  const personalNote = activeProfile ? activeProfile.personalNotes[playbook.id] ?? '' : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="playbook-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#0F172A]/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
              {playbook.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{playbook.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{playbook.readMinutes} min read</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(playbook.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? `Remove ${playbook.title} from saved` : `Save ${playbook.title}`}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                isSaved
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                  : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F1F5F9]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save Guide'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close playbook reader"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <article className="max-w-[68ch] space-y-6">
            <header className="border-b border-[#E2E8F0] pb-5">
              <h2
                id="playbook-modal-title"
                className="font-display text-2xl font-bold leading-tight text-[#0F172A] text-balance"
              >
                {playbook.title}
              </h2>
              <p className="mt-2 text-xs text-[#64748B]">
                Authored by <span className="font-medium text-[#0F172A]">{playbook.author}</span> · Last updated{' '}
                <span className="font-mono tabular-nums">{playbook.updatedAt}</span>
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#334155]">{playbook.excerpt}</p>
            </header>

            <div className="space-y-6">
              {playbook.sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="font-display text-base font-semibold text-[#0F172A]">
                    {section.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">{section.body}</p>
                </section>
              ))}
            </div>

            <div className="border-t border-[#E2E8F0] pt-5">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Personal Study Notes
              </h3>
              {activeProfile ? (
                <textarea
                  aria-label="Personal study notes for playbook"
                  rows={3}
                  value={personalNote}
                  onChange={(e) => onUpdatePersonalNote(playbook.id, e.target.value)}
                  placeholder="Capture key takeaways or team action items..."
                  className="mt-2 w-full rounded-md border border-[#CBD5E1] bg-[#FAFAFA] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              ) : (
                <p className="mt-2 text-xs text-[#475569]">
                  <button
                    type="button"
                    onClick={onOpenAccountModal}
                    className="font-medium text-[#1D4ED8] hover:underline"
                  >
                    Sign in to a profile
                  </button>{' '}
                  to save personal notes on this playbook.
                </p>
              )}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
