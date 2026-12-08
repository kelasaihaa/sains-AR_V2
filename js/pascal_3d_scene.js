/**
 * Modul 3D Interaktif & Fizik Prinsip Pascal (DBS10072 Bab 5 M/S 29)
 * Dikongsi oleh mod Kamera WebAR (ar_kamera.html) dan mod Simulasi 3D (simulasi_3d.html).
 */
(function () {
  const PRESETS = {
    "5.4": {
      id: "5.4",
      titleMs: "Contoh 5.4: Jek Hidraulik Bengkel",
      titleEn: "Example 5.4: Workshop Hydraulic Jack",
      A1: 0.02,
      A2: 0.50,
      F1: 600,
      d1: 25.0, // cm
      gain: 25,
      noteMs: "Daya kecil 600 N mengangkat kereta 15,000 N (Gandaan 25x)",
      noteEn: "Small 600 N input lifts a 15,000 N car (25x Force Gain)"
    },
    "5.5": {
      id: "5.5",
      titleMs: "Contoh 5.5: Nisbah Diameter (D1=2cm, D2=10cm)",
      titleEn: "Example 5.5: Diameter Ratio (D1=2cm, D2=10cm)",
      A1: 0.000314,
      A2: 0.00785,
      F1: 80,
      d1: 25.0,
      gain: 25,
      noteMs: "F2 / F1 = (D2 / D1)^2 = (10 / 2)^2 = 25x Gandaan Daya",
      noteEn: "F2 / F1 = (D2 / D1)^2 = (10 / 2)^2 = 25x Force Gain"
    }
  };

  window.PascalLab = {
    lang: "ms",
    preset: "5.4",
    f1Input: 600,
    strokeProgress: 0, // 0 = rest, 1 = fully pressed
    targetProgress: 0,
    isPressed: false,
    particles: [],

    buildModelInto: function (containerEl) {
      if (!containerEl) return;
      containerEl.innerHTML = `
        <!-- Pencahayaan Lokal Model -->
        <a-entity light="type: ambient; color: #ffffff; intensity: 0.75"></a-entity>
        <a-entity light="type: directional; color: #fff8e7; intensity: 0.9" position="1.5 3 2"></a-entity>

        <!-- Tapak Kekuda Keluli Utama -->
        <a-box position="0 0.04 0" width="2.2" height="0.08" depth="1.05"
               material="color: #0f172a; metalness: 0.5; roughness: 0.4"></a-box>
        <a-box position="0 0.085 0" width="2.1" height="0.015" depth="0.95"
               material="color: #059669; metalness: 0.3; roughness: 0.5"></a-box>

        <!-- Paip Penghubung Bawah U-Tube -->
        <a-box position="-0.05 0.21 0" width="1.35" height="0.18" depth="0.22"
               material="color: #0284c7; opacity: 0.38; transparent: true; roughness: 0.1"></a-box>
        <a-box position="-0.05 0.21 0" width="1.28" height="0.12" depth="0.16"
               material="color: #38bdf8; emissive: #0284c7; emissiveIntensity: 0.45; opacity: 0.88; transparent: true"></a-box>

        <!-- ================= SILINDER KIRI (OMBOH KECIL A1) ================= -->
        <a-entity position="-0.65 0 0">
          <!-- Kaki tapak silinder -->
          <a-cylinder position="0 0.12 0" radius="0.24" height="0.07"
                      material="color: #334155; metalness: 0.7; roughness: 0.3"></a-cylinder>
          <!-- Dinding Kaca Lutsinar Silinder Kecil -->
          <a-cylinder position="0 0.62 0" radius="0.20" height="0.96" open-ended="false"
                      material="color: #bae6fd; opacity: 0.24; transparent: true; roughness: 0.08; metalness: 0.15"></a-cylinder>
          <!-- Gelang atas silinder -->
          <a-torus position="0 1.10 0" rotation="90 0 0" radius="0.20" radius-tubular="0.015"
                   material="color: #64748b; metalness: 0.8"></a-torus>

          <!-- Minyak Hidraulik Kiri (height="1" tetap; diskala terus melalui object3D.scale.y supaya GPU tidak lag) -->
          <a-cylinder id="oil-left" position="0 0.49 0" radius="0.175" height="1" scale="1 0.68 1"
                      material="color: #0ea5e9; emissive: #0369a1; emissiveIntensity: 0.35; opacity: 0.88; transparent: true"></a-cylinder>

          <!-- Kumpulan Omboh Kecil (Bergerak Turun Naik) -->
          <a-entity id="piston-small-group" position="0 0.85 0">
            <!-- Kepala Omboh Logam -->
            <a-cylinder position="0 0 0" radius="0.17" height="0.08"
                        material="color: #94a3b8; metalness: 0.8; roughness: 0.2"></a-cylinder>
            <!-- Gelang O-ring Hitam -->
            <a-torus position="0 0 0" rotation="90 0 0" radius="0.172" radius-tubular="0.012"
                     material="color: #0f172a"></a-torus>
            <!-- Batang Tekan -->
            <a-cylinder position="0 0.24 0" radius="0.045" height="0.44"
                        material="color: #cbd5e1; metalness: 0.85; roughness: 0.15"></a-cylinder>
            <!-- Pad Tekan Kuning -->
            <a-cylinder position="0 0.46 0" radius="0.16" height="0.05"
                        material="color: #eab308; metalness: 0.4; roughness: 0.3"></a-cylinder>

            <!-- Anak Panah Daya Input F1 (Kuning ke Bawah) -->
            <a-entity position="0 0.68 0">
              <a-cylinder position="0 0.06 0" radius="0.028" height="0.20"
                          material="color: #fde047; emissive: #ca8a04; emissiveIntensity: 0.4"></a-cylinder>
              <a-cone position="0 -0.08 0" rotation="180 0 0" radius-bottom="0.075" height="0.13"
                      material="color: #fde047; emissive: #ca8a04; emissiveIntensity: 0.4"></a-cone>
            </a-entity>

            <!-- Label 3D F1 & A1 -->
            <a-entity position="0 1.05 0">
              <a-plane width="0.92" height="0.27" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
              <a-text id="label-f1-3d" value="F1 = 600 N\nA1 = 0.02 m2" align="center" color="#fde047"
                      width="2.1" position="0 0 0.01"></a-text>
            </a-entity>
          </a-entity>
        </a-entity>

        <!-- ================= SILINDER KANAN (OMBOH BESAR A2 + KERETA) ================= -->
        <a-entity position="0.55 0 0">
          <!-- Kaki tapak silinder besar -->
          <a-cylinder position="0 0.12 0" radius="0.54" height="0.07"
                      material="color: #334155; metalness: 0.7; roughness: 0.3"></a-cylinder>
          <!-- Dinding Kaca Lutsinar Silinder Besar -->
          <a-cylinder position="0 0.52 0" radius="0.50" height="0.76"
                      material="color: #bae6fd; opacity: 0.24; transparent: true; roughness: 0.08; metalness: 0.15"></a-cylinder>
          <a-torus position="0 0.90 0" rotation="90 0 0" radius="0.50" radius-tubular="0.018"
                   material="color: #64748b; metalness: 0.8"></a-torus>

          <!-- Minyak Hidraulik Kanan (height="1" tetap; diskala terus melalui object3D.scale.y) -->
          <a-cylinder id="oil-right" position="0 0.35 0" radius="0.47" height="1" scale="1 0.40 1"
                      material="color: #0ea5e9; emissive: #0369a1; emissiveIntensity: 0.35; opacity: 0.88; transparent: true"></a-cylinder>

          <!-- Kumpulan Omboh Besar + Kereta Bengkel (Bergerak Naik Turun) -->
          <a-entity id="piston-large-group" position="0 0.58 0">
            <!-- Kepala Omboh Besar -->
            <a-cylinder position="0 0 0" radius="0.46" height="0.09"
                        material="color: #94a3b8; metalness: 0.8; roughness: 0.2"></a-cylinder>
            <a-torus position="0 0 0" rotation="90 0 0" radius="0.462" radius-tubular="0.014"
                     material="color: #0f172a"></a-torus>
            <!-- Batang Angkat Utama -->
            <a-cylinder position="0 0.17 0" radius="0.12" height="0.28"
                        material="color: #cbd5e1; metalness: 0.85; roughness: 0.15"></a-cylinder>
            <!-- Platform Pelantar Kereta -->
            <a-box position="0 0.32 0" width="1.05" height="0.06" depth="0.62"
                   material="color: #1e293b; metalness: 0.6; roughness: 0.3"></a-box>
            <a-box position="0 0.355 0" width="1.02" height="0.012" depth="0.58"
                   material="color: #4ade80"></a-box>

            <!-- KERETA BENGKEL 3D -->
            <a-entity position="0 0.37 0" scale="0.88 0.88 0.88">
              <!-- Badan Bawah Kereta -->
              <a-box position="0 0.16 0" width="0.96" height="0.18" depth="0.46"
                     material="color: #dc2626; metalness: 0.45; roughness: 0.25"></a-box>
              <!-- Kabin Atas Kereta -->
              <a-box position="-0.04 0.31 0" width="0.52" height="0.15" depth="0.40"
                     material="color: #ef4444; metalness: 0.4; roughness: 0.25"></a-box>
              <!-- Cermin Hadapan & Belakang -->
              <a-box position="0.22 0.305 0" rotation="0 0 -18" width="0.03" height="0.13" depth="0.37"
                     material="color: #38bdf8; metalness: 0.9; roughness: 0.1"></a-box>
              <a-box position="-0.30 0.305 0" rotation="0 0 18" width="0.03" height="0.13" depth="0.37"
                     material="color: #38bdf8; metalness: 0.9; roughness: 0.1"></a-box>
              <!-- Lampu Depan -->
              <a-box position="0.48 0.17 0.14" width="0.02" height="0.06" depth="0.08"
                     material="color: #fef08a; emissive: #fde047; emissiveIntensity: 0.8"></a-box>
              <a-box position="0.48 0.17 -0.14" width="0.02" height="0.06" depth="0.08"
                     material="color: #fef08a; emissive: #fde047; emissiveIntensity: 0.8"></a-box>
              <!-- 4 Roda -->
              <a-cylinder position="0.28 0.08 0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
              <a-cylinder position="0.28 0.08 -0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
              <a-cylinder position="-0.28 0.08 0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
              <a-cylinder position="-0.28 0.08 -0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
              <!-- Rim Roda -->
              <a-cylinder position="0.28 0.08 0.262" rotation="90 0 0" radius="0.045" height="0.01" material="color: #e2e8f0"></a-cylinder>
              <a-cylinder position="0.28 0.08 -0.262" rotation="90 0 0" radius="0.045" height="0.01" material="color: #e2e8f0"></a-cylinder>
              <a-cylinder position="-0.28 0.08 0.262" rotation="90 0 0" radius="0.045" height="0.01" material="color: #e2e8f0"></a-cylinder>
              <a-cylinder position="-0.28 0.08 -0.262" rotation="90 0 0" radius="0.045" height="0.01" material="color: #e2e8f0"></a-cylinder>
            </a-entity>

            <!-- Anak Panah Daya Output F2 (Hijau ke Atas) -->
            <a-entity position="0 0.86 0">
              <a-cylinder position="0 0.04 0" radius="0.03" height="0.18"
                          material="color: #4ade80; emissive: #16a34a; emissiveIntensity: 0.4"></a-cylinder>
              <a-cone position="0 0.17 0" radius-bottom="0.085" height="0.14"
                      material="color: #4ade80; emissive: #16a34a; emissiveIntensity: 0.4"></a-cone>
            </a-entity>

            <!-- Label 3D F2 & A2 -->
            <a-entity position="0 1.28 0">
              <a-plane width="1.18" height="0.29" material="color: #0f172a; opacity: 0.90; side: double"></a-plane>
              <a-text id="label-f2-3d" value="F2 = 15,000 N (25x)\nA2 = 0.50 m2" align="center" color="#4ade80"
                      width="2.2" position="0 0 0.01"></a-text>
            </a-entity>
          </a-entity>
        </a-entity>

        <!-- Papan Persamaan Terapung Di Tengah Atas (Tinggi supaya tidak bertindih) -->
        <a-entity position="-0.05 2.28 0">
          <a-plane width="1.78" height="0.34" material="color: #064e3b; opacity: 0.94; side: double"></a-plane>
          <a-text id="label-pressure-3d" value="P1 = P2 = 30,000 Pa\nTekanan Seragam Ke Semua Arah" align="center" color="#ffffff"
                  width="2.4" position="0 0 0.01"></a-text>
        </a-entity>

        <!-- Zarah Aliran Tekanan Hidraulik (10 sfera bercahaya) -->
        <a-entity id="pressure-particles-container"></a-entity>
      `;

      // Generate 10 glowing pressure particles along U-tube path
      const pContainer = containerEl.querySelector("#pressure-particles-container");
      this.particles = [];
      for (let i = 0; i < 10; i++) {
        const sp = document.createElement("a-sphere");
        sp.setAttribute("radius", "0.032");
        sp.setAttribute("material", "color: #fde047; emissive: #facc15; emissiveIntensity: 0.9");
        pContainer.appendChild(sp);
        this.particles.push({ el: sp, phase: i / 10 });
      }

      this.updateLabels();
      this.startLoop();
    },

    setPreset: function (presetId) {
      if (!PRESETS[presetId]) return;
      this.preset = presetId;
      this.f1Input = PRESETS[presetId].F1;
      this.updateLabels();
    },

    setF1: function (val) {
      this.f1Input = Number(val);
      this.updateLabels();
    },

    togglePress: function () {
      this.isPressed = !this.isPressed;
      this.targetProgress = this.isPressed ? 1 : 0;
      return this.isPressed;
    },

    resetPiston: function () {
      this.isPressed = false;
      this.targetProgress = 0;
      this.f1Input = PRESETS[this.preset].F1;
      this.updateLabels();
    },

    setLanguage: function (lang) {
      this.lang = lang;
      this.updateLabels();
    },

    getCalculatedValues: function () {
      const p = PRESETS[this.preset];
      const f1 = this.f1Input;
      const pressure = f1 / p.A1;
      const f2 = f1 * p.gain;
      const d1 = p.d1;
      const d2 = d1 / p.gain;
      return {
        preset: p,
        f1,
        f2,
        pressure,
        d1,
        d2,
        gain: p.gain,
        A1: p.A1,
        A2: p.A2
      };
    },

    updateLabels: function () {
      const calc = this.getCalculatedValues();
      const lF1 = document.getElementById("label-f1-3d");
      const lF2 = document.getElementById("label-f2-3d");
      const lPres = document.getElementById("label-pressure-3d");

      const areaText1 = this.preset === "5.4" ? "A1 = 0.02 m2" : "D1 = 2 cm";
      const areaText2 = this.preset === "5.4" ? "A2 = 0.50 m2" : "D2 = 10 cm";

      if (lF1) {
        const strokeTxt = this.isPressed ? `d1 = ${calc.d1.toFixed(0)} cm` : areaText1;
        lF1.setAttribute("value", `F1 = ${Math.round(calc.f1).toLocaleString()} N\n${strokeTxt}`);
      }
      if (lF2) {
        const liftTxt = this.isPressed ? `d2 = ${calc.d2.toFixed(1)} cm` : areaText2;
        lF2.setAttribute("value", `F2 = ${Math.round(calc.f2).toLocaleString()} N (${calc.gain}x)\n${liftTxt}`);
      }
      if (lPres) {
        const pStr = Math.round(calc.pressure).toLocaleString();
        const sub = this.lang === "en" ? "Uniform Pressure Transmission" : "Tekanan Seragam Ke Semua Arah";
        lPres.setAttribute("value", `P1 = P2 = ${pStr} Pa\n${sub}`);
      }

      if (typeof window.onPascalValuesUpdated === "function") {
        window.onPascalValuesUpdated(calc, this.isPressed, this.strokeProgress);
      }
    },

    startLoop: function () {
      if (this._running) return;
      this._running = true;
      let lastTime = performance.now();

      const tick = (now) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        // Smooth piston interpolation
        const diff = this.targetProgress - this.strokeProgress;
        if (Math.abs(diff) > 0.001) {
          this.strokeProgress += diff * Math.min(1, dt * 4.5);
        } else {
          this.strokeProgress = this.targetProgress;
        }

        // Factor scale slightly when F1 slider is high
        const forceScale = Math.min(1.15, Math.max(0.5, this.f1Input / PRESETS[this.preset].F1));
        const p = this.strokeProgress * forceScale;

        // Update Left Oil & Piston terus pada object3D (sifar rebuild geometri GPU!)
        const oilLeft = document.getElementById("oil-left");
        const pistonSmall = document.getElementById("piston-small-group");
        const smallDrop = 0.32 * p;
        const oilLeftH = 0.68 - smallDrop;
        const oilLeftY = 0.15 + oilLeftH / 2;
        if (oilLeft && oilLeft.object3D) {
          oilLeft.object3D.scale.y = oilLeftH;
          oilLeft.object3D.position.y = oilLeftY;
        }
        if (pistonSmall && pistonSmall.object3D) {
          pistonSmall.object3D.position.y = 0.15 + oilLeftH + 0.02;
        }

        // Update Right Oil & Large Piston + Car terus pada object3D
        const oilRight = document.getElementById("oil-right");
        const pistonLarge = document.getElementById("piston-large-group");
        const largeRise = 0.22 * p;
        const oilRightH = 0.40 + largeRise;
        const oilRightY = 0.15 + oilRightH / 2;
        if (oilRight && oilRight.object3D) {
          oilRight.object3D.scale.y = oilRightH;
          oilRight.object3D.position.y = oilRightY;
        }
        if (pistonLarge && pistonLarge.object3D) {
          pistonLarge.object3D.position.y = 0.15 + oilRightH + 0.03;
        }

        // Animate Pascal pressure particles along U-tube path terus pada object3D
        const speed = this.isPressed ? 0.55 : 0.18;
        this.particles.forEach((pt) => {
          pt.phase = (pt.phase + dt * speed) % 1;
          const t = pt.phase;
          let x = 0, y = 0.21, z = 0;

          if (t < 0.25) {
            const k = t / 0.25;
            x = -0.65;
            y = (0.15 + oilLeftH) - k * (oilLeftH - 0.06);
            z = 0.05;
          } else if (t < 0.75) {
            const k = (t - 0.25) / 0.50;
            x = -0.65 + k * 1.20;
            y = 0.21;
            z = 0.06 * Math.sin(k * Math.PI);
          } else {
            const k = (t - 0.75) / 0.25;
            x = 0.55;
            y = 0.21 + k * (oilRightH - 0.06);
            z = 0.05;
          }
          if (pt.el && pt.el.object3D) {
            pt.el.object3D.position.set(x, y, z);
          }
        });

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  };
})();
