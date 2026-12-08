/* WEBAR-04.4: instance-owned GLTF resources. Original A-Frame library unchanged. */
(function(){'use strict';
 const A=window.AFRAME, proto=A?.components?.['gltf-model']?.Component?.prototype;
 const stats={loads:0,stale:0,released:0,disposed:0,pending:0,errors:0};
 window.WebARLifecycle={stats,installed:false};
 if(!proto||!proto.update||!proto.remove)return;
 const refs=new WeakMap(), owners=new WeakMap();
 function collect(scene){const out=new Set();scene?.traverse(o=>{if(o.geometry)out.add(o.geometry);for(const m of [].concat(o.material||[])){out.add(m);for(const v of Object.values(m))if(v?.isTexture)out.add(v);}});return out;}
 function retain(items){for(const x of items)refs.set(x,(refs.get(x)||0)+1);}
 function release(items){for(const x of items){const n=(refs.get(x)||1)-1;if(n>0){refs.set(x,n);continue;}refs.delete(x);if(typeof x.dispose==='function'){x.dispose();stats.disposed++;}}}
 function unload(c){const items=owners.get(c);if(c.model){c.el.removeObject3D('mesh');c.model=null;}if(items){owners.delete(c);release(items);stats.released++;}}
 proto.remove=function(){this._webarGeneration=(this._webarGeneration||0)+1;unload(this);};
 proto.update=function(){const c=this,el=c.el,src=c.data;c.remove();const generation=c._webarGeneration;if(!src)return;stats.pending++;
 const current=()=>c._webarGeneration===generation&&el.isConnected&&el.components['gltf-model']===c;
 const fail=e=>{stats.pending--;if(current()){stats.errors++;el.emit('model-error',{format:'gltf',src,message:String(e?.message||e)});}};
 c.ready.then(()=>{if(!current()){stats.pending--;stats.stale++;return;}c.loader.load(src,g=>{stats.pending--;const model=g.scene||g.scenes[0];const items=collect(model);retain(items);if(!current()){release(items);stats.stale++;return;}owners.set(c,items);c.model=model;model.animations=g.animations;el.setObject3D('mesh',model);stats.loads++;el.emit('model-loaded',{format:'gltf',model});},undefined,fail);}).catch(fail);
 };
 // The local atlas stores a single signed-distance field replicated across RGB channels.
 // Use linear sampling to avoid mipmap loss on small floating labels; this texture is A-Frame-owned.
 document.addEventListener('textfontset',e=>{const c=e.target?.components?.text;if(!c||!String(c.data.font).includes('/label_atlas/'))return;const t=c.texture;if(!t)return;t.minFilter=A.THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;});
 window.WebARLifecycle.installed=true;
})();
