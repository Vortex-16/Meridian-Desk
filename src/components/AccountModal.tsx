import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  LogOut,
  RotateCcw,
  UserPlus,
  X,
} from 'lucide-react';
import type { NewProfileInput, UserProfile } from '../types/workspace';
import { validateProfileInput } from '../utils/workspaceLogic';
import { ProfileAvatar } from './ProfileAvatar';

interface AccountModalProps {
  open: boolean;
  profiles: UserProfile[];
  activeProfileId: string | null;
  onClose: () => void;
  onSelectProfile: (profileId: string) => void;
  onSignOut: () => void;
  onCreateProfile: (input: NewProfileInput) => void;
  onResetDemoData: () => void;
}

export function AccountModal({
  open,
  profiles,
  activeProfileId,
  onClose,
  onSelectProfile,
  onSignOut,
  onCreateProfile,
  onResetDemoData,
}: AccountModalProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<NewProfileInput>({ name: '', role: '', email: '' });
  const [errors, setErrors] = useState<Partial<Record<'name' | 'role' | 'email', string>>>({});

  if (!open) return null;

  function handleCreateSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateProfileInput(form, profiles);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onCreateProfile(form);
    setForm({ name: '', role: '', email: '' });
    setErrors({});
    setShowCreate(false);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div className="fixed inset-0 bg-[#0F172A]/45" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <h2 id="account-modal-title" className="font-display text-lg font-semibold text-[#0F172A]">
              Workspace Accounts
            </h2>
            <p className="text-xs text-[#64748B]">
              Switch team profiles or create a local workspace account.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close workspace accounts dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <ul className="space-y-2.5">
            {profiles.map((profile) => {
              const isCurrent = profile.id === activeProfileId;
              return (
                <li key={profile.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProfile(profile.id);
                      onClose();
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors duration-150 ${
                      isCurrent
                        ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                        : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <ProfileAvatar
                        name={profile.name}
                        initials={profile.initials}
                        avatarUrl={profile.avatarUrl}
                        size="md"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0F172A]">
                          {profile.name}
                        </p>
                        <p className="truncate text-xs text-[#475569]">
                          {profile.role} ·{' '}
                          <span className="font-mono tabular-nums">
                            {profile.savedItemIds.length}
                          </span>{' '}
                          saved
                        </p>
                      </div>
                    </div>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] shrink-0">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Active</span>
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {showCreate ? (
            <form
              onSubmit={handleCreateSubmit}
              noValidate
              className="space-y-3 rounded-lg border border-[#E2E8F0] bg-[#FAFAFA] p-4"
            >
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Create Local Profile
              </h3>

              <div>
                <label htmlFor="profile-name" className="block text-xs font-medium text-[#0F172A]">
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Samira Patel"
                  className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-sm text-[#0F172A]"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="profile-role" className="block text-xs font-medium text-[#0F172A]">
                  Role or Title
                </label>
                <input
                  id="profile-role"
                  type="text"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="Product Strategist"
                  className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-sm text-[#0F172A]"
                />
                {errors.role && (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.role}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="profile-email" className="block text-xs font-medium text-[#0F172A]">
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="samira@meridiandesk.io"
                  className="mt-1 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-sm text-[#0F172A]"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreate(false);
                    setErrors({});
                  }}
                  className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#475569]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E293B]"
                >
                  Create &amp; Sign In
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Create New Local Profile</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#FAFAFA] px-6 py-3.5">
          <button
            type="button"
            onClick={() => {
              onResetDemoData();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo Data</span>
          </button>

          {activeProfileId && (
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
