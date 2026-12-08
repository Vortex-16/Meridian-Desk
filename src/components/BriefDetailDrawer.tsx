import { useEffect, useState, type FormEvent } from 'react';
import {
  Bookmark,
  Check,
  Pencil,
  Plus,
  Square,
  CheckSquare,
  X,
} from 'lucide-react';
import type {
  BriefCategory,
  BriefPriority,
  BriefStatus,
  UserProfile,
  WorkspaceBrief,
} from '../types/workspace';

interface BriefDetailDrawerProps {
  brief: WorkspaceBrief | null;
  activeProfile: UserProfile | null;
  onClose: () => void;
  onToggleSave: (itemId: string) => void;
  onToggleChecklist: (briefId: string, itemId: string) => void;
  onAddChecklistItem: (briefId: string, label: string) => void;
  onUpdateBrief: (
    briefId: string,
    updates: Partial<
      Pick<WorkspaceBrief, 'title' | 'summary' | 'status' | 'priority' | 'category' | 'dueDate'>
    >
  ) => void;
  onUpdatePersonalNote: (itemId: string, note: string) => void;
  onOpenAccountModal: () => void;
}

const CATEGORIES: BriefCategory[] = ['Strategy', 'Design', 'Engineering', 'Operations'];
const STATUSES: BriefStatus[] = ['Active', 'In Review', 'Scheduled', 'Archived'];
const PRIORITIES: BriefPriority[] = ['High', 'Normal', 'Low'];

export function BriefDetailDrawer({
  brief,
  activeProfile,
  onClose,
  onToggleSave,
  onToggleChecklist,
  onAddChecklistItem,
  onUpdateBrief,
  onUpdatePersonalNote,
  onOpenAccountModal,
}: BriefDetailDrawerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newStepLabel, setNewStepLabel] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editCategory, setEditCategory] = useState<BriefCategory>('Strategy');
  const [editStatus, setEditStatus] = useState<BriefStatus>('Active');
  const [editPriority, setEditPriority] = useState<BriefPriority>('Normal');
  const [editDueDate, setEditDueDate] = useState('');

  useEffect(() => {
    if (brief) {
      setIsEditing(false);
      setNewStepLabel('');
      setEditTitle(brief.title);
      setEditSummary(brief.summary);
      setEditCategory(brief.category);
      setEditStatus(brief.status);
      setEditPriority(brief.priority);
      setEditDueDate(brief.dueDate);
    }
  }, [brief]);

  if (!brief) return null;

  const isSaved = activeProfile ? activeProfile.savedItemIds.includes(brief.id) : false;
  const personalNote = activeProfile ? activeProfile.personalNotes[brief.id] ?? '' : '';
  const completedSteps = brief.checklist.filter((c) => c.completed).length;

  function handleSaveEdits(e: FormEvent) {
    e.preventDefault();
    if (!brief || editTitle.trim().length < 3 || editSummary.trim().length < 10) return;
    onUpdateBrief(brief.id, {
      title: editTitle.trim(),
      summary: editSummary.trim(),
      category: editCategory,
      status: editStatus,
      priority: editPriority,
      dueDate: editDueDate,
    });
    setIsEditing(false);
  }

  function handleAddStep(e: FormEvent) {
    e.preventDefault();
    if (!brief || newStepLabel.trim().length === 0) return;
    onAddChecklistItem(brief.id, newStepLabel);
    setNewStepLabel('');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#0F172A]/40"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
              {brief.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{brief.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Updated {brief.updatedAt}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(brief.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? `Remove ${brief.title} from saved` : `Save ${brief.title}`}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                isSaved
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                  : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F1F5F9]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              aria-label="Edit brief details"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail drawer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {isEditing ? (
            <form onSubmit={handleSaveEdits} className="space-y-4 rounded-lg border border-[#E2E8F0] bg-[#FAFAFA] p-4">
              <div>
                <label htmlFor="edit-brief-title" className="block text-xs font-medium text-[#0F172A]">
                  Brief Title
                </label>
                <input
                  id="edit-brief-title"
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                />
              </div>

              <div>
                <label htmlFor="edit-brief-summary" className="block text-xs font-medium text-[#0F172A]">
                  Summary
                </label>
                <textarea
                  id="edit-brief-summary"
                  rows={3}
                  value={editSummary}
                  onChange={(e) => setEditSummary(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-brief-category" className="block text-xs font-medium text-[#0F172A]">
                    Category
                  </label>
                  <select
                    id="edit-brief-category"
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as BriefCategory)}
                    className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0F172A]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-brief-status" className="block text-xs font-medium text-[#0F172A]">
                    Status
                  </label>
                  <select
                    id="edit-brief-status"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as BriefStatus)}
                    className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0F172A]"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-brief-priority" className="block text-xs font-medium text-[#0F172A]">
                    Priority
                  </label>
                  <select
                    id="edit-brief-priority"
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value as BriefPriority)}
                    className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0F172A]"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-brief-due" className="block text-xs font-medium text-[#0F172A]">
                    Due Date
                  </label>
                  <input
                    id="edit-brief-due"
                    type="date"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 font-mono text-xs text-[#0F172A]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#475569]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E293B]"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          ) : (
            <div>
              <h2
                id="brief-drawer-title"
                className="font-display text-xl font-bold leading-snug text-[#0F172A]"
              >
                {brief.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">{brief.summary}</p>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-[#E2E8F0] py-4 text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-[#64748B]">Owner</dt>
                  <dd className="mt-1 font-medium text-[#0F172A]">{brief.owner}</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Status</dt>
                  <dd className="mt-1 font-medium text-[#0F172A]">{brief.status}</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Priority</dt>
                  <dd className="mt-1 font-medium text-[#0F172A]">{brief.priority}</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Target Due</dt>
                  <dd className="mt-1 font-mono tabular-nums font-medium text-[#0F172A]">
                    {brief.dueDate}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <section aria-labelledby="drawer-checklist-heading">
            <div className="flex items-center justify-between">
              <h3 id="drawer-checklist-heading" className="font-display text-sm font-semibold text-[#0F172A]">
                Deliverable Checklist
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#64748B]">
                {completedSteps}/{brief.checklist.length} complete
              </span>
            </div>

            <ul className="mt-3 divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-[#FAFAFA]">
              {brief.checklist.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onToggleChecklist(brief.id, item.id)}
                    aria-pressed={item.completed}
                    className="flex w-full items-start gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-[#F1F5F9]"
                  >
                    {item.completed ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" />
                    )}
                    <span
                      className={
                        item.completed ? 'text-[#64748B] line-through' : 'text-[#0F172A]'
                      }
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={handleAddStep} className="mt-3 flex gap-2">
              <label htmlFor="new-checklist-step" className="sr-only">
                Add deliverable step
              </label>
              <input
                id="new-checklist-step"
                type="text"
                value={newStepLabel}
                onChange={(e) => setNewStepLabel(e.target.value)}
                placeholder="Add a deliverable step..."
                className="flex-1 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </form>
          </section>

          <section aria-labelledby="drawer-notes-heading" className="border-t border-[#E2E8F0] pt-5">
            <h3 id="drawer-notes-heading" className="font-display text-sm font-semibold text-[#0F172A]">
              Personal Workspace Notes
            </h3>
            {activeProfile ? (
              <div className="mt-2">
                <label htmlFor="brief-personal-note" className="block text-xs text-[#64748B]">
                  Saved privately for {activeProfile.name}
                </label>
                <textarea
                  id="brief-personal-note"
                  rows={3}
                  value={personalNote}
                  onChange={(e) => onUpdatePersonalNote(brief.id, e.target.value)}
                  placeholder="Jot down follow-up questions, stakeholder reminders, or decisions..."
                  className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-[#FAFAFA] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              </div>
            ) : (
              <div className="mt-2 rounded-md border border-[#E2E8F0] bg-[#FAFAFA] p-4 text-xs text-[#475569]">
                <p>Sign in to a workspace profile to attach private notes to this brief.</p>
                <button
                  type="button"
                  onClick={onOpenAccountModal}
                  className="mt-2 font-medium text-[#1D4ED8] hover:underline"
                >
                  Select or create profile
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
