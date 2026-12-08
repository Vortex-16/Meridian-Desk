import { useEffect, useMemo, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { BookingsView } from './components/BookingsView';
import { BriefDetailDrawer } from './components/BriefDetailDrawer';
import { BriefsView } from './components/BriefsView';
import { NewBriefModal } from './components/NewBriefModal';
import { OverviewView } from './components/OverviewView';
import { PlaybookModal } from './components/PlaybookModal';
import { PlaybooksView } from './components/PlaybooksView';
import { SavedItemsView } from './components/SavedItemsView';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import type {
  BookingFormInput,
  BookingRequest,
  BookingStatus,
  BriefCategory,
  BriefFilterCriteria,
  NewBriefInput,
  NewProfileInput,
  UserProfile,
  WorkspaceBrief,
  WorkspaceState,
  WorkspaceView,
} from './types/workspace';
import { loadWorkspaceState, resetWorkspaceState, saveWorkspaceState } from './utils/storage';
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
  updateBriefDetails,
  updatePersonalNoteForProfile,
} from './utils/workspaceLogic';

const TODAY_ISO = '2026-12-07';

const DEFAULT_BRIEF_CRITERIA: BriefFilterCriteria = {
  searchQuery: '',
  category: 'All',
  status: 'All',
  sortBy: 'updatedDesc',
};

export default function App() {
  const [state, setState] = useState<WorkspaceState>(() => loadWorkspaceState());
  const [activeView, setActiveView] = useState<WorkspaceView>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [briefCriteria, setBriefCriteria] = useState<BriefFilterCriteria>(DEFAULT_BRIEF_CRITERIA);
  const [playbookSearch, setPlaybookSearch] = useState('');
  const [playbookCategory, setPlaybookCategory] = useState<BriefCategory | 'All'>('All');

  const [selectedBriefId, setSelectedBriefId] = useState<string | null>(null);
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string | null>(null);
  const [newBriefOpen, setNewBriefOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  useEffect(() => {
    saveWorkspaceState(state);
  }, [state]);

  useEffect(() => {
    document.body.dataset.view = activeView;
  }, [activeView]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (accountModalOpen) setAccountModalOpen(false);
      else if (newBriefOpen) setNewBriefOpen(false);
      else if (selectedPlaybookId) setSelectedPlaybookId(null);
      else if (selectedBriefId) setSelectedBriefId(null);
      else if (mobileMenuOpen) setMobileMenuOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [accountModalOpen, newBriefOpen, selectedPlaybookId, selectedBriefId, mobileMenuOpen]);

  const activeProfile = useMemo<UserProfile | null>(
    () => state.profiles.find((p) => p.id === state.activeProfileId) ?? null,
    [state.profiles, state.activeProfileId]
  );

  const metrics = useMemo(
    () => computeWorkspaceMetrics(state.briefs, state.bookings, activeProfile),
    [state.briefs, state.bookings, activeProfile]
  );

  const filteredBriefs = useMemo(
    () => filterAndSortBriefs(state.briefs, briefCriteria),
    [state.briefs, briefCriteria]
  );

  const filteredPlaybooks = useMemo(
    () => filterPlaybooks(state.playbooks, playbookSearch, playbookCategory),
    [state.playbooks, playbookSearch, playbookCategory]
  );

  const selectedBrief = useMemo(
    () => state.briefs.find((b) => b.id === selectedBriefId) ?? null,
    [state.briefs, selectedBriefId]
  );

  const selectedPlaybook = useMemo(
    () => state.playbooks.find((p) => p.id === selectedPlaybookId) ?? null,
    [state.playbooks, selectedPlaybookId]
  );

  function handleToggleSave(itemId: string) {
    if (!state.activeProfileId) {
      setAccountModalOpen(true);
      return;
    }
    setState((prev) => ({
      ...prev,
      profiles: toggleSavedItemForProfile(prev.profiles, prev.activeProfileId, itemId),
    }));
  }

  function handleUpdatePersonalNote(itemId: string, note: string) {
    setState((prev) => ({
      ...prev,
      profiles: updatePersonalNoteForProfile(prev.profiles, prev.activeProfileId, itemId, note),
    }));
  }

  function handleToggleChecklist(briefId: string, checklistItemId: string) {
    setState((prev) => ({
      ...prev,
      briefs: toggleChecklistItemInBriefs(prev.briefs, briefId, checklistItemId, TODAY_ISO),
    }));
  }

  function handleAddChecklistItem(briefId: string, label: string) {
    setState((prev) => ({
      ...prev,
      briefs: addChecklistItemToBrief(prev.briefs, briefId, label, TODAY_ISO),
    }));
  }

  function handleUpdateBrief(
    briefId: string,
    updates: Partial<
      Pick<WorkspaceBrief, 'title' | 'summary' | 'status' | 'priority' | 'category' | 'dueDate'>
    >
  ) {
    setState((prev) => ({
      ...prev,
      briefs: updateBriefDetails(prev.briefs, briefId, updates, TODAY_ISO),
    }));
  }

  function handleCreateBrief(input: NewBriefInput) {
    const ownerName = activeProfile?.name ?? 'Workspace Guest';
    setState((prev) => {
      const { briefs, created } = createNewBrief(prev.briefs, input, ownerName, TODAY_ISO);
      setSelectedBriefId(created.id);
      return { ...prev, briefs };
    });
    setActiveView('briefs');
  }

  function handleCreateBooking(input: BookingFormInput): BookingRequest {
    const { bookings, created } = createBooking(state.bookings, input, TODAY_ISO);
    setState((prev) => ({
      ...prev,
      bookings,
    }));
    return created;
  }

  function handleUpdateBookingStatus(bookingId: string, status: BookingStatus) {
    setState((prev) => ({
      ...prev,
      bookings: updateBookingStatus(prev.bookings, bookingId, status),
    }));
  }

  function handleCreateProfile(input: NewProfileInput) {
    const newProfile: UserProfile = {
      id: `profile-${Date.now()}`,
      name: input.name.trim(),
      role: input.role.trim(),
      email: input.email.trim(),
      initials: computeInitials(input.name),
      savedItemIds: [],
      personalNotes: {},
    };
    setState((prev) => ({
      ...prev,
      profiles: [...prev.profiles, newProfile],
      activeProfileId: newProfile.id,
    }));
  }

  function handleQuickCategorySelect(category: BriefCategory) {
    setBriefCriteria({
      ...DEFAULT_BRIEF_CRITERIA,
      category,
    });
    setActiveView('briefs');
  }

  function handleResetDemoData() {
    const fresh = resetWorkspaceState();
    setState(fresh);
    setBriefCriteria(DEFAULT_BRIEF_CRITERIA);
    setPlaybookSearch('');
    setPlaybookCategory('All');
    setSelectedBriefId(null);
    setSelectedPlaybookId(null);
  }

  return (
    <div className="flex min-h-screen bg-[#FAFAFA] text-[#0F172A]">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        onQuickCategorySelect={handleQuickCategorySelect}
        activeProfile={activeProfile}
        onOpenAccountModal={() => setAccountModalOpen(true)}
        counts={{
          briefs: state.briefs.length,
          saved: activeProfile ? activeProfile.savedItemIds.length : 0,
          playbooks: state.playbooks.length,
          bookings: state.bookings.filter((b) => b.status !== 'Cancelled').length,
        }}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeView={activeView}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNewBrief={() => setNewBriefOpen(true)}
          onGoToBookings={() => setActiveView('bookings')}
        />

        <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeView === 'overview' && (
            <OverviewView
              metrics={metrics}
              briefs={state.briefs}
              bookings={state.bookings}
              playbooks={state.playbooks}
              activeProfile={activeProfile}
              onNavigate={setActiveView}
              onSelectBrief={setSelectedBriefId}
              onSelectPlaybook={setSelectedPlaybookId}
              onToggleSave={handleToggleSave}
            />
          )}

          {activeView === 'briefs' && (
            <BriefsView
              briefs={filteredBriefs}
              totalCount={state.briefs.length}
              criteria={briefCriteria}
              onChangeCriteria={setBriefCriteria}
              onResetFilters={() => setBriefCriteria(DEFAULT_BRIEF_CRITERIA)}
              onSelectBrief={setSelectedBriefId}
              activeProfile={activeProfile}
              onToggleSave={handleToggleSave}
            />
          )}

          {activeView === 'saved' && (
            <SavedItemsView
              activeProfile={activeProfile}
              briefs={state.briefs}
              playbooks={state.playbooks}
              onOpenAccountModal={() => setAccountModalOpen(true)}
              onSelectBrief={setSelectedBriefId}
              onSelectPlaybook={setSelectedPlaybookId}
              onToggleSave={handleToggleSave}
              onNavigate={setActiveView}
            />
          )}

          {activeView === 'playbooks' && (
            <PlaybooksView
              playbooks={filteredPlaybooks}
              totalCount={state.playbooks.length}
              searchQuery={playbookSearch}
              category={playbookCategory}
              onChangeSearch={setPlaybookSearch}
              onChangeCategory={setPlaybookCategory}
              onResetFilters={() => {
                setPlaybookSearch('');
                setPlaybookCategory('All');
              }}
              onSelectPlaybook={setSelectedPlaybookId}
              activeProfile={activeProfile}
              onToggleSave={handleToggleSave}
            />
          )}

          {activeView === 'bookings' && (
            <BookingsView
              bookings={state.bookings}
              activeProfile={activeProfile}
              onCreateBooking={handleCreateBooking}
              onUpdateBookingStatus={handleUpdateBookingStatus}
            />
          )}
        </main>
      </div>

      <BriefDetailDrawer
        brief={selectedBrief}
        activeProfile={activeProfile}
        onClose={() => setSelectedBriefId(null)}
        onToggleSave={handleToggleSave}
        onToggleChecklist={handleToggleChecklist}
        onAddChecklistItem={handleAddChecklistItem}
        onUpdateBrief={handleUpdateBrief}
        onUpdatePersonalNote={handleUpdatePersonalNote}
        onOpenAccountModal={() => setAccountModalOpen(true)}
      />

      <PlaybookModal
        playbook={selectedPlaybook}
        activeProfile={activeProfile}
        onClose={() => setSelectedPlaybookId(null)}
        onToggleSave={handleToggleSave}
        onUpdatePersonalNote={handleUpdatePersonalNote}
        onOpenAccountModal={() => setAccountModalOpen(true)}
      />

      <NewBriefModal
        open={newBriefOpen}
        onClose={() => setNewBriefOpen(false)}
        onCreateBrief={handleCreateBrief}
      />

      <AccountModal
        open={accountModalOpen}
        profiles={state.profiles}
        activeProfileId={state.activeProfileId}
        onClose={() => setAccountModalOpen(false)}
        onSelectProfile={(id) => setState((prev) => ({ ...prev, activeProfileId: id }))}
        onSignOut={() => setState((prev) => ({ ...prev, activeProfileId: null }))}
        onCreateProfile={handleCreateProfile}
        onResetDemoData={handleResetDemoData}
      />
    </div>
  );
}
