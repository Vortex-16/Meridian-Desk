import { useState } from 'react';

interface ProfileAvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<ProfileAvatarProps['size']>, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-9 w-9 text-xs',
  lg: 'h-11 w-11 text-sm',
};

export function ProfileAvatar({ name, initials, avatarUrl, size = 'md' }: ProfileAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${SIZE_CLASSES[size]} shrink-0 rounded-md border border-[#E2E8F0] object-cover bg-[#F1F5F9]`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${SIZE_CLASSES[size]} inline-flex shrink-0 items-center justify-center rounded-md bg-[#0F172A] font-display font-semibold tracking-tight text-white`}
    >
      {initials}
    </span>
  );
}
