/**
 * What the pilot has unlocked (PRD "Progression": unlocks give more options, not more power).
 * Pure: worked out from the save, so it is the same on every device the save is moved to.
 */
import type { SaveData } from './save';
import type { JetId } from '../sim/jets';

export const ACADEMY_LESSONS = 5;

/** How each jet is unlocked, as shown to the player. */
export const UNLOCK_RULES: Record<JetId, string> = {
  warden: 'Always available',
  monolith: 'Finish the Academy or reach pilot level 3',
  harrow: 'Win a Skirmish or reach pilot level 5',
};

export function jetUnlocked(s: Pick<SaveData, 'pilot' | 'stats' | 'academy'>, id: JetId): boolean {
  if (id === 'warden') return true;
  if (id === 'monolith') return s.academy.length >= ACADEMY_LESSONS || s.pilot.level >= 3;
  return s.stats.skirmishesWon >= 1 || s.pilot.level >= 5;
}
