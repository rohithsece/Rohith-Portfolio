import {loadImage} from '../gl/renderer.js';
export class PortraitClip {
 constructor(){this.ready=false;this.duration=0;this.used=false;}
 async whenReady(){const im=await loadImage('public/personal/rohith.png');this.w=640;this.h=Math.round(640*im.height/im.width);const c=document.createElement('canvas');c.width=this.w*2;c.height=this.h;const x=c.getContext('2d');x.drawImage(im,0,0,this.w,this.h);x.fillStyle='#fff';x.fillRect(this.w,0,this.w,this.h);this.el=c;this.ready=true;return this;}
 async play(){return true;} pause(){} box(){return [0,0,1,1];} seamFade(){return 1;} poll(){if(this.used)return false;this.used=true;return true;}
}
