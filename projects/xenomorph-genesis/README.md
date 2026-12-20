# XENOMORPH: GENESIS

A mobile-first colony simulation prototype, developed on its own branch inside M.Eden.

## Run
Open `index.html` in a modern browser or deploy this folder as a static site. No dependencies or build step required.

## Included
- Responsive touch-first colony map.
- Independent organism needs, goals, traits, energy, health and stress.
- Episodic memories and evolving social bonds.
- Queen/worker/hunter/drone roles; colony signals influence but do not directly puppet decisions.
- Basic inherited genetic traits, colony growth, biomass and hive expansion.
- Four authored planet regions, exploration knowledge and local browser saves.

## Current limits
This is a 2D systems prototype. The creature cognition is a lightweight simulation, not human-level intelligence or an LLM per organism. Planet regions are authored starting points, not an infinite universe generator. 3D models, animation, sound, advanced procedural ecology, cloud saves and full persistent offline-time simulation remain future work.

## Design pillars
1. The colony is a society, not a unit selection screen.
2. Organisms have private needs and may reinterpret or ignore signals.
3. Memory and relationships shape later behavior.
4. Evolution emerges from inherited variation and environmental pressure.
5. The universe's lore is discovered through exploration rather than delivered only through exposition.

## GitHub Pages
In repository Settings → Pages, choose deploy from branch, branch `xenomorph-genesis`, and folder `/ (root)` only if publishing this subfolder from a dedicated repository. For this monorepo, configure a workflow or move/copy this project to a standalone repository before Pages deployment.
