# XENOMORPH: GENESIS

A mobile-first 3D colony-evolution prototype, maintained on the `xenomorph-genesis` branch of M.Eden.

## Run locally
Serve this folder with any static HTTP server (ES modules and import maps require HTTP rather than opening the file directly), then open `projects/xenomorph-genesis/` in a recent browser. Three.js is loaded from jsDelivr, so the first launch needs an internet connection. WebGL must be enabled.

## Current build
- Real-time Three.js 3D cavern scene with procedural rock formations, crystals, lighting, fog, and touch/mouse orbit controls.
- Individual organisms have independent needs, utility-scored priorities, energy, hunger, stress, health, personality traits, episodic memories and social bonds.
- Organisms can choose to forage, eat, rest, recover, explore, socialize, guard, care for young, or respond to the Queen.
- Colony reproduction inherits genome values from a high-fitness survivor with mutation; survival and environmental pressure affect fitness.
- Five biome archetypes, authored lore, environmental threat/oxygen/temperature changes, frontier surveying and hive expansion.
- Local autosave, manual save, and capped offline progression.

## Honest limitations
This is still an early simulation prototype, not a finished Alien franchise game. Creature decision-making is a transparent utility-based simulation, not human-level intelligence or a separate language model per creature. The worlds are a small authored set of biome templates with procedural scene dressing, not an infinite universe. The 3D creatures are procedural primitive models, not final production-quality organic meshes. No multiplayer, cloud saves, audio, cinematic story campaign, or full canon licensing is included.

## Next engineering milestones
1. Add pathfinding and spatial ecology with resource patches, nests, hazards and prey populations.
2. Build richer skeletal creature rigs, procedural animation, audio and cinematic camera work.
3. Add persistent world generation with seed-based continents, climate, caves and ecosystem food webs.
4. Add measurable evolutionary selection, population genetics, speciation and long-term lineage records.
5. Add accessibility, performance profiling on real iPhones, automated tests and a deployment workflow.

## Notes
The project is an unofficial fan-inspired prototype. Xenomorph and Alien franchise names/designs belong to their respective rights holders.
