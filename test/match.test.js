import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchOffers } from '../src/match.js';

test('ranks coverage, normalizes tags, and excludes unsuitable offers', () => {
  const startup = { needs: ['Workspace', 'mentorship', 'workspace'], sector: 'agriculture', stage: 'seed' };
  const results = matchOffers(startup, [
    { id: 'partial', contributions: ['workspace'] },
    { id: 'full', contributions: ['workspace', ' Mentorship '] },
    { id: 'wrong-sector', contributions: ['workspace'], sectors: ['health'] },
    { id: 'wrong-stage', contributions: ['workspace'], stages: ['growth'] },
    { id: 'empty', contributions: [] },
  ]);
  assert.deepEqual(results.map(({ offerId, score }) => [offerId, score]), [['full', 100], ['partial', 50]]);
});

test('requires startup needs', () => {
  assert.throws(() => matchOffers({ needs: [] }, []), /at least one need/);
});
