import {
  Bookmark,
  CheckCircle2,
  CircleDot,
  Clock,
  FolderSearch,
  RotateCcw,
  Search,
} from 'lucide-react';
import type {
  BriefCategory,
  BriefFilterCriteria,
  BriefSortKey,
  BriefStatus,
  UserProfile,
  WorkspaceBrief,
} from '../types/workspace';

interface BriefsViewProps {
  briefs: WorkspaceBrief[];
  totalCount: number;
  criteria: BriefFilterCriteria;
  onChangeCriteria: (next: BriefFilterCriteria) => void;
  onResetFilters: () => void;
  onSelectBrief: (briefId: string) => void;
  activeProfile: UserProfile | null;
  onToggleSave: (itemId: string) => void;
}

const CATEGORIES: Array<BriefCategory | 'All'> = [
  'All',
  'Strategy',
  'Design',
  'Engineering',
  'Operations',
];

const STATUSES: Array<BriefStatus | 'All'> = [
  'All',
  'Active',
  'In Review',
  'Scheduled',
  'Archived',
];

function renderStatusCell(status: BriefStatus) {
  switch (status) {
    case 'Active':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] whitespace-nowrap">
          <CircleDot className="h-3.5 w-3.5" />
          <span>Active</span>
        </span>
      );
    case 'In Review':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B45309] whitespace-nowrap">
          <Clock className="h-3.5 w-3.5" />
          <span>In Review</span>
        </span>
      );
    case 'Scheduled':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D] whitespace-nowrap">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Scheduled</span>
        </span>
      );
    case 'Archived':
      return <span className="text-xs font-medium text-[#64748B] whitespace-nowrap">Archived</span>;
  }
}

export function BriefsView({
  briefs,
  totalCount,
  criteria,
  onChangeCriteria,
  onResetFilters,
  onSelectBrief,
  activeProfile,
  onToggleSave,
}: BriefsViewProps) {
  const savedSet = new Set(activeProfile?.savedItemIds ?? []);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E2E8F0] pb-5">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] text-balance">
          Briefs &amp; Tasks Directory
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Showing <span className="font-mono tabular-nums font-medium text-[#0F172A]">{briefs.length}</span> of{' '}
          <span className="font-mono tabular-nums">{totalCount}</span> workspace initiatives. Select any row to inspect deliverables or add notes.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <label htmlFor="brief-search-input" className="sr-only">
              Search briefs
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              id="brief-search-input"
              type="search"
              value={criteria.searchQuery}
              onChange={(e) =>
                onChangeCriteria({ ...criteria, searchQuery: e.target.value })
              }
              placeholder="Search by title, code, summary, or owner..."
              className="w-full rounded-md border border-[#CBD5E1] bg-[#FAFAFA] py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="brief-status-filter" className="text-xs font-medium text-[#475569]">
                Status
              </label>
              <select
                id="brief-status-filter"
                value={criteria.status}
                onChange={(e) =>
                  onChangeCriteria({
                    ...criteria,
                    status: e.target.value as BriefStatus | 'All',
                  })
                }
                className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status === 'All' ? 'All Statuses' : status}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="brief-sort-select" className="text-xs font-medium text-[#475569]">
                Sort
              </label>
              <select
                id="brief-sort-select"
                value={criteria.sortBy}
                onChange={(e) =>
                  onChangeCriteria({
                    ...criteria,
                    sortBy: e.target.value as BriefSortKey,
                  })
                }
                className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="updatedDesc">Recently Updated</option>
                <option value="dueAsc">Due Date (Earliest)</option>
                <option value="priorityDesc">Priority (High to Low)</option>
                <option value="titleAsc">Title (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter briefs by category"
          className="flex flex-wrap items-center gap-1 rounded-md bg-[#F1F5F9] p-1 self-start"
        >
          {CATEGORIES.map((category) => {
            const active = criteria.category === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeCriteria({ ...criteria, category })}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FFFFFF] text-[#0F172A] border border-[#E2E8F0]'
                    : 'text-[#475569] border border-transparent hover:text-[#0F172A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {briefs.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-6 py-14 text-center">
          <FolderSearch className="h-8 w-8 text-[#94A3B8]" />
          <h2 className="mt-3 font-display text-base font-semibold text-[#0F172A]">
            No briefs match your filters
          </h2>
          <p className="mt-1 max-w-md text-sm text-[#475569]">
            Adjust your search query or clear the active category and status filters to restore all workspace initiatives.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#FAFAFA] text-xs font-medium text-[#475569]">
                <th scope="col" className="py-3 pl-5 pr-3 whitespace-nowrap">
                  ID
                </th>
                <th scope="col" className="py-3 px-3">
                  Brief Title
                </th>
                <th scope="col" className="hidden py-3 px-3 md:table-cell whitespace-nowrap">
                  Category
                </th>
                <th scope="col" className="hidden py-3 px-3 sm:table-cell whitespace-nowrap">
                  Status
                </th>
                <th scope="col" className="hidden py-3 px-3 xl:table-cell whitespace-nowrap">
                  Priority
                </th>
                <th scope="col" className="py-3 px-3 text-right whitespace-nowrap">
                  Due Date
                </th>
                <th scope="col" className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                  Save
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {briefs.map((brief) => {
                const isSaved = savedSet.has(brief.id);
                const completedCount = brief.checklist.filter((c) => c.completed).length;
                return (
                  <tr
                    key={brief.id}
                    className="hover:bg-[#F8FAFC] transition-colors duration-150"
                  >
                    <td className="py-3.5 pl-5 pr-3 align-top font-mono text-xs font-medium tabular-nums text-[#475569] whitespace-nowrap">
                      {brief.code}
                    </td>
                    <td className="py-3.5 px-3 align-top">
                      <button
                        type="button"
                        onClick={() => onSelectBrief(brief.id)}
                        className="group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                      >
                        <span className="font-medium text-[#0F172A] group-hover:text-[#1D4ED8] group-hover:underline">
                          {brief.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#64748B]">
                          {brief.owner} ·{' '}
                          <span className="font-mono tabular-nums">
                            {completedCount}/{brief.checklist.length}
                          </span>{' '}
                          steps
                          <span className="md:hidden"> · {brief.category}</span>
                          <span className="sm:hidden"> · {brief.status}</span>
                        </span>
                      </button>
                    </td>
                    <td className="hidden py-3.5 px-3 align-top text-xs text-[#475569] md:table-cell whitespace-nowrap">
                      {brief.category}
                    </td>
                    <td className="hidden py-3.5 px-3 align-top sm:table-cell">
                      {renderStatusCell(brief.status)}
                    </td>
                    <td className="hidden py-3.5 px-3 align-top text-xs font-medium xl:table-cell whitespace-nowrap">
                      <span
                        className={
                          brief.priority === 'High'
                            ? 'text-[#B91C1C]'
                            : brief.priority === 'Normal'
                            ? 'text-[#0F172A]'
                            : 'text-[#64748B]'
                        }
                      >
                        {brief.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 align-top text-right font-mono text-xs tabular-nums text-[#475569] whitespace-nowrap">
                      {brief.dueDate}
                    </td>
                    <td className="py-3 pl-3 pr-5 align-top text-right">
                      <button
                        type="button"
                        onClick={() => onToggleSave(brief.id)}
                        aria-label={isSaved ? `Remove ${brief.title} from saved` : `Save ${brief.title}`}
                        aria-pressed={isSaved}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors duration-150 ${
                          isSaved
                            ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A]'
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
