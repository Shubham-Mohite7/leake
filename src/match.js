/** Rank offers by the share of startup needs they cover. All amounts are nonfinancial quantities. */
export function matchOffers(startup, offers) {
  if (!Array.isArray(startup.needs) || startup.needs.length === 0) {
    throw new TypeError('A startup must have at least one need');
  }
  const normalize = value => String(value).trim().toLowerCase();
  const needs = [...new Set(startup.needs.map(normalize))];
  return offers.map(offer => {
    const available = new Set((offer.contributions ?? []).map(normalize));
    const coveredNeeds = needs.filter(need => available.has(need));
    const sectorFits = !offer.sectors?.length || offer.sectors.map(normalize).includes(normalize(startup.sector));
    const stageFits = !offer.stages?.length || offer.stages.map(normalize).includes(normalize(startup.stage));
    return {
      offerId: offer.id,
      contributor: offer.name,
      coveredNeeds,
      score: sectorFits && stageFits ? Math.round(100 * coveredNeeds.length / needs.length) : 0,
      reason: !sectorFits ? 'Sector outside contributor preferences' : !stageFits ? 'Stage outside contributor preferences' : `Covers ${coveredNeeds.length} of ${needs.length} needs`,
    };
  }).filter(match => match.score > 0)
    .sort((a, b) => b.score - a.score || String(a.offerId).localeCompare(String(b.offerId)));
}
