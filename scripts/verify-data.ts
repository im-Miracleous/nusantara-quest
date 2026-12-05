import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ARTIFACTS,
  ARTIFACT_MAP,
  BADGES,
  CATEGORIES,
  HERO_BANNER_IMAGE,
  QUESTIONS,
  buildQuizDeck,
  getComboMultiplier,
  getLevelInfo,
} from '../src/data/culturalData.ts';

// 1. Validate categories and generated cultural image assets
assert.equal(CATEGORIES.length, 4, 'Expected exactly 4 cultural categories');
const imagePaths = [HERO_BANNER_IMAGE, ...CATEGORIES.map((c) => c.image)];
for (const imgPath of imagePaths) {
  const diskPath = path.resolve(process.cwd(), imgPath.replace(/^\//, ''));
  assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${imgPath}`);
}

// 2. Validate 24 cultural artifacts
assert.equal(ARTIFACTS.length, 24, 'Expected 24 cultural artifacts');
const artifactIds = new Set(ARTIFACTS.map((a) => a.id));
assert.equal(artifactIds.size, ARTIFACTS.length, 'Artifact IDs must be unique');
const starterCount = ARTIFACTS.filter((a) => a.starterUnlocked).length;
assert.equal(starterCount, 4, 'Expected 4 starter-unlocked artifacts (one per category)');

// 3. Validate 40 quiz questions (10 per category) and artifact links
assert.equal(QUESTIONS.length, 40, 'Expected 40 total quiz questions');
const questionIds = new Set(QUESTIONS.map((q) => q.id));
assert.equal(questionIds.size, QUESTIONS.length, 'Question IDs must be unique');

for (const q of QUESTIONS) {
  assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
  assert.ok(
    q.correctIndex >= 0 && q.correctIndex < 4,
    `Question ${q.id} has invalid correctIndex`,
  );
  assert.ok(q.funFact.trim().length > 10, `Question ${q.id} needs a funFact`);
  assert.ok(
    Boolean(ARTIFACT_MAP[q.linkedArtifactId]),
    `Question ${q.id} links to missing artifact ${q.linkedArtifactId}`,
  );
}

// 4. Validate deck builder produces 10 unique questions for every mode
for (const mode of ['food', 'clothing', 'instruments', 'dance', 'mixed'] as const) {
  const deck = buildQuizDeck(mode);
  assert.equal(deck.length, 10, `Deck for "${mode}" must contain 10 questions`);
  assert.equal(
    new Set(deck.map((q) => q.id)).size,
    10,
    `Deck for "${mode}" must not contain duplicates`,
  );
}

// 5. Validate XP level progression & combo multipliers
assert.equal(getLevelInfo(0).level, 1);
assert.equal(getLevelInfo(150).level, 2);
assert.equal(getLevelInfo(5000).level, 10);
assert.equal(getComboMultiplier(1), 1);
assert.equal(getComboMultiplier(3), 1.5);
assert.equal(getComboMultiplier(5), 2);
assert.equal(getComboMultiplier(7), 3);

// 6. Validate 12 unique badges
assert.equal(BADGES.length, 12, 'Expected 12 achievement badges');
assert.equal(new Set(BADGES.map((b) => b.id)).size, 12, 'Badge IDs must be unique');

console.log(
  `Verified Nusantara Quest data integrity: ${QUESTIONS.length} questions, ${ARTIFACTS.length} artifacts, ${BADGES.length} badges, and ${imagePaths.length} artwork assets.`,
);
