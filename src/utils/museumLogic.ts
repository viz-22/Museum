import { PRIMARY_EXHIBITION_IDS } from '../data/defaultMuseumData';
import { MuseumContent, VisitorProgress } from '../types/museum';

export interface BirthdayStatus {
  isBirthdayToday: boolean;
  isCountdownRelevant: boolean;
  daysUntil: number;
  targetDateLabel: string;
}

/**
 * Computes birthday countdown state for January 20 (or configured month/day)
 * without ever inventing a birth year.
 * Countdown activates automatically when within 60 days before the birthday
 * or when `alwaysShowCountdown` is enabled in Admin.
 */
export function computeBirthdayStatus(
  now: Date,
  month: number,
  day: number,
  alwaysShowCountdown = false
): BirthdayStatus {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isBirthdayToday =
    today.getMonth() + 1 === month && today.getDate() === day;

  let targetYear = today.getFullYear();
  let target = new Date(targetYear, month - 1, day);
  if (target < today) {
    targetYear += 1;
    target = new Date(targetYear, month - 1, day);
  }

  const msPerDay = 24 * 60 * 60 * 1000;
  const daysUntil = Math.round((target.getTime() - today.getTime()) / msPerDay);
  const isCountdownRelevant =
    isBirthdayToday || alwaysShowCountdown || (daysUntil >= 0 && daysUntil <= 60);

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const monthName = monthNames[Math.max(0, Math.min(11, month - 1))];

  return {
    isBirthdayToday,
    isCountdownRelevant,
    daysUntil,
    targetDateLabel: `${monthName} ${day}`,
  };
}

/**
 * The Secret Seventh Room unlocks once all 6 primary exhibitions have been visited.
 */
export function isSecretRoomUnlocked(visitedRooms: string[]): boolean {
  const visitedSet = new Set(visitedRooms);
  return PRIMARY_EXHIBITION_IDS.every((id) => visitedSet.has(id));
}

export interface PassportSummary {
  exhibitionsVisitedCount: number;
  exhibitionsTotalCount: number;
  artworksDiscoveredCount: number;
  artworksTotalCount: number;
  lettersOpenedCount: number;
  lettersTotalCount: number;
  memoriesExploredCount: number;
  memoriesTotalCount: number;
  secretUnlocked: boolean;
  overallPercentage: number;
}

export function calculatePassportSummary(
  progress: VisitorProgress,
  content: MuseumContent
): PassportSummary {
  const visitedPrimary = PRIMARY_EXHIBITION_IDS.filter((id) =>
    progress.visitedRooms.includes(id)
  ).length;
  const bonusRooms = ['favourites', 'story', 'birthday'].filter((id) =>
    progress.visitedRooms.includes(id)
  ).length;

  const exhibitionsVisitedCount = visitedPrimary + bonusRooms;
  const exhibitionsTotalCount = PRIMARY_EXHIBITION_IDS.length + 3;

  const artworksTotalCount = content.adoreArtworks.length;
  const artworksDiscoveredCount = content.adoreArtworks.filter((a) =>
    progress.discoveredArtworks.includes(a.id)
  ).length;

  const lettersTotalCount = content.letters.length + 1; // +1 for Featured Letter
  const lettersOpenedCount = progress.openedLetters.length;

  const memoriesTotalCount = content.memories.length;
  const memoriesExploredCount = content.memories.filter((m) =>
    progress.exploredMemories.includes(m.id)
  ).length;

  const secretUnlocked =
    progress.secretUnlocked || isSecretRoomUnlocked(progress.visitedRooms);

  const totalSteps =
    exhibitionsTotalCount + artworksTotalCount + lettersTotalCount + 1;
  const completedSteps =
    exhibitionsVisitedCount +
    artworksDiscoveredCount +
    Math.min(lettersOpenedCount, lettersTotalCount) +
    (secretUnlocked ? 1 : 0);

  const overallPercentage =
    totalSteps > 0 ? Math.min(100, Math.round((completedSteps / totalSteps) * 100)) : 0;

  return {
    exhibitionsVisitedCount,
    exhibitionsTotalCount,
    artworksDiscoveredCount,
    artworksTotalCount,
    lettersOpenedCount,
    lettersTotalCount,
    memoriesExploredCount,
    memoriesTotalCount,
    secretUnlocked,
    overallPercentage,
  };
}

export function validateMuseumImportPayload(
  raw: unknown
): { ok: true; content: Partial<MuseumContent> } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Invalid museum archive file format.' };
  }
  const candidate = raw as Record<string, unknown>;
  if (
    typeof candidate.museumName !== 'string' &&
    !Array.isArray(candidate.adoreArtworks) &&
    !Array.isArray(candidate.letters)
  ) {
    return {
      ok: false,
      error: 'The selected JSON file does not appear to be a Museum of Raya export.',
    };
  }
  return { ok: true, content: candidate as Partial<MuseumContent> };
}

export function mergeMuseumContent(
  defaults: MuseumContent,
  partial: Partial<MuseumContent>
): MuseumContent {
  return {
    ...defaults,
    ...partial,
    exhibitionTitles: {
      ...defaults.exhibitionTitles,
      ...(partial.exhibitionTitles ?? {}),
    },
    favourites: {
      ...defaults.favourites,
      ...(partial.favourites ?? {}),
      privatePreference: {
        ...defaults.favourites.privatePreference,
        ...(partial.favourites?.privatePreference ?? {}),
      },
    },
    birthday: {
      ...defaults.birthday,
      ...(partial.birthday ?? {}),
    },
    music: {
      ...defaults.music,
      ...(partial.music ?? {}),
    },
    secretRoom: {
      ...defaults.secretRoom,
      ...(partial.secretRoom ?? {}),
    },
  };
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
