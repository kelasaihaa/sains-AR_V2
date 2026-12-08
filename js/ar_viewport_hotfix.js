/* HF1: app-owned viewport and observable camera state; no AR.js edits. */
(()=>{'use strict';
 const state={cameraInit:false,videoReady:false,error:null,cover:null};window.WebARCameraHF=state;
 let video=null, timer=null, status=null, last='', stream=null, timedOut=false;
 function find(){return document.getElementById('arjs-video');}
 function ready(){return !!(video&&video.readyState>=2&&video.videoWidth>0&&video.videoHeight>0&&!video.paused);}
 function show(msg){if(status){status.textContent=msg||'';status.hidden=!msg;}}
 function fit(){const body=document.body;if(!body?.classList.contains('ar-runtime'))return;const hud=document.querySelector('.hud-top');if(hud)body.style.setProperty('--hf-status-top',Math.ceil(hud.getBoundingClientRect().bottom+7)+'px');
 const w=innerWidth,h=innerHeight;if(!w||!h)return;const v=find();const a=v?.videoWidth&&v?.videoHeight?v.videoWidth/v.videoHeight:4/3;const cw=Math.max(w,h*a),ch=cw/a;const key=[w,h,cw,ch].join(',');if(key!==last){last=key;body.style.setProperty('--ar-cover-w',cw+'px');body.style.setProperty('--ar-cover-h',ch+'px');state.cover={w:cw,h:ch,viewportW:w,viewportH:h};const scene=document.querySelector('a-scene');if(scene?.hasLoaded&&typeof scene.resize==='function')requestAnimationFrame(()=>scene.resize());}
 const scene=document.querySelector('a-scene');if(scene?.renderer){scene.renderer.setClearAlpha(0);if(scene.object3D.background)scene.object3D.background=null;}
 }
 function update(){const next=find();if(next&&next!==video){video=next;video.muted=true;video.playsInline=true;video.addEventListener('loadedmetadata',fit);video.addEventListener('playing',()=>{fit();update();});video.addEventListener('resize',fit);video.play().catch(()=>{});}fit();state.videoReady=ready();if(state.error)return;if(state.videoReady){show('');return;}show(timedOut?'Video kamera belum tersedia. Semak kebenaran kamera atau gunakan butang 3D.':'Menunggu video kamera… Jika diminta, benarkan akses kamera.');}
 window.addEventListener('camera-init',e=>{state.cameraInit=true;stream=e.detail?.stream||null;state.error=null;update();});
 window.addEventListener('arjs-video-loaded',update);window.addEventListener('resize',fit);window.addEventListener('orientationchange',fit);window.visualViewport?.addEventListener('resize',fit);
 window.addEventListener('camera-error',e=>{state.error=e.detail?.error?.name||e.detail?.error?.message||'Camera error';show('');});
 document.addEventListener('DOMContentLoaded',()=>{if(!window.webarCameraSupported)return;status=document.createElement('div');status.id='hfCameraStatus';status.setAttribute('role','status');document.body.append(status);update();timer=setInterval(update,500);setTimeout(()=>{if(!state.videoReady&&!state.error){timedOut=true;update();}},12000);});
 window.addEventListener('pagehide',()=>{clearInterval(timer);(stream||video?.srcObject)?.getTracks?.().forEach(t=>t.stop());});
})();

/* HF2: UI only. Existing controls remain mounted; no physics/marker changes. */
(()=>{'use strict';
 function init(){const hud=document.querySelector('.hud-bottom[data-hf2]'),button=document.getElementById('arHudToggle'),content=document.getElementById('arHudContent');if(!hud||!button||!content)return;
 let open=false;function render(){const en=document.documentElement.lang==='en';button.textContent=open?(en?'Hide controls ▼':'Sorok kawalan ▼'):(en?'Controls ▲':'Kawalan ▲');button.setAttribute('aria-expanded',String(open));hud.dataset.hf2=open?'expanded':'compact';content.hidden=!open;}
 function close(){open=false;render();}
 button.addEventListener('click',()=>{open=!open;render();});
 window.addEventListener('ar-stable-lost',close);document.getElementById('rescanBtn')?.addEventListener('click',close);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
