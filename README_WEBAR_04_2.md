# WEBAR-04.2 — v1.0.2 material and publication candidate — NOT DEPLOYED
Baseline: WEBAR-04.1 v1.0.1. This is NOT a final production release. Original README and all earlier evidence remain historical and unchanged. Runtime code, original library, marker, QR and micrometer Golden Reference assets unchanged. T02–06 PBR factors refined; T06 thermometer face has fixed numerals 20–70 (°C). No external asset acquired, no photographic fidelity acceptance, no actual device FPS or tracking result. RB-07 remains OPEN.

## Local use
Extract the runtime package into a new folder; run START_AR_SERVER.bat (Python required). Open http://localhost:8080/ or simulasi_3d.html?topik=1 through 6. Camera mode ar_kamera.html?topik=1 through 6 needs a supported browser and permission; testing from a separate phone/tablet generally needs trusted HTTPS. QR still targets original production URL. No hosting or deployment authorized.

## Evidence
Full master includes QA/WEBAR_04_2: QA_REPORT.md, QA_MATRIX.csv, ISSUE_REGISTER.md, MATERIAL_CHANGES.csv, MOBILE_BUDGET.csv, CPU_BENCHMARK.json, comparison renders, new 4K transparent PNG and editorial plates. For publishing use the separate publication pack. Prior archived master assembly GLBs are historical, not revised. The updated runtime GLBs and the recorded rendering scripts are the source of the new images.

## Reproduce
Extract v1.0.1 full baseline into sibling WEBAR_04_1_v101 folder; extract v1.0.2 master into WEBAR_04_2_v102. Python dependencies: numpy, trimesh, VTK, Pillow, OpenCV, Playwright, Node.js, Chromium for DOM. Use rectify_materials.py (reads pristine baseline files; writes modified assets), verify_rectification.py, render_studio.py 2 3 4 5 6, publication_layout.py. The studio environment is generated offline and not part of WebAR runtime. Do not overwrite baseline or deploy.
