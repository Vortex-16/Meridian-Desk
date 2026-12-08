import { ArrowRight, Bookmark, BookOpen, RotateCcw, Search } from 'lucide-react';
import type { BriefCategory, PlaybookResource, UserProfile } from '../types/workspace';

interface PlaybooksViewProps {
  playbooks: PlaybookResource[];
  totalCount: number;
  searchQuery: string;
  category: BriefCategory | 'All';
  onChangeSearch: (q: string) => void;
  onChangeCategory: (category: BriefCategory | 'All') => void;
  onResetFilters: () => void;
  onSelectPlaybook: (playbookId: string) => void;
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

export function PlaybooksView({
  playbooks,
  totalCount,
  searchQuery,
  category,
  onChangeSearch,
  onChangeCategory,
  onResetFilters,
  onSelectPlaybook,
  activeProfile,
  onToggleSave,
}: PlaybooksViewProps) {
  const savedSet = new Set(activeProfile?.savedItemIds ?? []);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E2E8F0] pb-5">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] text-balance">
          Operational Playbooks
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Showing <span className="font-mono tabular-nums font-medium text-[#0F172A]">{playbooks.length}</span> of{' '}
          <span className="font-mono tabular-nums">{totalCount}</span> curated studio guides and technical runbooks.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <label htmlFor="playbook-search-input" className="sr-only">
            Search playbooks
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            id="playbook-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search guides, topics, or authors..."
            className="w-full rounded-md border border-[#CBD5E1] bg-[#FAFAFA] py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter playbooks by category"
          className="flex flex-wrap items-center gap-1 rounded-md bg-[#F1F5F9] p-1 self-start sm:self-auto"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeCategory(cat)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FFFFFF] text-[#0F172A] border border-[#E2E8F0]'
                    : 'text-[#475569] border border-transparent hover:text-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {playbooks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-6 py-14 text-center">
          <BookOpen className="h-8 w-8 text-[#94A3B8]" />
          <h2 className="mt-3 font-display text-base font-semibold text-[#0F172A]">
            No playbooks match your search
          </h2>
          <p className="mt-1 max-w-md text-sm text-[#475569]">
            Clear your keyword filter or switch back to All categories to browse the full library.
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
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {playbooks.map((playbook) => {
            const isSaved = savedSet.has(playbook.id);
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
                      <span className="font-mono tabular-nums">{playbook.readMinutes} min</span> read
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(playbook.id)}
                      aria-label={isSaved ? `Remove ${playbook.title} from saved` : `Save ${playbook.title}`}
                      aria-pressed={isSaved}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors duration-150 ${
                        isSaved
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A]'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <h2 className="mt-2.5 font-display text-lg font-semibold leading-snug text-[#0F172A]">
                    {playbook.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{playbook.excerpt}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5 text-xs">
                  <span className="text-[#64748B]">
                    {playbook.author} · <span className="font-mono tabular-nums">{playbook.updatedAt}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPlaybook(playbook.id)}
                    className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
                  >
                    <span>Read Playbook</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
