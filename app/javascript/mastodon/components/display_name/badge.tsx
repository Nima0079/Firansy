import type { FC } from 'react';

import { SealCheckIcon } from '@phosphor-icons/react';

const BADGE_COLORS: Record<string, string> = {
  verified: '#1d9bf0',
  staff: '#2ecc71',
  organization: '#f1c40f',
  owner: '#95a5a6',
  security: '#2e7d32',
};

const BADGE_LABELS: Record<string, string> = {
  verified: 'Verified',
  staff: 'Admin / Staff',
  organization: 'Organization / Media',
  owner: 'Owner',
  security: 'Security Team',
};

export const AccountBadge: FC<{ badge?: string | null }> = ({ badge }) => {
  if (!badge) {
    return null;
  }

  const color = BADGE_COLORS[badge];

  if (!color) {
    return null;
  }

  const label = BADGE_LABELS[badge] ?? badge;

  return (
    <span
      className='account-badge'
      title={label}
      aria-label={label}
      style={{ color, display: 'inline-flex', verticalAlign: 'middle', marginInlineStart: 4 }}
    >
      <SealCheckIcon weight='fill' size={16} />
    </span>
  );
};