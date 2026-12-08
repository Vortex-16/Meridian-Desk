import { useState, type FormEvent } from 'react';
import { AlertCircle, Plus, X } from 'lucide-react';
import type {
  BriefCategory,
  BriefPriority,
  BriefStatus,
  NewBriefInput,
} from '../types/workspace';
import { validateNewBriefInput } from '../utils/workspaceLogic';

interface NewBriefModalProps {
  open: boolean;
  onClose: () => void;
  onCreateBrief: (input: NewBriefInput) => void;
}

const CATEGORIES: BriefCategory[] = ['Strategy', 'Design', 'Engineering', 'Operations'];
const PRIORITIES: BriefPriority[] = ['High', 'Normal', 'Low'];
const STATUSES: BriefStatus[] = ['Active', 'In Review', 'Scheduled'];

export function NewBriefModal({ open, onClose, onCreateBrief }: NewBriefModalProps) {
  const [form, setForm] = useState<NewBriefInput>({
    title: '',
    summary: '',
    category: 'Strategy',
    priority: 'Normal',
    status: 'Active',
    dueDate: '2026-12-22',
  });
  const [errors, setErrors] = useState<Partial<Record<'title' | 'summary' | 'dueDate', string>>>({});

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateNewBriefInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onCreateBrief(form);
    setForm({
      title: '',
      summary: '',
      category: 'Strategy',
      priority: 'Normal',
      status: 'Active',
      dueDate: '2026-12-22',
    });
    setErrors({});
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-brief-modal-title"
    >
      <div className="fixed inset-0 bg-[#0F172A]/45" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-lg rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
          <h2 id="new-brief-modal-title" className="font-display text-lg font-semibold text-[#0F172A]">
            Create Project Brief
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close new brief dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div>
            <label htmlFor="new-brief-title" className="block text-xs font-medium text-[#0F172A]">
              Brief Title
            </label>
            <input
              id="new-brief-title"
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Q1 Customer Reporting Consolidation"
              aria-invalid={Boolean(errors.title)}
              className={`mt-1.5 w-full rounded-md border px-3 py-2 text-sm text-[#0F172A] focus:outline-none ${
                errors.title
                  ? 'border-[#B91C1C] bg-[#FEF2F2]'
                  : 'border-[#CBD5E1] bg-white focus:border-[#1D4ED8]'
              }`}
            />
            {errors.title && (
              <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.title}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="new-brief-summary" className="block text-xs font-medium text-[#0F172A]">
              Executive Summary
            </label>
            <textarea
              id="new-brief-summary"
              rows={3}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Outline the scope, objective, and primary deliverable..."
              aria-invalid={Boolean(errors.summary)}
              className={`mt-1.5 w-full rounded-md border px-3 py-2 text-sm text-[#0F172A] focus:outline-none ${
                errors.summary
                  ? 'border-[#B91C1C] bg-[#FEF2F2]'
                  : 'border-[#CBD5E1] bg-white focus:border-[#1D4ED8]'
              }`}
            />
            {errors.summary && (
              <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.summary}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="new-brief-category" className="block text-xs font-medium text-[#0F172A]">
                Category
              </label>
              <select
                id="new-brief-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as BriefCategory })}
                className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="new-brief-priority" className="block text-xs font-medium text-[#0F172A]">
                Priority
              </label>
              <select
                id="new-brief-priority"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as BriefPriority })}
                className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="new-brief-status" className="block text-xs font-medium text-[#0F172A]">
                Initial Status
              </label>
              <select
                id="new-brief-status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as BriefStatus })}
                className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="new-brief-due" className="block text-xs font-medium text-[#0F172A]">
                Target Due Date
              </label>
              <input
                id="new-brief-due"
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                aria-invalid={Boolean(errors.dueDate)}
                className={`mt-1.5 w-full rounded-md border px-3 py-2 font-mono text-sm text-[#0F172A] ${
                  errors.dueDate ? 'border-[#B91C1C] bg-[#FEF2F2]' : 'border-[#CBD5E1] bg-white'
                }`}
              />
              {errors.dueDate && (
                <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.dueDate}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E293B]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Brief</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
