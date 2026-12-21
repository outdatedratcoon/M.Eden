# XENOMORPH: GENESIS

A mobile-first 3D colony and ecosystem simulation prototype.

## Run locally
Serve the repository root with any static HTTP server (ES modules and import maps require HTTP rather than opening the file directly), then open `/` in a recent browser. Three.js is loaded from jsDelivr, so 3D rendering needs an internet connection and WebGL. If that renderer cannot load, the colony simulation now continues in a simulation-only mode instead of failing to start.

## Current build: 0.8 — Species Niches & Carrion Food Web
- GitHub Actions runs JavaScript syntax, source-integrity and deterministic ecology unit tests on pushes and pull requests.
- Real-time Three.js cavern scene with procedural rock formations, crystals, lighting, fog, orbit controls, selectable colony organisms, distinct fauna models, animated creature tails and detailed egg pods.
- Individual organisms track needs, utility-scored priorities, energy, hunger, stress, health, personality traits, episodic memories, relationships and inherited genome values.
- Workers forage; hunters pursue prey; three wild fauna species (grazers, burrowers and scavengers) have distinct diets, energy, movement and threat-response profiles; scavengers consume carrion, while reproduction responds to plant cover, rainfall, carrion availability and species-specific population limits.
- Plant cover responds to rainfall and grazer pressure. Carrion accumulates after wildlife and colony deaths and is consumed by scavengers. Wild prey health now responds to oxygen and temperature stress, with species-specific resilience; well-fed animals recover in suitable habitats, while starvation and environmental damage can kill prey and return biomass to the carrion pool. Prey populations are constrained by habitat capacity, energy, age, and species-specific food niches. Successful hunts feed hunters and contribute to fitness.
- The 3D scene renders distinct wild fauna silhouettes and egg pods alongside the colony.
- Queen reproduction now follows an egg → facehugger → host gestation → chestburster → juvenile → adult sequence instead of spawning instant adult offspring.
- Offspring combine genes from fitness-weighted survivors in the upper colony tier, favoring genetically distinct mates, with mutation; lineage IDs, parent identities and generation numbers persist in each dossier. Survival and environmental pressure influence fitness; resistance and adaptation genes now reduce oxygen and thermal stress.
- Five authored biome archetypes, environmental conditions, frontier surveying, hive expansion, local autosave and capped offline progression.
- Imported saves are bounded and normalized: malformed values, oversized populations, invalid genes, duplicate organism, prey and egg IDs and unsafe dossier text are sanitized; legacy saves receive missing prey and egg systems.
- Version-5 saves persist locally and can be exported to JSON or imported on another browser/device. Simulation speed can be cycled from 1× to 3×.

## Controls
- Drag in the scene to orbit the camera, pinch to zoom on touchscreens, or use the mouse wheel to zoom; tap a colony organism to inspect its dossier.
- Expand hive spends biomass.
- Send colony signal records a colony-wide pulse.
- Explore frontier spends frontier knowledge to travel to another authored biome.
- Pause / Resume controls simulation progression.
- Save colony stores the current world in this browser's local storage.
- New world replaces the current local colony after confirmation.

## Honest limitations
This remains an evolving prototype, not a finished commercial game. Creature decision-making is a transparent utility-based simulation, not sentience or human-level intelligence. The five worlds are authored biome templates with procedural cave dressing, not an unlimited planet generator. The ecosystem now has three differentiated fauna types, but it is still a compact food web rather than a large multi-trophic simulation. Creature models are procedural primitive meshes, not final production-quality organic rigs. No multiplayer, cloud saves, audio, cinematic campaign, or full franchise licensing is included. Real-device iPhone performance and browser runtime behavior still require hands-on testing.

## Build 0.8 engineering notes
- Added a persistent carrion reserve: scavengers feed from it, while host deaths, hunts and natural prey deaths contribute to it.
- Grazer pressure now drives plant-cover loss; burrowers respond more strongly to rainfall; prey reproduction is weighted by available food niches and species-specific population ceilings. Food-niche selection, feeding, environmental tolerance and breeder selection are isolated in a pure module with deterministic unit tests.

## Build 0.7 engineering notes
- Added three fauna archetypes (grazer, burrower, scavenger) with different feeding, roaming and predator-avoidance behavior.
- Implemented the previously missing 3D prey and egg-pod constructors, so world synchronization can instantiate those objects.
- Dossier output escapes imported text; JSON imports are limited to 2 MB and normalized before use.
- CI now checks JavaScript syntax, DOM ID references and required 3D/save-system methods.

## Next engineering milestones
1. Add spatial navigation, terrain obstacles, resource patches, more fauna and predator-prey dynamics.
2. Build richer creature rigs, procedural animation, sound and cinematic camera work.
3. Add seed-driven planet generation with climates, regions, caves and persistent ecosystem maps.
4. Expand population genetics with ancestry records, multi-parent inheritance, measurable selection and speciation.
5. Add stronger automated simulation tests, accessibility, iPhone performance profiling and deployment verification.

## Notes
This is an unofficial fan-inspired project. Alien and Xenomorph franchise names and designs belong to their respective rights holders.
