# Cockpit bare hands

`left.glb` and `right.glb` are static, wheel-grip cockpit meshes derived from **Masame's `hand-v1.glb`**.
The source is a right hand, wrist, and short forearm made with MakeHuman/MPFB. The source's embedded
skin texture is retained. For this cockpit, the source pose was baked into a wheel grip, the hands were
aligned and mirrored for the two sides, unused forearm vertices were removed after a wrist-level trim,
and triangle winding was corrected where needed.

The source and its upstream license/credit notices are recorded in `SOURCES.json` and in the project's
`models/CREDITS.md`. The upstream credits identify the MakeHuman base mesh, macro targets, game-engine
rig/weights, `young_asian_male` skin, and `hands01` targets as **CC0**. The Masame repository itself is
**MIT** licensed. No Poly Haven asset is used for these hands.

The original embedded cockpit hand rig remains as a fallback if either production GLB cannot be loaded.
