'use strict';
// Orthographic inverse projection with a depth-tested great-circle route.
// The sphere is rasterized only when the view changes. Overlay rendering is independent.
function globePage(initial='italy'){
 const control=(id,k,title)=>'<button class="circle" id="'+id+'" aria-label="'+title+'" title="'+title+'">'+icon(k)+'</button>';
 pane('Explore in 3D','<div class="globe-layout"><div><div class="globe-stage"><canvas id="globe" width="1000" height="1000" tabindex="0" aria-label="3D globe. Drag or use arrow keys to rotate. Select a country from the list or tap a marker."></canvas></div><div class="globe-controls"><span>Drag to rotate · Tap a pin</span>'+control('less','Minus','Zoom out')+control('more','Plus','Zoom in')+control('center','RotateCcw','Recenter globe')+'</div></div><div class="globe-aside">'+select('country','Study destination',countryNames,'','',initial)+'<div id="earth-country" aria-live="polite"></div></div></div>','wide globe-panel');
 const canvas=$('#globe'),ctx=canvas.getContext('2d'),selectEl=$('.globe-aside select'),details=$('#earth-country');
 const pi=Math.PI,rad=pi/180,turn=pi*2,sz=canvas.width,h=sz/2,home={lat:31.55,lon:74.34};
 const layer=document.createElement('canvas'),lc=layer.getContext('2d'),img=new Image();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let texture,current,lon=0,lat=0,zoom=1,pins=[],point,frame=0,spin,dirty=true,last=0,settled=false;
 const geoVec=(p)=>{let a=p.lat*rad,b=p.lon*rad;return [Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b)]};
 const atHome=geoVec(home),cities=countries.map(c=>({c,v:geoVec(c.geo)}));
 const clamp=(x,l,r)=>Math.max(l,Math.min(r,x));
 function orient(immediate=false){
   const d=current.geo;
   let target=(d.lon+(d.lon>74?-14:14))*rad;
   const dl=Math.atan2(Math.sin(target-lon),Math.cos(target-lon)),dy=(d.lat-5)*rad-lat;
   if(reduce||immediate){lon+=dl;lat+=dy;spin=null}
   else spin={x:lon,y:lat,dl,dy,t:performance.now()};
   dirty=true;wake();
 }
 function choose(c,instant=false){
   current=c;selectEl.value=c.slug;
   details.innerHTML=cover(c.slug,c.caption)+'<div class="row"><h3>'+flag(c)+c.name+'</h3></div>'+tag(c)+'<p class="small">'+c.levels.join(' · ')+'<br>'+safe(c.language)+'<br>Intakes · '+c.intakes.join(' / ')+'</p>'+countryBtn(c,'View study guide');
   zoom=1;orient(instant);
 }
 function surface(quick){
   const dim=quick?374:854,half=dim/2,r=half*.855*zoom;
   layer.width=layer.height=dim;
   const out=lc.createImageData(dim,dim),pixels=out.data;
   const ca=Math.cos(lat),sa=Math.sin(lat),x0=lon/turn+.5;
   const tw=texture?.width,th=texture?.height,buf=texture?.data;
   for(let j=0;j<dim;j++){
     const y=(half-j-.5)/r,r2=1-y*y;if(r2<0)continue;
     const span=r*Math.sqrt(r2),end=Math.min(dim,Math.floor(half+span));
     for(let i=Math.max(0,Math.ceil(half-span));i<end;i++){
       const x=(i+.5-half)/r,z=Math.sqrt(Math.max(0,r2-x*x));
       const index=4*(j*dim+i);
       let red=26,green=99,blue=185;
       if(buf){
         const u=x0+Math.atan2(x,z*ca-y*sa)/turn,
           v=.5-Math.asin(clamp(y*ca+z*sa,-1,1))/pi;
         const px=(Math.floor(u*tw)%tw+tw)%tw,py=Math.min(th-1,Math.floor(v*th)),n=(py*tw+px)*4;
         red=buf[n];green=buf[n+1];blue=buf[n+2];
       }
       const light=.48+.75*Math.max(0,z*.86+y*.34-x*.38),rim=(1-z)**3;
       pixels[index]=red*light+65*rim;pixels[index+1]=green*light+158*rim;
       pixels[index+2]=blue*light+244*rim+8;pixels[index+3]=255;
     }
   }
   lc.putImageData(out,0,0);settled=!quick;
 }
 function overlay(t){
   ctx.clearRect(0,0,sz,sz);
   const r=h*.855*zoom,cl=Math.cos(lon),sl=Math.sin(lon),ca=Math.cos(lat),sa=Math.sin(lat);
   const project=(v,m=1)=>{
     const x=v[0]*cl-v[2]*sl,y=v[1],z=v[0]*sl+v[2]*cl;
     return {x:h+r*x*m,y:h-r*(y*ca-z*sa)*m,z:(z*ca+y*sa)*m}
   };
   const glow=ctx.createRadialGradient(h,h,r*.96,h,h,r*1.16);
   glow.addColorStop(0,'rgba(81,194,255,.72)');glow.addColorStop(.27,'rgba(37,151,255,.32)');glow.addColorStop(1,'rgba(45,142,255,0)');
   ctx.fillStyle=glow;ctx.fillRect(0,0,sz,sz);
   ctx.drawImage(layer,0,0,sz,sz);
   ctx.lineWidth=2;ctx.strokeStyle='#84dcff';ctx.beginPath();ctx.arc(h,h,r,0,turn);ctx.stroke();
   const v=geoVec(current.geo),angle=Math.acos(clamp(v.reduce((s,q,i)=>s+q*atHome[i],0),-1,1));
   function route(a){
     const u=Math.sin((1-a)*angle),w=Math.sin(a*angle);
     return project(atHome.map((q,i)=>(u*q+w*v[i])/Math.sin(angle)),1+.15*Math.sin(a*pi));
   }
   const visible=p=>p.z>0||Math.hypot(p.x-h,p.y-h)>r;
   ctx.strokeStyle='#fff';ctx.lineWidth=3.2;ctx.setLineDash([9,8]);ctx.beginPath();let connected=false;
   for(let step=0;step<=96;step++){
     const p=route(step/96);
     if(!visible(p)){connected=false;continue}
     if(connected)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);connected=true;
   }
   ctx.stroke();ctx.setLineDash([]);
   function dot(x,y,size,col){
     ctx.fillStyle=col;ctx.strokeStyle='#fff';ctx.lineWidth=3.8;ctx.beginPath();ctx.arc(x,y,size,0,turn);ctx.fill();ctx.stroke()
   }
   function label(p,title,offset){
     if(p.z<.04||p.x<0||p.y<0||p.x>sz||p.y>sz)return;
     ctx.font='bold 28px Manrope,Arial';ctx.textAlign='center';ctx.textBaseline='middle';
     const w=ctx.measureText(title).width+38,x=clamp(p.x,w/2+5,sz-w/2-5),y=clamp(p.y+offset,30,sz-30);
     ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(x-w/2,y-24,w,48,24);ctx.fill();ctx.fillStyle='#012647';ctx.fillText(title,x,y+1)
   }
   pins=[];
   for(const city of cities){
     const p=project(city.v);if(p.z<.06)continue;
     pins.push({...p,c:city.c});
     if(city.c!==current)dot(p.x,p.y,8,city.c.status==='planned'?'#6883a8':'#0291EA');
   }
   const a=project(atHome),b=project(v);
   if(a.z>.02){dot(a.x,a.y,11,'#00a77c');label(a,'Lahore',48)}
   if(b.z>.02){dot(b.x,b.y,14,'#E8050C');label(b,current.name,-53)}
   const pos=reduce?.51:(t%6300)/6300,p=route(pos),n=route(pos+.002);
   if(visible(p)&&pos>.035&&pos<.965){
     ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(n.y-p.y,n.x-p.x));ctx.shadowColor='#011a31';ctx.shadowBlur=5;ctx.fillStyle='#fff';
     ctx.fill(new Path2D('M23 0Q19 -5 7 -4L-4 -22H-9L-4 -4L-15 -3L-20 -10H-23L-21 0L-23 10H-20L-15 3L-4 4L-9 22H-4L7 4Q19 5 23 0Z'));ctx.restore();
   }
 }
 function render(t){
   frame=0;if(!canvas.isConnected||!panel.open)return;
   if(spin){
     const a=clamp((t-spin.t)/680,0,1),f=a*a*(3-2*a);
     lon=spin.x+spin.dl*f;lat=spin.y+spin.dy*f;dirty=true;
     if(a===1)spin=null;
   }
   if(dirty||(!point&&!spin&&!settled)){surface(!!point||!!spin);dirty=false;overlay(t);last=t}
   else if(t-last>=33){overlay(t);last=t}
   if(spin||!reduce)wake();
 }
 function wake(){if(!frame)frame=requestAnimationFrame(render)}
 function zoomBy(scale){zoom=clamp(zoom*scale,.8,4.3);dirty=true;wake()}
 selectEl.onchange=()=>choose(bySlug(selectEl.value));
 $('#more').onclick=()=>zoomBy(1.38);$('#less').onclick=()=>zoomBy(1/1.38);
 $('#center').onclick=()=>{zoom=1;orient()};
 canvas.addEventListener('restore',()=>{dirty=true;wake()});
 canvas.onpointerdown=e=>{if(point||e.button!==0)return;canvas.setPointerCapture(e.pointerId);spin=null;point={id:e.pointerId,x:e.clientX,y:e.clientY,lon,lat,dragged:false}};
 canvas.onpointermove=e=>{
   if(!point||point.id!==e.pointerId)return;
   const x=e.clientX-point.x,y=e.clientY-point.y;
   if(Math.hypot(x,y)>4)point.dragged=true;
   if(!point.dragged)return;
   const k=2.8/(canvas.clientWidth*zoom);lon=point.lon-x*k;lat=clamp(point.lat+y*k,-pi/2,pi/2);
   dirty=true;wake()
 };
 canvas.onpointerup=e=>{
   if(!point||point.id!==e.pointerId)return;
   if(!point.dragged){
     const rect=canvas.getBoundingClientRect(),k=sz/rect.width;
     let best=25*k,chosen;
     for(const p of pins){const diff=Math.hypot((e.clientX-rect.left)*k-p.x,(e.clientY-rect.top)*k-p.y);if(diff<best){chosen=p.c;best=diff}}
     if(chosen)choose(chosen);
   }
   point=null;dirty=true;wake()
 };
 canvas.onpointercancel=()=>{point=null;dirty=true;wake()};
 canvas.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key))return;
   e.preventDefault();spin=null;
   if(e.key==='Home'){zoom=1;orient();return}
   if(['+','=','-'].includes(e.key)){zoomBy(e.key==='-'?.75:1.3);return}
   lon+=((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*.24/zoom;
   lat=clamp(lat+((e.key==='ArrowUp')-(e.key==='ArrowDown'))*.24/zoom,-pi/2,pi/2);dirty=true;wake()
 };
 img.onload=()=>{const source=document.createElement('canvas');source.width=img.width;source.height=img.height;const paint=source.getContext('2d');paint.drawImage(img,0,0);texture=paint.getImageData(0,0,img.width,img.height);dirty=true;wake()};
 img.src='assets/earth.webp';choose(bySlug(initial),true);
}

