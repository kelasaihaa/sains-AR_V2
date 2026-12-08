# DBS10072 Virtual Engineering Lab — v1.0.0 cumulative development candidate
NOT DEPLOYED. Extract into a new folder, run START_AR_SERVER.bat, then open http://localhost:8080/simulasi_3d.html?topik=6 or /ar_kamera.html?topik=6. Remote phone camera requires trusted HTTPS; original QR still targets production, not this candidate. Marker 6 unchanged. Select iron/copper and temperature, then immerse. Model uses 1.4 s immersion followed by thermal time 4× until 72 s (near equilibrium, not exact); reset restores initial state. Ideal model ignores vessel heat, phase change and surroundings. No laboratory procedure or experimentally measured time. Auto selects Mobile on coarse pointer or width <=760 at rebuild, manual profiles available. QA/WEBAR_03_6 contains source, offline renders, tests and blocker register. All existing T02–T05 visual and device verification blockers and RB-07 remain open. T06 is a schematic cutaway candidate, not final photorealistic asset. Do not deploy without explicit authorization.

# v1.0.1 — WEBAR-04.1 isolated integrated audit candidate
NOT DEPLOYED. This candidate retains every v1.0.0 GLB, marker, QR, library and topic adapter. Shared engine and UI rectifications only. Use the same local launch procedure for topics 1–6. QA/WEBAR_04_1 contains current evidence; historical QA manifests are historical and not current manifests. All actual WebGL/AR/device verification, RB-07, publication fidelity T02–06, book mapping, Canva and print proof remain open. Do not upload to production.

# v1.0.3 WEBAR-04.4 Runtime Stability Candidate
NOT DEPLOYED. Run START_QA_LOCAL.bat and use http://localhost:8083/QA_START.html. This isolated candidate keeps all 94 GLBs, all libraries, QR and markers unchanged. Resource ownership adapter, local generated SDF glyph atlas, responsive side rail, non-T01 camera framing and camera capability preflight are new. See separate QA package. Historical SHA256SUMS_043.txt is not a current manifest. RB-07, physical camera tracking, visual fidelity T02–06, manuscript mapping, Canva/print, and production release remain OPEN.

# WEBAR-04.5 / v1.0.3 isolated UAT candidate
NOT DEPLOYED. Start START_QA_LOCAL.bat and use http://localhost:8083/QA_START.html. QA panel is in control dock, scroll to top. Floating comparison labels for T02–06 enlarged 20%; no changes to GLB, libraries, marker, QR or physics formulas. See separate QA evidence. SHA256SUMS_043 and 044 are historical; SHA256SUMS_045 is current. Device acceptance remains OPEN.

# GitHub Pages UAT — owner-managed
See GITHUB_PAGES_UAT.md. Separate staging repository only. Use QA_START.html and Penjana_QR_dan_Kad_Marker_UAT.html. Original marker generator and cards preserved. Not deployed by assistant.
