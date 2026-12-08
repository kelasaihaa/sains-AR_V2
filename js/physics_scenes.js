/**
 * Enjin 3D Bersepadu 6 Topik Sains Kejuruteraan (DBS10072)
 * Mengawal pembinaan model 3D, fizik masa nyata, dan animasi sifar-rebuild GPU (object3D)
 * bagi kedua-dua Mod Kamera AR & Mod Simulasi 3D.
 */
(function () {
  const TOPICS = {
    1: {
      id: 1,
      markerId: 1,
      shortMs: "Topik 1: Mikrometer",
      shortEn: "Topic 1: Micrometer",
      titleMs: "Tolok Skru Mikrometer (0.01 mm)",
      titleEn: "Micrometer Screw Gauge (0.01 mm)",
      descMs: "Pusing bidal untuk mengapit objek ujian dan baca skala utama + skala bidal dengan kejituan 0.01 mm.",
      descEn: "Rotate the thimble to clamp the test specimen and read main + thimble scales to 0.01 mm precision.",
      actionMs: "Apit objek / Putar bidal",
      actionEn: "Clamp specimen / Rotate thimble",
      activeMs: "Buka spindel",
      activeEn: "Open spindle",
      presets: [
        { labelMs: "Tanpa ralat sifar", labelEn: "No zero error", val: 5.38, zeroErr: 0.00 },
        { labelMs: "Ralat Sifar +0.03", labelEn: "Zero Err +0.03", val: 5.38, zeroErr: 0.03 }
      ],
      slider: { min: 0.5, max: 10.0, step: 0.01, val: 5.38, lblMs: "Bacaan sasaran (mm):", lblEn: "Target indicated reading (mm):" },
      formulaNoteMs: "Bacaan Sebenar = (Skala Utama + Skala Bidal) − Ralat Sifar",
      formulaNoteEn: "Actual Reading = (Main Scale + Thimble Scale) − Zero Error"
    },
    2: {
      id: 2,
      markerId: 2,
      shortMs: "Topik 2: Brek SUVAT",
      shortEn: "Topic 2: SUVAT Braking",
      titleMs: "Gerakan Linear: Jarak Membrek Kereta (Contoh 2.2)",
      titleEn: "Linear Motion: Car Braking Distance (Example 2.2)",
      descMs: "Kereta bermula pada halaju u dan membrek seragam (a = −5.0 m/s²) sehingga berhenti sepenuhnya (v = 0).",
      descEn: "Car decelerates uniformly (a = −5.0 m/s²) until coming to a complete halt (v = 0).",
      actionMs: "🛑 Mula membrek",
      actionEn: "🛑 Start braking",
      activeMs: "🔄 Ulang Semula Trek",
      activeEn: "🔄 Reset Track",
      presets: [
        { labelMs: "Contoh 2.2 (25 m/s)", labelEn: "Ex 2.2 (25 m/s)", val: 25, decel: 5.0 },
        { labelMs: "Laju Tinggi (35 m/s)", labelEn: "High Speed (35 m/s)", val: 35, decel: 5.0 }
      ],
      slider: { min: 10, max: 35, step: 1, val: 25, lblMs: "Halaju Awal u (m/s):", lblEn: "Initial Velocity u (m/s):" },
      formulaNoteMs: "v² = u² + 2as ⇒ s = u² / (2|a|). Halaju berganda = jarak brek 4× ganda (nyahpecutan sama)!",
      formulaNoteEn: "v² = u² + 2as ⇒ s = u² / (2|a|). Doubling speed quadruples braking distance!"
    },
    3: {
      id: 3,
      markerId: 3,
      shortMs: "Topik 3: Lif Newton",
      shortEn: "Topic 3: Newton Lift",
      titleMs: "Lif & Daya Tindak Balas Normal R (Contoh 3.2)",
      titleEn: "Elevator & Normal Reaction Force R (Example 3.2)",
      descMs: "Bandingkan bacaan penimbang berat (R) dengan berat sebenar (W = mg) semasa lif memecut naik atau turun.",
      descEn: "Compare digital scale reading (R) against true weight (W = mg) as the elevator accelerates up or down.",
      actionMs: "Mula profil pecutan lif",
      actionEn: "Start lift acceleration profile",
      activeMs: "🔄 Set semula lif",
      activeEn: "🔄 Reset lift",
      presets: [
        { labelMs: "Pecutan ke atas +2.0 (Contoh 3.2)", labelEn: "Upward acceleration +2.0 (Ex 3.2)", val: 2.0, mass: 60 },
        { labelMs: "Pecutan ke bawah −2.0 m/s²", labelEn: "Downward acceleration −2.0 m/s²", val: -2.0, mass: 60 }
      ],
      slider: { min: -4.0, max: 4.0, step: 0.5, val: 2.0, lblMs: "Pecutan Lif a (m/s²):", lblEn: "Lift Accel a (m/s²):" },
      formulaNoteMs: "R=m(g+a), ke atas positif. Profil ilustrasi: 0.4 s pecutan dipilih, 0.4 s pecutan songsang, kemudian pegun. Main balik 1/4 kelajuan.",
      formulaNoteEn: "R=m(g+a), upward positive. Illustrative profile: selected acceleration for 0.4 s, reversed for 0.4 s, then rest. Playback at 1/4 speed."
    },
    4: {
      id: 4,
      markerId: 4,
      shortMs: "Topik 4: Roller Coaster",
      shortEn: "Topic 4: Roller Coaster",
      titleMs: "Keabadian Tenaga: Roller Coaster (Contoh 4.4)",
      titleEn: "Energy Conservation: Roller Coaster (Example 4.4)",
      descMs: "Perhatikan pertukaran langsung antara Tenaga Keupayaan Graviti (Ep) dan Tenaga Kinetik (Ek) sepanjang trek.",
      descEn: "Observe real-time conversion between Gravitational Potential Energy (Ep) and Kinetic Energy (Ek).",
      actionMs: "🎢 Lancarkan Gerabak",
      actionEn: "🎢 Launch Coaster Cart",
      activeMs: "🔄 Set semula trek",
      activeEn: "🔄 Reset track",
      presets: [
        { labelMs: "Contoh 4.4 (h=25 m)", labelEn: "Ex 4.4 (h=25 m)", val: 25, friction: 0.0 },
        { labelMs: "Kehilangan 18% hingga lembah", labelEn: "18% loss by valley", val: 25, friction: 0.18 }
      ],
      slider: { min: 10, max: 30, step: 1, val: 25, lblMs: "Ketinggian Puncak h (m):", lblEn: "Peak Height h (m):" },
      formulaNoteMs: "Ep + Ek + kehilangan = mgh. 18% kehilangan tenaga awal berkadar dengan penurunan tinggi pada cerun pertama; pemerhatian tamat di puncak kedua.",
      formulaNoteEn: "Ep + Ek + loss = mgh. 18% of initial energy is lost in proportion to height drop on the first slope; observation ends at the second crest."
    },
    5: {
      id: 5,
      markerId: 5,
      shortMs: "Topik 5: Jek Hidraulik",
      shortEn: "Topic 5: Hydraulic Jack",
      titleMs: "Prinsip Pascal: Jek Hidraulik Bengkel (Contoh 5.4 & 5.5)",
      titleEn: "Pascal's Principle: Hydraulic Jack (Examples 5.4 & 5.5)",
      descMs: "Tekan omboh kecil A₁ untuk memindahkan tekanan seragam melalui minyak dan menghasilkan kapasiti daya output F₂ (model ideal).",
      descEn: "Press small piston A₁ to transmit uniform fluid pressure and produce ideal output force capacity F₂.",
      actionMs: "⬇️ Tekan Omboh Kecil (d₁)",
      activeMs: "⬆️ Lepaskan Omboh (Asal)",
      actionEn: "⬇️ Press Small Piston (d₁)",
      activeEn: "⬆️ Release Piston (Reset)",
      presets: [
        { labelMs: "Contoh 5.4 (F₁=600N)", labelEn: "Ex 5.4 (F₁=600N)", val: 600, A1: 0.02, A2: 0.50, gain: 25, d1: 25 },
        { labelMs: "Contoh 5.5 (D=2:10cm)", labelEn: "Ex 5.5 (D=2:10cm)", val: 80, A1: 0.000314, A2: 0.00785, gain: 25, d1: 25 }
      ],
      slider: { min: 80, max: 1000, step: 20, val: 600, lblMs: "Daya Input F₁ (N):", lblEn: "Input Force F₁ (N):" },
      formulaNoteMs: "Model ideal kuasistatik: P₁=P₂, A₁d₁=A₂d₂; beban ilustrasi 15,000 N / 2,000 N. Skala skematik.",
      formulaNoteEn: "Ideal quasistatic model: P₁=P₂, A₁d₁=A₂d₂; illustrative loads 15,000 N / 2,000 N. Schematic scale."
    },
    6: {
      id: 6,
      markerId: 6,
      shortMs: "Topik 6: Haba & Suhu",
      shortEn: "Topic 6: Heat & Temp",
      titleMs: "Kalorimetri: Pemindahan Haba & Keseimbangan Terma (Contoh 6.3)",
      titleEn: "Calorimetry: Heat Transfer & Thermal Equilibrium (Example 6.3)",
      descMs: "Rendam blok logam panas (200 °C) ke dalam air sejuk (25 °C) dan perhatikan perubahan suhu menuju keseimbangan.",
      descEn: "Submerge the hot metal block (200 °C) into cool water (25 °C) and watch heat energy transfer to equilibrium.",
      actionMs: "🔥 Rendam Blok Panas",
      actionEn: "🔥 Submerge Hot Block",
      activeMs: "🔄 Set semula eksperimen",
      activeEn: "🔄 Reset experiment",
      presets: [
        { labelMs: "Besi 200 °C (Contoh 6.3)", labelEn: "Iron 200 °C (Ex 6.3)", val: 200, cMetal: 450 },
        { labelMs: "Kuprum 300 °C", labelEn: "Copper 300 °C", val: 300, cMetal: 385 }
      ],
      slider: { min: 80, max: 350, step: 10, val: 200, lblMs: "Suhu Awal Blok T_b (°C):", lblEn: "Block Temp T_b (°C):" },
      formulaNoteMs: "Model ideal: Q_hilang=Q_serap; masa ilustrasi τ=12 s, bukan data eksperimen. Abaikan haba bekas, kehilangan dan perubahan fasa.",
      formulaNoteEn: "Ideal model: Q_lost=Q_gained; illustrative time τ=12 s, not experimental data. Neglect vessel heat, losses and phase changes."
    }
  };

  // WEBAR-03.1 technical rectification. Educational ideal models; not experimental data.
  const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
  const G=9.81;
  // v0.8: same smooth teaching path in the GLB generator and physics. Time lookup uses arc-length integration.
  const coasterCache=new Map();
  function coasterPath(x,h){let q=x/30;if(q<=1)return {y:h*(1-q)**2,d:-2*h*(1-q)/30};let r=q-1;return {y:h*.5*(3*r*r-2*r*r*r),d:h*.5*(6*r-6*r*r)/30};}
  function coasterTable(h,f){const key=h+':'+f;if(coasterCache.has(key)){const hit=coasterCache.get(key);coasterCache.delete(key);coasterCache.set(key,hit);return hit;}const N=1024,m=500,E=m*G*h,rows=[{x:0,t:0,s:0}], speeds=x=>{let y=coasterPath(x,h).y,loss=f*E*(x<=30?1-y/h:1);return Math.sqrt(Math.max(0,2*(E-m*G*y-loss)/m));};let time=0,arc=0,t1;
    // First segment x=30*r^2 removes the launch singularity at v=0.
    for(let seg=0;seg<2;seg++){let last;for(let i=0;i<=N;i++){let r=i/N,x=seg===0?30*r*r:30+30*r,dx=seg===0?60*r:30,ds=dx*Math.hypot(1,coasterPath(x,h).d),v=speeds(x),dt=seg===0&&i===0?60*Math.hypot(1,2*h/30)/Math.sqrt(4*G*h*(1-f)):ds/v;if(i){time+=(last.dt+dt)/(2*N);arc+=(last.ds+ds)/(2*N);rows.push({x,t:time,s:arc});}last={dt,ds};}if(seg===0)t1=time;}
    const out={rows,t1,tEnd:time};coasterCache.set(key,out);if(coasterCache.size>6)coasterCache.delete(coasterCache.keys().next().value);return out;}
  function coasterState(h,f,t){const a=coasterTable(h,f),m=500,E=m*G*h;t=clamp(t,0,a.tEnd);let l=0,r=a.rows.length-1;while(r-l>1){let k=(l+r)>>1;if(a.rows[k].t<=t)l=k;else r=k;}const A=a.rows[l],B=a.rows[r],k=clamp((t-A.t)/(B.t-A.t),0,1),x=A.x+(B.x-A.x)*k,s=A.s+(B.s-A.s)*k,p=coasterPath(x,h),ep=m*G*p.y,loss=f*E*(x<=30?1-p.y/h:1),ek=Math.max(0,E-ep-loss);return {t,x,y:p.y,s,v:Math.sqrt(2*ek/m),loss,ep,ek,E,angle:Math.atan(p.d),done:t>=a.tEnd,t1:a.t1,tEnd:a.tEnd};}
  const RECT={
    brake(u,t){const stop=u/5; t=clamp(t,0,stop);return {t,stop,v:Math.max(0,u-5*t),s:u*t-2.5*t*t,dist:u*u/10,done:t>=stop};},
    lift(a,t){const T=.4;t=Math.max(0,t);if(t<T)return {a,v:a*t,s:.5*a*t*t,done:false};if(t<2*T){const q=t-T;return {a:-a,v:a*(T-q),s:.5*a*T*T+a*T*q-.5*a*q*q,done:false};}return {a:0,v:0,s:a*T*T,done:true};},
    coaster:coasterState,
    hydraulic(pr,f,p){const cap=f*pr.A2/pr.A1,load=pr.val*pr.gain,ok=cap>=load-1e-8,d1=ok?pr.d1*clamp(p,0,1):0,d2=d1*pr.A1/pr.A2;return {cap,load,ok,d1,d2,P:f/pr.A1};},
    heat(Tb,cb,t){const Cb=.5*cb,Cw=.8*4200,Tw=25,Tf=(Cb*Tb+Cw*Tw)/(Cb+Cw),e=Math.exp(-Math.max(0,t)/12);const b=Tf+(Tb-Tf)*e,w=Tf+(Tw-Tf)*e;return {b,w,Tf,Q:Cw*(w-Tw),Qfinal:Cw*(Tf-Tw)};}
  };
  window.WebARPhysicsRectification=RECT;
  // v0.4: GLB local coordinates in metres; display parent alone scales the model.
  const MICRO = Object.freeze({pitch:0.5, divisions:50, datum:0.0455, scale:20, offsetX:-1, offsetY:0.96});
  function microPose(lab) {
    const target=Math.round(lab.sliderVal*100), zero=Math.round((TOPICS[1].presets[lab.presetIdx].zeroErr||0)*100);
    const p=Math.max(0,Math.min(1,lab.progress)), clearance=2*(1-p), indicated=target/100+clearance;
    const n=Math.round(indicated*100), actual=(target-zero)/100;
    return {n,main:Math.floor(n/50)/2,div:n%50,z:zero/100,corrected:(n-zero)/100,contact:p===1,
      indicated,actual,clearance,gap:actual+clearance,spindleX:(actual+clearance)/1000,
      thimbleX:MICRO.datum+indicated/1000,rotation:indicated/MICRO.pitch*2*Math.PI,specimenScale:actual};
  }
  window.MicrometerV04={constants:MICRO,pose:microPose};
  window.PhysicsLab = {
    TOPICS: TOPICS,
    topicId: 5,
    lang: "ms",
    presetIdx: 0,
    sliderVal: 600,
    isActive: false,
    progress: 0,
    animTime: 0,
    containerEl: null,
    particles: [],
    _running: false,
    microLocked: false,
    microRatchet: false,

    loadTopic: function (id, containerEl) {
      id = Number(id);
      if (!TOPICS[id]) id = 5;
      this.topicId = id;
      this.microLocked=false; this.microRatchet=false;
      if (containerEl) this.containerEl = containerEl;
      this.presetIdx = 0;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0; this._heatTime=0;
      this.sliderVal = TOPICS[id].presets[0].val;
      this.particles = [];

      if (this.containerEl) {
        this._buildGeometry(id, this.containerEl);
      }
      this.updateAll();
      this.startLoop();
    },

    setLanguage: function (lang) {
      this.lang = lang;
      this.updateAll();
    },

    setPreset: function (idx) {
      if(this.topicId===1 && this.microLocked)return false;
      if(this.topicId===1)this.microRatchet=false;
      const t = TOPICS[this.topicId];
      if (!t.presets[idx]) return;
      this.presetIdx = idx;
      this.sliderVal = t.presets[idx].val;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0; this._heatTime=0;
      if((this.topicId===4||this.topicId===5||this.topicId===6)&&this.containerEl)this._buildGeometry(this.topicId,this.containerEl,true);
      this.updateAll();
    },

    setSlider: function (val) {
      if(this.topicId===1){
        if(this.microLocked || val===null || String(val).trim()==='' || !Number.isFinite(Number(val)))return false;
        this.sliderVal=Math.max(.5,Math.min(10,Math.round(Number(val)*100)/100));
      }else {
        if(val===null || String(val).trim()==='' || !Number.isFinite(Number(val)))return false;
        const q=TOPICS[this.topicId].slider;
        this.sliderVal=clamp(q.min+Math.round((Number(val)-q.min)/q.step)*q.step,q.min,q.max);
        this.isActive=false;this.progress=0;this.animTime=0;this._heatTime=0;
        if(this.topicId===4 && this.containerEl)this._buildGeometry(4,this.containerEl,true);
      }
      this.updateAll();
    },

    toggleMicroLock: function(){
      if(this.topicId!==1)return false;
      if(!this.microLocked && this.progress!==1)return false;
      this.microLocked=!this.microLocked; this.updateAll(); return this.microLocked;
    },
    useMicroRatchet: function(){
      if(this.topicId!==1 || this.microLocked)return false;
      this.microRatchet=true;this.isActive=true;this.updateAll();return true;
    },
    toggleAction: function () {
      if(this.topicId===1){if(this.microLocked)return this.isActive;this.microRatchet=false;}
      this.isActive = !this.isActive;
      if(this.topicId!==1){this.animTime=0;this._heatTime=0;this.progress=0;}
      this.updateAll();
      return this.isActive;
    },

    reset: function () {
      this.microLocked=false; this.microRatchet=false;
      if(this.topicId===6&&window.CalorimeterV10)window.CalorimeterV10.resetSelection();
      if(this.topicId===5&&window.HydraulicV09)window.HydraulicV09.resetSelection();
      if(this.topicId===4&&window.CoasterV08)window.CoasterV08.resetSelection();
      if(this.topicId===3&&window.LiftV07)window.LiftV07.resetSelection();
      if(this.topicId===2&&window.KinematicV06)window.KinematicV06.resetSelection();
      this.presetIdx = 0;
      this.sliderVal = TOPICS[this.topicId].presets[0].val;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0; this._heatTime=0;
      if((this.topicId===4||this.topicId===5||this.topicId===6)&&this.containerEl)this._buildGeometry(this.topicId,this.containerEl,true);
      this.updateAll();
    },

    getTopicMeta: function () {
      return TOPICS[this.topicId];
    },

    computeState: function () {
      const id = this.topicId;
      const t = TOPICS[id];
      const pr = t.presets[this.presetIdx];
      const v = this.sliderVal;

      if (id === 1) {
        const zeroErr = pr.zeroErr || 0;
        const count = Math.round(v * 100);
        const measured = count / 100;
        const actual = (count - Math.round(zeroErr * 100)) / 100;
        const mainMm = Math.floor(count / 50) / 2;
        const thimbleMm = (count % 50) / 100;
        return {
          metrics: [
            { lblMs: "Skala Utama", lblEn: "Main Scale", val: `${mainMm.toFixed(1)} mm`, cls: "yellow" },
            { lblMs: "Skala Bidal", lblEn: "Thimble Scale", val: `${thimbleMm.toFixed(2)} mm`, cls: "" },
            { lblMs: "Ralat Sifar", lblEn: "Zero Error", val: `${zeroErr >= 0 ? "+" : ""}${zeroErr.toFixed(2)} mm`, cls: "" },
            { lblMs: "Bacaan Betul (Sasaran)", lblEn: "Corrected Reading (Target)", val: `${actual.toFixed(2)} mm`, cls: "green" }
          ],
          formulaHtml:
            `Skala Utama = ${mainMm.toFixed(1)} mm<br>` +
            `Skala Bidal = ${thimbleMm.toFixed(2)} mm<br>` +
            `Bacaan = ${(mainMm + thimbleMm).toFixed(2)} − (${zeroErr.toFixed(2)}) = <b>${actual.toFixed(2)} mm</b>`,
          lblTop: `Target: ${actual.toFixed(2)} mm | 0.01 mm`,
          lblLeft: `Utama: ${mainMm.toFixed(1)} mm\nBidal: ${thimbleMm.toFixed(2)} mm`,
          lblRight: `Ralat Sifar: ${zeroErr.toFixed(2)} mm\nSebenar: ${actual.toFixed(2)} mm`
        };
      }

      if (id === 2) {
        const u = v;
        const a = pr.decel || 5.0;
        const stopTime = u / a;
        const dist = (u * u) / (2 * a);
        const live=RECT.brake(u,this.animTime);
        return {
          u, a, stopTime, dist, live,
          metrics: [
            { lblMs: "Halaju Awal (u)", lblEn: "Initial Vel (u)", val: `${u.toFixed(0)} m/s`, cls: "yellow" },
            { lblMs: "Nyahpecutan (a)", lblEn: "Decel (a)", val: `−${a.toFixed(1)} m/s²`, cls: "" },
            { lblMs: "Masa Berhenti (t)", lblEn: "Stop Time (t)", val: `${stopTime.toFixed(1)} s`, cls: "" },
            { lblMs: "Jarak Brek (s)", lblEn: "Braking Dist (s)", val: `${dist.toFixed(1)} m`, cls: "green" },
            {lblMs:"Masa semasa",lblEn:"Elapsed time",val:`${live.t.toFixed(2)} s`,cls:""},{lblMs:"Halaju semasa",lblEn:"Current velocity",val:`${live.v.toFixed(2)} m/s`,cls:""},{lblMs:"Jarak semasa",lblEn:"Current distance",val:`${live.s.toFixed(2)} m`,cls:""}
          ],
          formulaHtml:
            `v = u + at ⇒ 0 = ${u} − ${a}t ⇒ t = <b>${stopTime.toFixed(1)} s</b><br>` +
            `v² = u² + 2as ⇒ s = ${u}² / (2×${a}) = <b>${dist.toFixed(1)} m</b>`,
          lblTop: `t = ${live.t.toFixed(2)} s | ${this.isActive?`a = ${live.done?0:-a} m/s2`:(this.lang==="en"?"Ready at u":"Sedia pada u")}`,
          lblLeft: `v = ${live.v.toFixed(2)} m/s\nu = ${u} m/s`,
          lblRight: `s = ${live.s.toFixed(2)} m\nStop: ${dist.toFixed(1)} m`
        };
      }

      if (id === 3) {
        const live=this.isActive?RECT.lift(v,this.animTime):RECT.lift(0,1);
        const a=live.a;
        const m = pr.mass || 60;
        const g = 9.81;
        const W = m * g;
        const R = m * (g + a);
        const dirMs = a > 0 ? "Pecutan ke atas" : a < 0 ? "Pecutan ke bawah" : "Tiada pecutan";
        const dirEn = a > 0 ? "Upward accel" : a < 0 ? "Downward accel" : "Zero acceleration";
        return {
          a, m, W, R, live,
          metrics: [
            { lblMs: "Jisim (m)", lblEn: "Mass (m)", val: `${m} kg`, cls: "" },
            { lblMs: "Berat (W = mg)", lblEn: "Weight (W)", val: `${W.toFixed(1)} N`, cls: "yellow" },
            { lblMs: "Pecutan Lif (a)", lblEn: "Lift Accel (a)", val: `${a >= 0 ? "+" : ""}${a.toFixed(1)} m/s²`, cls: "" },
            { lblMs: "Skala Normal (R)", lblEn: "Normal Scale (R)", val: `${R.toFixed(1)} N`, cls: "green" }
          ],
          formulaHtml:
            `W = ${m} × 9.81 = ${W.toFixed(1)} N<br>` +
            `R = m(g + a) = ${m}(9.81 ${a >= 0 ? "+" : ""}${a.toFixed(1)}) = <b>${R.toFixed(1)} N</b>`,
          lblTop: `Status: ${this.lang === "en" ? dirEn : dirMs} | R = ${R.toFixed(1)} N`,
          lblLeft: `${this.lang === "en"?"Weight":"Berat"}\nW = ${W.toFixed(1)} N`,
          lblRight: `${this.lang === "en"?"Scale force":"Daya skala"}\nR = ${R.toFixed(1)} N`
        };
      }

      if (id === 4) {
        const h = v;
        const g = 9.81;
        const m = 500;
        const fric = pr.friction || 0;
        const EpMax = (m * g * h) / 1000; // kJ
        const vMax = Math.sqrt(2 * g * h * (1 - fric));
        const live=RECT.coaster(h,fric,this.animTime);
        return {
          h, m, EpMax, vMax, fric, live,
          metrics: [
            { lblMs: "Ketinggian (h)", lblEn: "Peak Height (h)", val: `${h.toFixed(0)} m`, cls: "yellow" },
            { lblMs: "Ep Maksimum", lblEn: "Max Ep (kJ)", val: `${EpMax.toFixed(1)} kJ`, cls: "" },
            { lblMs: "Geseran Trek", lblEn: "Track Loss", val: `${Math.round(fric * 100)}%`, cls: "" },
            { lblMs: "Halaju Lembah", lblEn: "Valley Speed", val: `${vMax.toFixed(2)} m/s`, cls: "green" },
            {lblMs:"Ep semasa",lblEn:"Current Ep",val:`${(live.ep/1000).toFixed(2)} kJ`,cls:""},{lblMs:"Ek semasa",lblEn:"Current Ek",val:`${(live.ek/1000).toFixed(2)} kJ`,cls:""},{lblMs:"Tenaga terlesap",lblEn:"Dissipated energy",val:`${(live.loss/1000).toFixed(2)} kJ`,cls:""},{lblMs:"Halaju semasa",lblEn:"Current speed",val:`${live.v.toFixed(2)} m/s`,cls:""}
          ],
          formulaHtml:
            `Ep_max = mgh = ${m}×9.81×${h} J = ${(EpMax).toFixed(1)} kJ<br>` +
            `v_maks = √(2gh${fric > 0 ? "×0.82" : ""}) = <b>${vMax.toFixed(2)} m/s</b>`,
          lblTop: `Ep + Ek + loss = ${(live.E/1000).toFixed(2)} kJ`,
          lblLeft: `h = ${live.y.toFixed(2)} m\nEp = ${(live.ep/1000).toFixed(2)} kJ`,
          lblRight: `v = ${live.v.toFixed(2)} m/s\nEk = ${(live.ek/1000).toFixed(2)} kJ`
        };
      }

      if (id === 5) {
        const gain = pr.gain || 25;
        const A1 = pr.A1 || 0.02;
        const d1 = pr.d1 || 25;
        const f1 = v;
        const pressure = f1 / A1;
        const f2 = f1 * gain;
        const d2 = d1 / gain;
        const live=RECT.hydraulic(pr,v,this.progress);
        return {
          f1, f2, pressure, d1, d2, gain, pr, live,
          metrics: [
            { lblMs: "Daya Input (F₁)", lblEn: "Input Force (F₁)", val: `${Math.round(f1).toLocaleString()} N`, cls: "yellow" },
            { lblMs: "Tekanan (P₁=P₂)", lblEn: "Pressure (P)", val: `${Math.round(pressure).toLocaleString()} Pa`, cls: "" },
            { lblMs: "Kapasiti Output (F₂)", lblEn: "Output Capacity (F₂)", val: `${Math.round(f2).toLocaleString()} N (${gain}×)`, cls: "green" },
            { lblMs: "Anjakan maksimum ideal", lblEn: "Ideal maximum stroke", val: `${d1}cm → ${d2.toFixed(1)}cm`, cls: "" },
            {lblMs:"Anjakan input semasa",lblEn:"Current input stroke",val:`${live.d1.toFixed(2)} cm`,cls:""},{lblMs:"Anjakan output semasa",lblEn:"Current output stroke",val:`${live.d2.toFixed(2)} cm`,cls:""},{lblMs:"Beban ilustrasi",lblEn:"Illustrative load",val:`${live.load} N`,cls:""}
          ],
          formulaHtml:
            `P = ${Math.round(f1)} / ${A1} = ${Math.round(pressure).toLocaleString()} Pa<br>` +
            `F₂ = ${Math.round(f1)} × ${gain} = <b>${Math.round(f2).toLocaleString()} N</b>  |  d₂ = <b>${d2.toFixed(1)} cm</b>`,
          lblTop: `P = ${Math.round(pressure).toLocaleString()} Pa | ${live.ok ? (this.lang==="en"?"Capacity sufficient":"Kapasiti cukup"):(this.lang==="en"?"Insufficient capacity":"Kapasiti tidak cukup")}`,
          lblLeft: `F1 = ${Math.round(f1).toLocaleString()} N\nd1 = ${live.d1.toFixed(2)} cm`,
          lblRight: `F2 = ${Math.round(f2).toLocaleString()} N (25x)\nd2 = ${live.d2.toFixed(2)} cm`
        };
      }

      // Topic 6: Heat Transfer
      const Tb = v;
      const mb = 0.5, cb = pr.cMetal || 450;
      const mw = 0.8, cw = 4200, Tw = 25.0;
      const Tf = (mb * cb * Tb + mw * cw * Tw) / (mb * cb + mw * cw);
      const Q = mw * cw * (Tf - Tw);
      const live=RECT.heat(Tb,cb,this._heatTime||0);
      return {
        Tb, Tw, Tf, Q, live,
        metrics: [
          { lblMs: "Suhu Blok (T_b)", lblEn: "Block Temp (T_b)", val: `${Tb.toFixed(0)} °C`, cls: "yellow" },
          { lblMs: "Suhu Air Awal", lblEn: "Water Init (T_w)", val: `${Tw.toFixed(1)} °C`, cls: "" },
          { lblMs: "Haba ketika seimbang (Qf)", lblEn: "Heat at equilibrium (Qf)", val: `${(Q / 1000).toFixed(2)} kJ`, cls: "" },
          { lblMs: "Suhu Seimbang (T_f)", lblEn: "Equilibrium (T_f)", val: `${Tf.toFixed(1)} °C`, cls: "green" },
          {lblMs:"Suhu logam semasa",lblEn:"Current metal temp",val:`${live.b.toFixed(2)} °C`,cls:""},{lblMs:"Suhu air semasa",lblEn:"Current water temp",val:`${live.w.toFixed(2)} °C`,cls:""},{lblMs:"Haba dipindahkan semasa",lblEn:"Current heat transferred",val:`${(live.Q/1000).toFixed(2)} kJ`,cls:""}
        ],
        formulaHtml:
          `Q_f = m_w c_w ΔT = <b>${(Q / 1000).toFixed(2)} kJ</b><br>` +
          `${this.lang==="en"?"Equilibrium temperature":"Suhu Keseimbangan"} T_f = <b>${Tf.toFixed(1)} °C</b>`,
        lblTop: `Q = ${(live.Q/1000).toFixed(2)} kJ | Tf = ${Tf.toFixed(1)} C`,
        lblLeft: `Metal\nTb = ${live.b.toFixed(1)} C`,
        lblRight: `Water\nTw = ${live.w.toFixed(1)} C`
      };
    },

    updateAll: function () {
      if(this.topicId===6&&window.CalorimeterV10){window.CalorimeterV10.tick(this);window.CalorimeterV10.update(this);}
      if(this.topicId===5&&window.HydraulicV09){window.HydraulicV09.tick(this);window.HydraulicV09.update(this);}
      if(this.topicId===4&&window.CoasterV08){window.CoasterV08.tick(this);window.CoasterV08.update(this);}
      if(this.topicId===3&&window.LiftV07){window.LiftV07.tick(this);window.LiftV07.update(this);}
      if(this.topicId===2&&window.KinematicV06){window.KinematicV06.tick(this);window.KinematicV06.update(this);}
      const calc = this.computeState();
      const top = document.getElementById("p3d-lbl-top");
      const left = document.getElementById("p3d-lbl-left");
      const right = document.getElementById("p3d-lbl-right");
      if (top) top.setAttribute("value", calc.lblTop);
      if (left) left.setAttribute("value", calc.lblLeft);
      if (right) right.setAttribute("value", calc.lblRight);

      if (typeof window.onPhysicsLabUpdate === "function") {
        window.onPhysicsLabUpdate(this.getTopicMeta(), calc, this);
      }
    },

    _buildGeometry: function (id, root, reuseLoaded = false) {
      let bodyHtml = "";

      if (id === 1) {
        // v0.5: geometry unchanged; selected texture-optimized GLB profile.
        const m=microPose(this);
        const asset=name=>window.WebARUAT?window.WebARUAT.path(name):`./assets/micrometer/premium/${name}.glb`;
        bodyHtml = `
          <a-entity id="t1-display" position="-1 0.96 0" scale="20 20 20">
            <a-entity id="t1-fixed" gltf-model="url(${asset("fixed")})"></a-entity>
            <a-entity id="t1-spindle" gltf-model="url(${asset("spindle")})" position="${m.spindleX} 0 0"></a-entity>
            <a-entity id="t1-drum" gltf-model="url(${asset("thimble")})" position="${m.thimbleX} 0 0" rotation="${m.rotation*180/Math.PI} 0 0"></a-entity>
            <a-entity id="t1-specimen" gltf-model="url(${asset("specimen")})" scale="${m.specimenScale} 1 1"></a-entity>
            <a-sphere id="t1-hotspot" visible="false" radius="0.0012" material="shader: flat; color: #55e6e0" segments-width="16" segments-height="12"></a-sphere>
          </a-entity>`;
      } else if (id === 2) {
        bodyHtml = window.KinematicV06 ? window.KinematicV06.markup(this) : '';
      } else if (id === 3) {
        bodyHtml = window.LiftV07 ? window.LiftV07.markup(this) : '';
      } else if (id === 4) {
        bodyHtml = window.CoasterV08 ? window.CoasterV08.markup(this) : '';
      } else if (id === 5) {
        bodyHtml = window.HydraulicV09 ? window.HydraulicV09.markup(this) : '';
      } else {
        bodyHtml = window.CalorimeterV10 ? window.CalorimeterV10.markup(this) : '';
      }

      // Reuse only identical, already-loaded asset instances, never suppress retries after failures.
      const assetKey = id + ':' + (bodyHtml.match(/gltf-model="[^"]+"/g)||[]).join('|');
      const existing = typeof root.querySelectorAll==='function' ? Array.from(root.querySelectorAll('[gltf-model]')) : [];
      if(reuseLoaded && root._webarAssetKey===assetKey && existing.length && existing.every(e=>e.getObject3D?.('mesh'))) return;
      root._webarAssetKey=assetKey;
      root.innerHTML = `
        <a-entity light="type: ambient; color: #ffffff; intensity: 0.8"></a-entity>
        <a-entity light="type: directional; color: #fff8e7; intensity: 0.9" position="1.5 3 2"></a-entity>
        ${id === 1 ? '<a-entity light="type: directional; color: #dce9ff; intensity: 0.65" position="-2 1 3"></a-entity><a-entity light="type: directional; color: #ffffff; intensity: 0.5" position="1 2 -3"></a-entity>' : ''}
        ${bodyHtml.replace(/<a-text\b/g, '<a-text font="./assets/label_atlas/lab-labels.json" font-image="./assets/label_atlas/lab-labels.png" shader="msdf" negate="false"')}
        <!-- Papan Tajuk Persamaan Terapung Di Atas -->
        <a-entity position="0 2.25 0" visible="${id !== 1 && id !== 2}">
          <a-plane width="1.86" height="0.28" material="color: #064e3b; opacity: 0.92; side: double"></a-plane>
          <a-text font="./assets/label_atlas/lab-labels.json" font-image="./assets/label_atlas/lab-labels.png" shader="msdf" negate="false" id="p3d-lbl-top" value="" align="center" color="#ffffff" width="2.25" position="0 0 0.01"></a-text>
        </a-entity>
      `;

      if(window.WebARUAT)window.WebARUAT.watch(root,id);
      if(window.KinematicV06)window.KinematicV06.watch(root,id);
      if(window.LiftV07)window.LiftV07.watch(root,id);
      if(window.CoasterV08)window.CoasterV08.watch(root,id);
      if(window.HydraulicV09)window.HydraulicV09.watch(root,id);
      if(window.CalorimeterV10)window.CalorimeterV10.watch(root,id);
      if (id === 1 && window.applyMicrometerStudio) window.applyMicrometerStudio(root);


    },

    startLoop: function () {
      if (this._running) return;
      this._running = true;
      let last = performance.now();

      const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const target = this.isActive ? 1 : 0;
        const diff = target - this.progress;
        if (this.topicId===1 && this.microLocked) { /* held at contact */ } else if (Math.abs(diff) > 0.001) {
          this.progress += diff * Math.min(1, dt * 3.8);
        } else {
          this.progress = target;
        }
        if (this.isActive) this.animTime += this.topicId===3?dt*.25:dt;
        if(this.topicId===3)this.animTime=Math.min(this.animTime,.8);
        if(this.topicId===4)this.animTime=Math.min(this.animTime,RECT.coaster(this.sliderVal,TOPICS[4].presets[this.presetIdx].friction,0).tEnd);
        if(this.topicId===2)this.animTime=Math.min(this.animTime,this.sliderVal/5);

        const id = this.topicId;
        const p = this.progress;

        if (id === 1) {
          const m=microPose(this);
          const spindle=document.getElementById("t1-spindle"), drum=document.getElementById("t1-drum"), specimen=document.getElementById("t1-specimen");
          if(spindle && spindle.object3D)spindle.object3D.position.x=m.spindleX;
          if(drum && drum.object3D){drum.object3D.position.x=m.thimbleX;drum.object3D.rotation.x=m.rotation;}
          if(specimen && specimen.object3D)specimen.object3D.scale.x=m.specimenScale;
          if (window.updateMicrometerLive) window.updateMicrometerLive(this);
        } else if (id === 2) {
          if(window.KinematicV06)window.KinematicV06.tick(this);
        } else if (id === 3) {
          if(window.LiftV07)window.LiftV07.tick(this);
        } else if (id === 4) {
          if(window.CoasterV08)window.CoasterV08.tick(this);
        } else if (id === 5) {
          if(window.HydraulicV09)window.HydraulicV09.tick(this);
        } else if (id === 6) {
          if(window.CalorimeterV10)window.CalorimeterV10.tick(this);
        }
        // Update live formula and labels at 5Hz, avoid rebuilding controls or resetting sliders.
        if(id!==1 && (this._liveStamp===undefined||now-this._liveStamp>=200)){
          this._liveStamp=now; const c=this.computeState();
          const formula=document.getElementById('formulaBreakdown');
          if(formula && formula.innerHTML!==c.formulaHtml)formula.innerHTML=c.formulaHtml;
          if(id===2&&window.KinematicV06)window.KinematicV06.update(this);
          if(id===3&&window.LiftV07)window.LiftV07.update(this);
          if(id===4&&window.CoasterV08)window.CoasterV08.update(this);
          if(id===5&&window.HydraulicV09)window.HydraulicV09.update(this);
          if(id===6&&window.CalorimeterV10)window.CalorimeterV10.update(this);
          for(const [id,v] of [['p3d-lbl-top',c.lblTop],['p3d-lbl-left',c.lblLeft],['p3d-lbl-right',c.lblRight]]){const e=document.getElementById(id);if(e)e.setAttribute('value',v);}
          {const box=document.getElementById('metricsContainer');if(box){const vals=box.querySelectorAll('.metric-val');c.metrics.forEach((m,i)=>{if(vals[i])vals[i].textContent=m.val;});}}
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  };
})();
