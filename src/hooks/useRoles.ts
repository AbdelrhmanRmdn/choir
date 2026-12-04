import type { Dict } from '../i18n/dictionaries';

const rolesByMember: Record<number, keyof Dict> = {
  1: 'roleCoach',
  2: 'roleSection',
  3: 'roleSection',
  4: 'roleAnchor',
  5: 'roleSection',
  6: 'roleYoung',
  7: 'roleOrganizer',
  8: 'roleArchivist',
};

export function useRoles(t: Dict): Record<number, string> {
  const out: Record<number, string> = {};
  for (const [id, key] of Object.entries(rolesByMember)) {
    out[Number(id)] = t[key];
  }
  return out;
}
