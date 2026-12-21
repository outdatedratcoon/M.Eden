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
