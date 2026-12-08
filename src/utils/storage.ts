import { createInitialWorkspaceState } from '../data/seedData';
import type { WorkspaceState } from '../types/workspace';

const STORAGE_KEY = 'meridian_desk_workspace_v1';

export function loadWorkspaceState(): WorkspaceState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialWorkspaceState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialWorkspaceState();
    }
    const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
    if (
      !Array.isArray(parsed.profiles) ||
      !Array.isArray(parsed.briefs) ||
      !Array.isArray(parsed.playbooks) ||
      !Array.isArray(parsed.bookings)
    ) {
      return createInitialWorkspaceState();
    }
    return {
      profiles: parsed.profiles,
      activeProfileId: parsed.activeProfileId ?? null,
      briefs: parsed.briefs,
      playbooks: parsed.playbooks,
      bookings: parsed.bookings,
    };
  } catch {
    return createInitialWorkspaceState();
  }
}

export function saveWorkspaceState(state: WorkspaceState): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetWorkspaceState(): WorkspaceState {
  const initial = createInitialWorkspaceState();
  saveWorkspaceState(initial);
  return initial;
}
