import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePassportSummary,
  computeBirthdayStatus,
  formatAudioTime,
  isSecretRoomUnlocked,
  mergeMuseumContent,
  validateMuseumImportPayload,
} from './museumLogic';
import {
  DEFAULT_MUSEUM_CONTENT,
  DEFAULT_VISITOR_PROGRESS,
} from '../data/defaultMuseumData';

test('computeBirthdayStatus detects birthday on January 20', () => {
  const status = computeBirthdayStatus(new Date(2027, 0, 20), 1, 20, false);
  assert.equal(status.isBirthdayToday, true);
  assert.equal(status.isCountdownRelevant, true);
  assert.equal(status.daysUntil, 0);
  assert.equal(status.targetDateLabel, 'January 20');
});

test('computeBirthdayStatus activates countdown within 60 days before January 20', () => {
  const nov27 = new Date(2026, 10, 27);
  const status = computeBirthdayStatus(nov27, 1, 20, false);
  assert.equal(status.isBirthdayToday, false);
  assert.equal(status.isCountdownRelevant, true);
  assert.equal(status.daysUntil, 54);
});

test('computeBirthdayStatus hides countdown outside 60-day window unless forced', () => {
  const june15 = new Date(2026, 5, 15);
  const hiddenStatus = computeBirthdayStatus(june15, 1, 20, false);
  assert.equal(hiddenStatus.isCountdownRelevant, false);

  const forcedStatus = computeBirthdayStatus(june15, 1, 20, true);
  assert.equal(forcedStatus.isCountdownRelevant, true);
});

test('isSecretRoomUnlocked requires all 6 primary exhibitions', () => {
  assert.equal(
    isSecretRoomUnlocked(['room-01', 'room-02', 'room-03', 'room-04', 'room-05']),
    false
  );
  assert.equal(
    isSecretRoomUnlocked([
      'room-01',
      'room-02',
      'room-03',
      'room-04',
      'room-05',
      'room-06',
    ]),
    true
  );
});

test('calculatePassportSummary tracks progress and unlocks secret room', () => {
  const progress = {
    ...DEFAULT_VISITOR_PROGRESS,
    visitedRooms: [
      'room-01',
      'room-02',
      'room-03',
      'room-04',
      'room-05',
      'room-06',
      'favourites',
    ],
    discoveredArtworks: ['adore-01', 'adore-02'],
    openedLetters: ['featured-what-raya-means'],
  };
  const summary = calculatePassportSummary(progress, DEFAULT_MUSEUM_CONTENT);
  assert.equal(summary.exhibitionsVisitedCount, 7);
  assert.equal(summary.artworksDiscoveredCount, 2);
  assert.equal(summary.lettersOpenedCount, 1);
  assert.equal(summary.secretUnlocked, true);
  assert.ok(summary.overallPercentage > 0 && summary.overallPercentage <= 100);
});

test('validateMuseumImportPayload rejects invalid objects and accepts valid exports', () => {
  assert.equal(validateMuseumImportPayload(null).ok, false);
  assert.equal(validateMuseumImportPayload({ random: true }).ok, false);
  assert.equal(
    validateMuseumImportPayload({ museumName: 'THE MUSEUM OF RAYA' }).ok,
    true
  );
});

test('mergeMuseumContent preserves defaults for nested partial overrides', () => {
  const merged = mergeMuseumContent(DEFAULT_MUSEUM_CONTENT, {
    mainTagline: 'Custom Tagline',
    birthday: {
      ...DEFAULT_MUSEUM_CONTENT.birthday,
      surpriseMessage: 'Updated surprise',
    },
  });
  assert.equal(merged.mainTagline, 'Custom Tagline');
  assert.equal(merged.birthday.month, 1);
  assert.equal(merged.birthday.day, 20);
  assert.equal(merged.birthday.surpriseMessage, 'Updated surprise');
  assert.equal(merged.favourites.privatePreference.cigaretteNote, '');
});

test('formatAudioTime formats mm:ss cleanly', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(65), '1:05');
  assert.equal(formatAudioTime(Number.NaN), '0:00');
});
