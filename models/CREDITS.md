# Garage 3D model credits

The optional garage models are derivatives of the following Sketchfab assets. Each source page lists **CC Attribution / Creative Commons Attribution 4.0** (<https://creativecommons.org/licenses/by/4.0/>). The models were converted to GLB, Draco-compressed, and their textures converted to WebP for this game. No endorsement by the authors is implied.

| Garage slot | Model | Author / source |
| --- | --- | --- |
| Coral Sport Coupe | BMW M3 E92 [stance] | Black Snow — https://sketchfab.com/3d-models/bmw-m3-e92-stance-c35a14d811b042d792a6da69381f7f80 |
| Kaiju RS | Subaru Impreza WRX STi 2004 Custom | MAC ULT ARTS — https://sketchfab.com/3d-models/subaru-impreza-wrx-sti-2004-custom-08296bc950364621b6174a3078bb19e0 |
| Marauder 427 | Ford Mustang Shelby GT500 | Jiaxing — https://sketchfab.com/3d-models/ford-mustang-shelby-gt500-0eaa7a16796540f29461ddae05ecdeb3 |
| Bellavista GT | 2020 Ferrari Roma | Ddiaz Design — https://sketchfab.com/3d-models/2020-ferrari-roma-cbc0c13c0fb54fc8bbfa79a9ff99e3aa |
| Aurelian 3 | BMW M3 Need for Speed Most Wanted | memoov (movartD) — https://sketchfab.com/3d-models/bmw-m3-need-for-speed-most-wanted-b6a04764e3ea42cc9021327fdccd45ab |
| Gulf GT | Volkswagen Golf mk1 [Tuning] | Black Snow — https://sketchfab.com/3d-models/volkswagen-golf-mk1-tuning-191d4905f1274cee8539a39a0a672fd9 |
| Vector V10 | Lamborghini Gallardo LP560 | Black Snow — https://sketchfab.com/3d-models/lamborghini-gallardo-lp560-86691e28bae34cffa896b148c895e58d |

The fictional garage names and driving statistics are game content; they are not claims about the original vehicles' specifications. If a model cannot be loaded, the original procedural car remains available.

Source notes: the Need model is described by its source as a Need for Speed Most Wanted tribute, not as a verified M3 GTR. The Roma source describes its model as based on a CSR2 model. The GT500 source describes a test model with interior work in progress. The Impreza source page credits MAC ULT ARTS, while the asset metadata also contains `Mac CGI/MACCGI`; both names are retained because they differ.

Draco decoder files are distributed by the Three.js project; see `draco/THREE-LICENSE.txt` for the Three.js MIT license and <https://github.com/google/draco/blob/master/LICENSE> for the Draco Apache 2.0 license. Licensing and redistribution approval for the prepared assets remains a separate release check.

## Cockpit bare hands

The optional cockpit hand meshes in `cockpit/bare_hands/` are derivative static meshes of **Masame's `hand-v1.glb`** (right hand, wrist, and short forearm). The source file is <https://github.com/Slymaster/masame/blob/develop/src-tauri/assets/hand/hand-v1.glb>; its SHA-256 and Git blob ID are recorded in `cockpit/bare_hands/SOURCES.json`.

The upstream [asset credits](https://github.com/Slymaster/masame/blob/develop/src-tauri/assets/hand/CREDITS.md) identify the MakeHuman base mesh, macro targets, `game_engine` rig and weights, `young_asian_male` skin, and `hands01` targets as **CC0**. The Masame repository is **MIT** licensed; its notice is retained in `cockpit/bare_hands/LICENSE-Masame.txt`. The derivative meshes use the source's embedded skin texture, with a wheel-grip bake, left/right alignment and mirroring, a wrist-level trim, and unused-vertex removal. No Poly Haven asset is used for these hands. No endorsement by Masame, MakeHuman, or the asset authors is implied.

## Environment and lighting assets

The files in `environment/` are Poly Haven assets released under **CC0 1.0 Universal** (<https://polyhaven.com/license>). They include street lamps, containers, seating, PBR surface textures, and the day/sunset/night HDRIs. `environment/SOURCES.json` records the source paths, SHA-256 hashes, and official Poly Haven URLs. Files were retrieved from public, unaffiliated CC0 GitHub mirrors and checked against those mirrors' manifests; the hashes verify the retrieved bytes, not independent provenance.

## Bundled example vehicle

`ferrari.glb` is the unchanged **Ferrari 458 Italia** example model by **vicent091036**, distributed by the Three.js r128 examples (<https://github.com/mrdoob/three.js/blob/r128/examples/models/gltf/ferrari.glb>). The model is attributed to vicent091036 and is marked **CC BY 4.0** (<https://creativecommons.org/licenses/by/4.0/>); the original Sketchfab page is <https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6>. This bundled example is separate from the prepared Bellavista GT (`ferrari-roma.glb`) and does not change the garage car mapping or vehicle physics. No endorsement by the author or Ferrari is implied.
