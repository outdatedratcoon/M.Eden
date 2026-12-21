// Deterministic, side-effect-free food-web rules shared by the simulation and tests.
export function foodForPrey(kind, plantCover, carrion) {
  const plants = Math.max(0, Math.min(1, Number(plantCover) || 0));
  const remains = Math.max(0, Math.min(1000, Number(carrion) || 0));
  if (kind === "grazer") return (plants - 0.3) * 0.12;
  if (kind === "burrower") return (plants - 0.25) * 0.055;
  if (kind === "scavenger") return Math.min(0.16, remains * 0.018);
  return 0;
}

export function selectPreySpecies({ plantCover, rain, carrion, speciesCounts, capacity, roll }) {
  const plants = Math.max(0, Math.min(1, Number(plantCover) || 0));
  const wet = Math.max(0, Math.min(1, Number(rain) || 0));
  const remains = Math.max(0, Math.min(1000, Number(carrion) || 0));
  const cap = Math.max(0, Number(capacity) || 0);
  const counts = speciesCounts || {};
  const niches = [
    { kind: "grazer", weight: Math.max(0.05, plants) * ((counts.grazer || 0) < cap * 0.58 ? 1 : 0) },
    { kind: "burrower", weight: Math.max(0.05, plants * 0.65 + wet * 0.35) * ((counts.burrower || 0) < cap * 0.3 ? 1 : 0) },
    { kind: "scavenger", weight: Math.max(0.02, remains + 0.025) * ((counts.scavenger || 0) < cap * 0.24 ? 1 : 0) }
  ];
  const total = niches.reduce((sum, niche) => sum + niche.weight, 0);
  if (!(total > 0)) return null;
  const normalizedRoll = Math.max(0, Math.min(0.999999999, Number(roll) || 0));
  let cursor = normalizedRoll * total;
  for (const niche of niches) {
    cursor -= niche.weight;
    if (cursor < 0) return niche.kind;
  }
  return niches.find(niche => niche.weight > 0)?.kind ?? null;
}

export function environmentalDamage(genes, environment) {
  const resist = Math.max(0, Math.min(1, Number(genes?.resist) || 0));
  const adapt = Math.max(0, Math.min(1, Number(genes?.adapt) || 0));
  const oxygen = Number(environment?.oxygen);
  const temperature = Number(environment?.temperature);
  const oxygenStress = Number.isFinite(oxygen) ? Math.max(0, 16 - oxygen) * 0.035 * (1 - resist * 0.65) : 0;
  const thermalStress = Number.isFinite(temperature) ? Math.max(0, Math.abs(temperature - 21) - 5) * 0.018 * (1 - adapt * 0.6) : 0;
  return oxygenStress + thermalStress;
}

export function selectBreedingPair(candidates, parentRoll = 0, mateRoll = 0) {
  if (!Array.isArray(candidates) || candidates.length === 0) return [null, null];
  const ranked = [...candidates].filter(candidate => candidate && typeof candidate === "object")
    .sort((a, b) => (Number(b.fitness) || 0) - (Number(a.fitness) || 0));
  if (!ranked.length) return [null, null];
  const pool = ranked.slice(0, Math.max(1, Math.ceil(ranked.length * 0.6)));
  const pickWeighted = (items, weights, roll) => {
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    if (!(total > 0)) return items[0];
    let cursor = Math.max(0, Math.min(0.999999999, Number(roll) || 0)) * total;
    for (let i = 0; i < items.length; i++) {
      cursor -= weights[i];
      if (cursor < 0) return items[i];
    }
    return items[items.length - 1];
  };
  const parent = pickWeighted(pool, pool.map(candidate => Math.max(0.05, (Number(candidate.fitness) || 0) + 0.1)), parentRoll);
  const alternatives = pool.filter(candidate => candidate !== parent);
  if (!alternatives.length) return [parent, parent];
  const geneKeys = ["adapt", "sense", "resist", "social", "metabolism", "size"];
  const distance = candidate => geneKeys.reduce((sum, key) =>
    sum + Math.abs((Number(parent.genes?.[key]) || 0.5) - (Number(candidate.genes?.[key]) || 0.5)), 0) / geneKeys.length;
  const weights = alternatives.map(candidate => 0.1 + distance(candidate) * 3 + Math.max(0, Number(candidate.fitness) || 0) * 0.02);
  return [parent, pickWeighted(alternatives, weights, mateRoll)];
}


export function preyEnvironmentalDamage(kind, environment) {
  const oxygen = Number(environment?.oxygen);
  const temperature = Number(environment?.temperature);
  const speciesFactor = kind === "burrower" ? 0.72 : kind === "scavenger" ? 1.08 : 1;
  const thermalBuffer = kind === "burrower" ? 11 : kind === "scavenger" ? 8 : 9;
  const oxygenStress = Number.isFinite(oxygen) ? Math.max(0, 15 - oxygen) * 0.022 : 0;
  const thermalStress = Number.isFinite(temperature) ? Math.max(0, Math.abs(temperature - 21) - thermalBuffer) * 0.012 : 0;
  return (oxygenStress + thermalStress) * speciesFactor;
}


export function preyRecovery(kind, energy, environment) {
  const reserves = Math.max(0, Math.min(100, Number(energy) || 0));
  const oxygen = Number(environment?.oxygen);
  const temperature = Number(environment?.temperature);
  if (reserves < 65 || !Number.isFinite(oxygen) || !Number.isFinite(temperature)) return 0;
  if (oxygen < 17 || Math.abs(temperature - 21) >= 10) return 0;
  return kind === "burrower" ? 0.018 : kind === "scavenger" ? 0.009 : 0.012;
}
