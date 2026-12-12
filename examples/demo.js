import { matchOffers } from '../src/match.js';

// Fictional profiles; no real investors or commitments.
const startup = {
  name: 'Harvest Link', sector: 'agriculture', stage: 'pre-seed',
  needs: ['workspace', 'software development', 'mentorship'],
};
const offers = [
  { id: 'community-lab', name: 'Community Lab', contributions: ['workspace', 'mentorship'], sectors: ['agriculture'], stages: ['pre-seed'] },
  { id: 'build-partner', name: 'Build Partner', contributions: ['software development'], sectors: [], stages: [] },
];
console.log(JSON.stringify({ startup: startup.name, matches: matchOffers(startup, offers) }, null, 2));
