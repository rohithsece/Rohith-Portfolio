import {createGL,texture,upload} from '../gl/renderer.js';
import {Universe,TOOLS} from './universe.js';
import {domains} from '../content.js';
export async function initUniverse(){
 const section=document.querySelector('#universe'),canvas=document.querySelector('#universeStage');
 const gl=createGL(canvas);if(!gl){section.classList.add('is-fallback');return null;}
 const scene=new Universe(canvas,gl);await scene.load();const reduced=(matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).get('motion') === 'reduce');
 function domain(i){TOOLS.forEach((name,k)=>{const c=document.createElement('canvas');c.width=512;c.height=220;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.font='500 48px Oswald';ctx.textAlign='center';ctx.textBaseline='middle';const label=domains[i].skills[k%domains[i].skills.length];ctx.fillText(label,256,110,470);const tex=scene.logos[name]?.tex||texture(gl);upload(gl,tex,c);scene.logos[name]={tex,aspect:512/220};});}
 domain(0);section.addEventListener('domainchange',e=>domain(e.detail));
 function resize(){scene.resize(innerWidth,innerHeight,Math.min(devicePixelRatio,1.5));}resize();addEventListener('resize',resize);
 section.addEventListener('pointermove',e=>{if(reduced||window.__motionPaused)return;const r=canvas.getBoundingClientRect();scene.pointer.tx=e.clientX/r.width*2-1;scene.pointer.ty=e.clientY/r.height*2-1;scene.pointer.inside=true;scene.hovered=scene.pick(e.clientX,e.clientY-r.top);});section.addEventListener('pointerleave',()=>scene.pointer.inside=false);
 let visible=false,raf=0,start=0,last=0;function frame(now){if(!visible||document.hidden)return;start ||=now;const r=section.getBoundingClientRect();scene.render((reduced||window.__motionPaused)?12:(now-start)/1000,Math.min(.05,(now-last)/1000||.016),Math.max(0,-r.top/(section.offsetHeight-innerHeight)));last=now;raf=requestAnimationFrame(frame);}
 function run(){cancelAnimationFrame(raf);if(visible&&!document.hidden)raf=requestAnimationFrame(frame);}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;run();},{threshold:0}).observe(section);document.addEventListener('visibilitychange',run);section.addEventListener('domainchange',run);addEventListener('resize',run);window.__uni=scene;return scene;
}
