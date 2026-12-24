import{r as x,s as j,j as e,c as r0,a as m0}from"./index-CLN6z5-m.js";import{u as O,a as J,b as K,_ as n0,C as p0}from"./extends-DR6pPJP8.js";import{M as C,B as L,F as V,D as U,a as d0,L as f0,b as h0,T as s0,c as Q,S as x0,V as H,A as a0,d as G,e as v0,f as i0}from"./three-DG5WcUZL.js";import"./motion-lnFyu4_T.js";const g0=x.forwardRef(({children:t,enabled:s=!0,speed:o=1,rotationIntensity:n=1,floatIntensity:c=1,floatingRange:l=[-.1,.1],autoInvalidate:a=!1,...u},r)=>{const i=x.useRef(null);x.useImperativeHandle(r,()=>i.current,[]);const p=x.useRef(Math.random()*1e4);return O(m=>{var f,d;if(!s||o===0)return;a&&m.invalidate();const v=p.current+m.clock.elapsedTime;i.current.rotation.x=Math.cos(v/4*o)/8*n,i.current.rotation.y=Math.sin(v/4*o)/8*n,i.current.rotation.z=Math.sin(v/4*o)/20*n;let h=Math.sin(v/4*o)/10;h=C.mapLinear(h,-.1,.1,(f=l?.[0])!==null&&f!==void 0?f:-.1,(d=l?.[1])!==null&&d!==void 0?d:.1),i.current.position.y=h*c,i.current.updateMatrix()}),x.createElement("group",u,x.createElement("group",{ref:i,matrixAutoUpdate:!1},t))});function y0(){const t=[],s=[],o=[];function n(u,r,i,p,m=!1){const f=t.length/3;for(let d=0;d<r;d++)for(let v=0;v<i;v++){if(t.push(...p(d,v*2*Math.PI/i)),s.push(u),d===r-1)continue;const h=f+d*i+v,y=f+d*i+(v+1)%i;m?o.push(h,h+i,y,y,h+i,y+i):o.push(h,y,h+i,y,y+i,h+i)}}function c(u,r,i,p,m=32){n(u,p.length,m,(f,d)=>{const[v,h,y]=p[f];return[r+h*Math.cos(d),i+y+h*Math.sin(d),v]})}c(0,0,0,[[-.559,4e-4,-.016],[-.555,.014,-.016],[-.543,.027,-.014],[-.518,.042,-.008],[-.5,.047,-.004],[-.478,.054,.001],[-.447,.058,.002],[-.39,.06,.002],[-.3,.06,.002],[.12,.06,.002],[.254,.059,.003],[.325,.055,.007],[.383,.047,.013],[.45,.033,.022],[.528,.013,.031],[.548,.009,.033],[.549,.001,.033]],48),c(4,0,0,[[.545,.009,.033],[.55,.008,.033],[.551,.001,.033]],16);function l(u,r,i){n(u,i.length,20,(p,m)=>{const[f,d,v,h,y]=i[p],g=.5+.5*Math.cos(m),b=d+g*(v-d),w=y*(Math.sin(m)*(.69-.42*Math.cos(m))+.095*Math.sin(m)**2);return r===0?[w,f,b]:[r*f,h+w,b]},r===1)}l(3,0,[[.036,.232,.525,0,.019],[.071,.304,.524,0,.013],[.201,.424,.532,0,.006],[.221,.446,.532,0,.004],[.224,.454,.529,0,4e-4]]);for(const u of[-1,1]){l(1,u,[[.029,-.132,.163,-.023,.023],[.082,-.1,.157,-.023,.016],[.164,-.052,.155,-.015,.011],[.324,.056,.174,.003,.007],[.448,.136,.203,.029,.0045],[.502,.178,.218,.05,.003],[.526,.198,.232,.067,.0025],[.538,.213,.242,.086,.002],[.545,.234,.249,.115,.0015],[.546,.239,.25,.118,1e-4]]),l(2,u,[[.014,.364,.513,.029,.009],[.07,.397,.514,.04,.007],[.175,.496,.553,.065,.003],[.211,.526,.564,.074,.002],[.214,.533,.565,.075,2e-4]]);const r=u*.185;c(5,r,-.064,[[-.132,.043,0],[-.13,.046,0],[-.12,.0485,0],[-.088,.049,0],[-.036,.047,0],[.006,.04,.001],[.015,.037,.001]]),c(6,r,-.064,[[-.113,.036,0],[-.13,.0385,0],[-.134,.041,0],[-.13,.046,0],[-.12,.0486,0]]),c(4,r,-.064,[[-.114,1e-4,0],[-.114,.037,0],[-.025,.038,0],[.013,.037,.001],[.016,.03,.002],[.016,.001,.002]]),c(6,r,-.064,[[.011,.03,.001],[.027,.028,.001],[.044,.022,.001],[.044,.021,.001]]),c(4,r,-.064,[[.041,.021,.001],[.045,.021,.001],[.045,.01,.001],[.066,5e-4,.001]]),n(2,3,14,(i,p)=>[r+(.009-.002*i)*Math.sin(p),-.046+i*.017,.014+i*.022+.08*Math.cos(p)]);for(const[i,p,m]of[[.117,-.029,.145],[.268,-.013,.16],[.398,.007,.194]])c(2,u*i,p,[[m-.06,.001,0],[m-.022,.005,0],[m+.025,.004,0],[m+.047,1e-4,.002]],10);c(u>0?8:7,u*.543,.114,[[.23,1e-4,0],[.239,.004,0],[.249,.002,0],[.251,1e-4,0]],10)}const a=new L;return a.setAttribute("position",new V(t,3)),a.setAttribute("panel",new V(s,1)),a.setIndex(o),a.computeVertexNormals(),a}const j0=`
 attribute float panel;
 varying float id;
 varying vec3 pt,N,eye;
 void main(){
   id=panel;pt=position;N=normalMatrix*normal;
   vec4 p=modelViewMatrix*vec4(position,1.);
   eye=-p.xyz;gl_Position=projectionMatrix*p;
 }`,M0=`
 varying vec3 pt,N,eye;
 varying float id;
 uniform float time;
 uniform float fade;
 float box(vec2 v,vec2 radius){
   vec2 d=abs(v)-radius;
   float m=max(d.x,d.y);
   return 1.-smoothstep(-.0004,max(.0005,fwidth(m)),m);
 }
 void main(){
   vec3 n=normalize(N),e=normalize(eye);
   vec3 sun=normalize(vec3(-.49,.26,-.83));
   vec3 navy=vec3(.004,.149,.278),red=vec3(.91,.02,.047),sky=vec3(.008,.569,.918);
   vec3 enamel=vec3(.98,.987,1.),ink=vec3(.026,.063,.13);
   float metal=0.;
   float z=pt.z,y=pt.y,x=abs(pt.x);
   if(id<.5){
     float band=y+.007-.40*max(z-.23,0.)+.052*max(-z-.355,0.);
     enamel=mix(navy,enamel,smoothstep(-.003,0.,band));
     if(band<.004&&band>-.002)enamel=sky;
     if(band<-.004&&band>-.009)enamel=red;
     if(z>-.43&&z<.303&&x>.043){
       float w=mod(z+.42,.017)-.0085;
       if(abs(z+.395)>.014&&abs(z-.27)>.011){
         enamel=mix(enamel,ink,box(vec2(w,y-.013),vec2(.0038,.0056)));
       }else if(abs(y-.007)<.022){enamel*=.87;}
     }
     // A small painted wordmark above the forward windows, readable from either side.
     if(y>.024&&y<.05&&z>-.38&&z<-.205){
       vec2 q=vec2(.5+(z+.295)*sign(-pt.x)/.16,(y-.025)/.024);
       float w=abs(abs(abs(q.x-.126)-.049)-.049*q.y);
       float o=length(vec2((q.x-.364)*10.,(q.y-.5)*2.));
       float tt=abs(fract((q.x-.478)/.172)-.5);
       if(q.y>=0.&&q.y<1.){
         if(q.x<.25&&w<.023)enamel=q.x<.071?red:navy;
         if(o<1.&&o>.52)enamel=navy;
         if(q.x>.478&&q.x<.994&&(tt<.127||(q.y>.74&&tt<.443)))enamel=navy;
       }
     }
     if(z<-.46&&z>-.513&&x>.011&&y>.005&&y<.022+(z+.50)*.13)
       enamel=abs(z+.49)<.0016?navy:ink;
   }else if(id<1.5){
     float chord=z-.65*x;
     enamel=vec3(.69,.74,.81)*(1.-.28*(1.-smoothstep(.058,.152,x)));
     if(x>.504)enamel=y>.095?red:navy;
     else if(chord<-.145||chord>.165-.52*x){metal=.5;enamel*=.83;}
     else if(abs(chord-.130+.52*x)<.0015){enamel*=.67;}
   }else if(id<2.5){enamel=vec3(.72,.78,.85);}
   else if(id>2.5&&id<3.5){
     float stripe=z-.59*y;
     enamel=navy;
     if(stripe<.325)enamel=sky;
     if(stripe<.309||y>.203)enamel=red;
     float d=abs(z-(.42+.267*y));
     float mark=abs(abs(d-.022)-.022*clamp((y-.102)/.059,0.,1.));
     if(y>.1&&y<.161&&mark<.0069)enamel=vec3(1.);
   }else if(id>3.5&&id<4.5){enamel=ink*.48;}
   else if(id>4.5&&id<5.5){enamel=z<-.105?sky:navy;}
   else if(id>5.5&&id<6.5){enamel=vec3(.57,.64,.71);metal=1.;}
   float up=smoothstep(-.83,.65,n.y);
   float key=max(dot(n,sun),0.);
   float rim=pow(1.-clamp(abs(dot(n,e)),0.,1.),3.);
   vec3 warm=vec3(1.,.63,.30);
   vec3 h=normalize(e+sun);
   float gloss=pow(max(0.,dot(n,h)),46.);
   float glint=pow(max(0.,dot(n,h)),190.);
   vec3 c=enamel*(mix(vec3(.16,.195,.30),vec3(.80,.845,.93),up)+warm*key*.52);
   c+=warm*((.08+.21*metal)*pow(max(0.,1.-abs(n.y-.24)),8.)+.43*gloss+.55*glint);
   c+=rim*(vec3(.14,.19,.27)+warm*key*.63);
   if(id>6.5)c=(id<7.5?vec3(1.,.04,.02):vec3(.16,1.,.53))+vec3(pow(max(0.,cos(time*5.)),36.));
   vec3 excess=max(vec3(0.),c-.78);
   c=min(c,vec3(.78))+.22*(1.-exp(-4.6*excess));
   gl_FragColor=vec4(c,fade);
 }`;function b0(t,s,o,n,c){const l=1-j(.03,.25,s),a=j(.03,.37,s),u=j(.335,.64,s),r=Math.sin(.74*o),i=Math.sin(1.19*o+.55),p=-.53-.28*r*l-.55*a+1.25*u,m=-.07+.21*Math.cos(.74*o)*l+.46*j(.035,.26,s)-.83*j(.245,.514,s)+.44*j(.49,.65,s),f=.135+.036*i*l+.101*j(.02,.36,s)-.137*u;t.rotation.set(f,p,m,"YXZ"),t.scale.setScalar(n*.612),t.position.set(n*(-.002+l*(.034*r+.011*Math.sin(o*1.53))+.099*a-.137*u),c*(1.54-.57*a)+n*(.021+.029*i*l-.075*a+.22*u),-5.55+.42*Math.cos(.74*o)*l+2.17*j(.025,.435,s)-11.6*j(.431,.68,s))}function w0(){const t=[],s=[];for(const n of[-1,1]){const c=t.length/3;for(let l=0;l<=28;l++){const a=c+l*2;for(const u of[-1,1])t.push(u,n,l/28);l<28&&s.push(a,a+1,a+2,a+2,a+1,a+3)}}const o=new L;return o.setAttribute("position",new V(t,3)),o.setIndex(s),o}const z0=`
 varying vec2 v;
 uniform float arc;
 void main(){
   float a=position.z;
   v=position.xz;
   vec3 q=vec3(position.y*(.185+.042*a)+position.x*(.016+.12*a)+arc*a*a,-.061-.03*a*a,.056+1.72*a);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`,P0=`
 varying vec2 v;
 uniform float fade;
 uniform float time;
 void main(){
   float d=abs(v.x+.068*sin(31.*v.y-time*3.));
   float w=.56*exp(-d*d*11.)+.24*exp(-d*d*3.7);
   float a=w*smoothstep(.005,.105,v.y)*pow(max(1.-v.y,0.),1.52);
   gl_FragColor=vec4(1.,.884,.757,fade*a);
 }`;function k0(){const o=new Uint8Array(131072),n=(r,i)=>{const p=Math.sin(r*53.31+i*97.79)*17039.862;return p-Math.floor(p)},c=C.lerp;function l(r,i){const p=Math.floor(r),m=Math.floor(i),f=j(0,1,r-p),d=j(0,1,i-m);return c(c(n(p,m),n(p+1,m),f),c(n(p,m+1),n(p+1,m+1),f),d)}const a=new Float32Array(256*128);for(let r=0;r<256*128;r++){const i=r%256/256,p=Math.floor(r/256)/128;let m=0;for(let f=1;f<=32;f*=2)m+=(l(i*7*f+4,p*3*f+6)-.5)/Math.pow(f,.79);a[r]=Math.max(0,1-4.8*(i-.5)**2-5.8*(p-.5)**2+.87*m)}for(let r=0;r<256*128;r++){const i=r%256/256,p=Math.floor(r/256)/128,m=a[r],f=j(.01,.16,Math.min(i,p,1-i,1-p)),d=j(.03,.86,p-.29*m+.44*(m-(a[r+256*5-3]||0)));o[r*4]=58+197*d,o[r*4+1]=64+121*d,o[r*4+2]=105+42*d,o[r*4+3]=Math.round(250*f*j(.018,.79,m))}const u=new d0(o,256,128);return u.magFilter=f0,u.minFilter=h0,u.generateMipmaps=!0,u.needsUpdate=!0,u}function A0(){const t=[],s=[],o=[];for(let c=0;c<24;c++){const l=4*c;for(let a=0;a<4;a++)t.push(a%2,Math.floor(a/2),c),o.push(c%3?a%2:1-a%2,Math.floor(a/2));s.push(l,l+1,l+2,l+2,l+1,l+3)}const n=new L;return n.setIndex(s),n.setAttribute("position",new V(t,3)),n.setAttribute("uv",new V(o,2)),n}const S0=`
 uniform float travel,altitude;
 varying vec2 tex;
 varying float weight;
 void main(){
   tex=uv;
   float id=position.z;
   float r=fract(.618*id+.27);
   float distanceToGate=mod((id+.5)*.91-travel,21.84);
   float x=(mod(id,2.)*2.-1.)*(1.+r*4.6);
   float y=altitude-1.32-1.95*fract(id*.38);
   if(mod(id,4.)<2.){x*=1.45;y+=.85;}
   vec2 size=vec2(5.5+r*3.,1.28+.83*fract(.43*id+.3));
   vec3 q=vec3(x,y,-distanceToGate-.58);
   q.xy+=(position.xy-.5)*size;
   weight=.69*smoothstep(.4,3.3,distanceToGate)*(1.-smoothstep(14.,21.6,distanceToGate));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`,I0=`
 uniform sampler2D bank;
 uniform float fade;
 varying vec2 tex;
 varying float weight;
 void main(){
   vec4 c=texture2D(bank,tex);
   gl_FragColor=vec4(c.rgb,c.a*weight*fade);
 }`;function F0({flight:t,height:s,center:o}){const n=x.useRef(null),c=x.useRef(null),l=x.useMemo(()=>{const f=y0(),d=A0(),v=w0(),h=k0();return{geometry:f,cloud:d,trail:v,map:h,uniforms:{time:{value:0},fade:{value:1},arc:{value:0}},air:{travel:{value:0},altitude:{value:0},fade:{value:1},bank:{value:h}}}},[]),{geometry:a,cloud:u,trail:r,map:i,uniforms:p,air:m}=l;return x.useEffect(()=>()=>{a.dispose(),u.dispose(),r.dispose(),i.dispose()},[l]),O(({clock:f})=>{const d=t.progress,v=f.elapsedTime;n.current.visible=d<.658,n.current.visible&&(b0(c.current,d,v,s,o),p.time.value=v,p.arc.value=c.current.rotation.z*.39,p.fade.value=1-j(.566,.656,d),m.travel.value=v*1.17%21.84+24*d,m.altitude.value=o*1.33,m.fade.value=1-j(.49,.65,d))}),e.jsxs("group",{ref:n,name:"flight-scene",children:[e.jsxs("group",{ref:c,name:"airliner",children:[e.jsx("mesh",{name:"wake",geometry:r,renderOrder:-3,frustumCulled:!1,children:e.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:U,forceSinglePass:!0,uniforms:p,vertexShader:z0,fragmentShader:P0,toneMapped:!1})}),e.jsx("mesh",{name:"airframe",geometry:a,renderOrder:-2,children:e.jsx("shaderMaterial",{transparent:!0,depthWrite:!0,side:U,forceSinglePass:!0,uniforms:p,vertexShader:j0,fragmentShader:M0,toneMapped:!1})})]}),e.jsx("mesh",{name:"near-clouds",geometry:u,renderOrder:-1,frustumCulled:!1,children:e.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,uniforms:m,toneMapped:!1,vertexShader:S0,fragmentShader:I0})})]})}const Y=t=>t===Object(t)&&!Array.isArray(t)&&typeof t!="function";function e0(t,s){const o=J(l=>l.gl),n=K(Q,Y(t)?Object.values(t):t);return x.useLayoutEffect(()=>{s?.(n)},[s]),x.useEffect(()=>{if("initTexture"in o){let l=[];Array.isArray(n)?l=n:n instanceof s0?l=[n]:Y(n)&&(l=Object.values(n)),l.forEach(a=>{a instanceof s0&&o.initTexture(a)})}},[o,n]),x.useMemo(()=>{if(Y(t)){const l={};let a=0;for(const u in t)l[u]=n[a++];return l}else return n},[t,n])}e0.preload=t=>K.preload(Q,t);e0.clear=t=>K.clear(Q,t);const o0=[[0,-.064,.06,.3],[0,-.009,.27,.55],[.001,-.004,.61,.97],[.0035,.001,1,1],[.006,.004,.82,1],[.008,.005,.36,.84],[.009,.006,.15,.39],[.012,.007,.48,.15],[.016,.009,.71,.14],[.024,.01,.43,.12],[.029,.008,.24,.11],[.034,.006,.09,.03],[.035,.004,.015,.03],[.037,.003,.04,.65],[.039,.004,.86,1],[.041,.003,.94,1],[.043,.001,.43,1],[.045,-.001,.16,.86],[.046,-.004,.07,.77],[.048,-.011,.14,.76],[.051,-.024,.18,.68],[.056,-.039,.24,.72],[.06,-.052,.46,.92],[.062,-.057,.8,.96],[.064,-.06,1,1],[.066,-.064,.28,.96],[.067,-.067,.07,.27],[.069,-.074,.12,.35],[.071,-.078,1,1],[.072,-.08,.87,1],[.073,-.086,.41,.77],[.073,-.092,.15,.42]];function V0(){const t=new L,s=[],o=[],n=[],c=[],l=[],a=288,u=o0.length;for(let i=0;i<a;i++){const p=2*Math.PI*i/a,m=Math.cos(p),f=Math.sin(p),d=(Math.abs(m)**2.64+Math.abs(f)**2.64)**(-1/2.64),v=m*d,h=f*d;for(let b=0;b<u;b++){const[w,B,S,_]=o0[b];if(s.push(v*(.3775-w)*(1+.016*h),h*(.5-w),B),o.push(S,_,w),b<u-1){const E=i*u+b,I=(i+1)%a*u+b;n.push(E,I,I+1,E,I+1,E+1)}}c.push(v*.306*(1+.016*h),h*.428,-.091,m*80,f*80,-.091);const y=2*i,g=(i+1)%a*2;l.push(y,y+1,g,g,y+1,g+1)}t.setAttribute("position",new V(s,3)),t.setAttribute("aMetal",new V(o,3)),t.setIndex(n),t.computeVertexNormals();const r=new L;return r.setAttribute("position",new V(c,3)),r.setIndex(l),{geometry:t,mask:r}}const _0=`
  attribute vec3 aMetal;
  varying vec3 vMetal,vPos,vNormal;
  void main(){
    vPos=position; vMetal=aMetal;vNormal=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,R0=`
 varying vec3 vMetal,vPos,vNormal;
 uniform vec2 cursor;
 uniform float time;
 float grain(vec2 value){return fract(52.982*fract(dot(value,vec2(.06711,.005837))));}
 void main(){
   float intensity=vMetal.x;
   vec2 n=normalize(vec2(vPos.x*1.32,vPos.y));
   float phase=atan(n.y,n.x)+cursor.x*.16-cursor.y*.12+.025*sin(time*.45);
   float f=sin(phase*2.+.44);
   float env=.76+.23*f+.14*cos(phase*5.+.3);
   float flash=pow(abs(cos(phase+.66)),34.);
   float strip=pow(abs(sin(phase+.17)),65.);
   float inner=step(.046,vMetal.z);
   float highlight=flash+strip*.52;
   vec3 brass=mix(vec3(.49,.266,.112),vec3(1.24,.91,.5),intensity);
   vec3 blue=mix(vec3(.015,.03,.06),vec3(.39,.49,.63),intensity);
   vec3 color=mix(blue,brass,vMetal.y);
   color*=intensity*(env+inner*.48*max(0.,-n.y))+.026;
   float light=max(0.,dot(normalize(vNormal),normalize(vec3(-.72,.65,.45))));
   color+=vec3(1.,.86,.61)*light*.15;
   color+=vec3(1.,.93,.74)*highlight*intensity*(.3+vMetal.y*.5);
   float glow=smoothstep(.056,.074,vMetal.z);
   color+=vec3(.7,.375,.098)*glow*(.11+.37*intensity);
   color+=vec3(.51,.335,.154)*inner*max(0.,-n.y)*.28;
   color+=(grain(gl_FragCoord.xy)-.5)*.038;
   gl_FragColor=vec4(color,1.);
 }`,B0=`
 varying vec2 skyPoint;
 void main(){skyPoint=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,G0=`
 uniform sampler2D sky;
 uniform float fade;
 varying vec2 skyPoint;
 void main(){
  vec2 uv=skyPoint*vec2(.4166,1.)+vec2(.535,.51);
  float radius=length((uv-vec2(.491,.45))*vec2(2.4,1.));
  vec3 glow=vec3(1.,.48,.114)*(.46*exp(-radius*9.)+.49*exp(-radius*30.));
  vec3 c=texture2D(sky,clamp(uv,.002,.998)).rgb;
  vec3 dark=mix(vec3(.002,.005,.018),vec3(.003,.012,.047),step(.5,uv.y));
  c+=glow+vec3(1.,.82,.49)*(1.-smoothstep(.012,.016,radius));
  c=mix(c,dark,smoothstep(.4,.54,abs(uv.y-.5)));
  gl_FragColor=vec4(c,fade);
  #include <colorspace_fragment>
 }`;function T0({flight:t,height:s,center:o,ready:n}){const{geometry:c,mask:l}=x.useMemo(V0,[]),a=x.useRef(null),u=x.useRef(null),r=e0("/assets/horizon.webp");r.colorSpace=x0;const i=x.useMemo(()=>({cursor:{value:new H},time:{value:0}}),[]),p=x.useMemo(()=>({sky:{value:r},fade:{value:1}}),[r]);return x.useEffect(()=>{const m=requestAnimationFrame(n);return()=>cancelAnimationFrame(m)},[n]),x.useEffect(()=>()=>{c.dispose(),l.dispose()},[c,l]),O(({clock:m,camera:f},d)=>{const v=t.progress,h=m.elapsedTime;if(a.current.visible=f.position.z>-.12*s,u.current.visible=v<.677,v>.69)return;const y=1-Math.exp(-6*d);i.cursor.value.lerp(new H(t.px,t.py),y);const g=i.cursor.value;i.time.value=h;const b=1-j(.08,.46,v);a.current.position.y=o+s*.0042*Math.sin(h*.94)*b,a.current.position.x=-s*.006*g.x*b,a.current.rotation.set((-.052*g.y+.008*Math.sin(h*.44))*b,(.081*g.x+.012*Math.sin(h*.6))*b,0),u.current.position.set(0,o*3.6,-26),u.current.scale.setScalar((s*3.6+(4.63-s)*3.6*j(.08,.45,v))*(.99+.64*j(.04,.5,v))),p.fade.value=1-j(.54,.675,v)}),e.jsxs(e.Fragment,{children:[e.jsx(F0,{flight:t,height:s,center:o}),e.jsxs("group",{ref:a,scale:s,position:[0,o,0],children:[e.jsx("mesh",{geometry:l,renderOrder:-7,children:e.jsx("meshBasicMaterial",{colorWrite:!1,side:U})}),e.jsx("mesh",{geometry:c,renderOrder:-4,children:e.jsx("shaderMaterial",{uniforms:i,vertexShader:_0,fragmentShader:R0,side:U,toneMapped:!1})})]}),e.jsxs("mesh",{ref:u,renderOrder:-5,position:[0,o*3.6,-26],children:[e.jsx("planeGeometry",{args:[11,11]}),e.jsx("shaderMaterial",{uniforms:p,vertexShader:B0,fragmentShader:G0,transparent:!0,depthWrite:!1,toneMapped:!1})]})]})}function E0({flight:t}){const s=x.useRef(null),o=x.useMemo(()=>({time:{value:0},fraction:{value:0},opacity:{value:1}}),[]),n=x.useMemo(()=>{const c=[],l=[];for(let u=0;u<164;u++){const r=Math.random()*Math.PI*2,i=1.9+Math.random()*8;c.push(i*Math.cos(r),i*Math.sin(r),Math.random()*4.4+1),l.push(Math.random())}const a=new L;return a.setAttribute("position",new V(c,3)),a.setAttribute("tone",new V(l,1)),a},[]);return O(({clock:c})=>{o.time.value=c.elapsedTime,o.opacity.value=1-j(.2,.41,t.progress),s.current.visible=o.opacity.value>.01}),x.useEffect(()=>()=>n.dispose(),[n]),e.jsx("points",{ref:s,geometry:n,children:e.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,blending:a0,uniforms:o,vertexShader:`
   attribute float tone;varying float a;uniform float time;
   void main(){
    vec3 pos=position;
    pos.y+=.13*sin(time*.4+pos.x);pos.x+=.18*sin(time*.28+tone*16.);
    vec4 p=modelViewMatrix*vec4(pos,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(72.*(.34+tone*tone)/-p.z,2.,20.);
    a=.6+.38*sin(time*1.2+tone*77.);
   }`,fragmentShader:`
    varying float a;uniform float opacity;
    void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.735,.354,opacity*a*(1.-smoothstep(.0,.17,r)+.32*(1.-smoothstep(0.,.5,r))));}
  `})})}function q0(t,s=Math.PI/3){const o=Math.cos(s),n=(1+1e-10)*100,c=[new G,new G,new G],l=new G,a=new G,u=new G,r=new G;function i(h){const y=~~(h.x*n),g=~~(h.y*n),b=~~(h.z*n);return`${y},${g},${b}`}const p=t.index?t.toNonIndexed():t,m=p.attributes.position,f={};for(let h=0,y=m.count/3;h<y;h++){const g=3*h,b=c[0].fromBufferAttribute(m,g+0),w=c[1].fromBufferAttribute(m,g+1),B=c[2].fromBufferAttribute(m,g+2);l.subVectors(B,w),a.subVectors(b,w);const S=new G().crossVectors(l,a).normalize();for(let _=0;_<3;_++){const E=c[_],I=i(E);I in f||(f[I]=[]),f[I].push(S)}}const d=new Float32Array(m.count*3),v=new v0(d,3,!1);for(let h=0,y=m.count/3;h<y;h++){const g=3*h,b=c[0].fromBufferAttribute(m,g+0),w=c[1].fromBufferAttribute(m,g+1),B=c[2].fromBufferAttribute(m,g+2);l.subVectors(B,w),a.subVectors(b,w),u.crossVectors(l,a).normalize();for(let S=0;S<3;S++){const _=c[S],E=i(_),I=f[E];r.set(0,0,0);for(let X=0,u0=I.length;X<u0;X++){const t0=I[X];u.dot(t0)>o&&r.add(t0)}r.normalize(),v.setXYZ(g+S,r.x,r.y,r.z)}}return p.setAttribute("normal",v),p}const F=1e-5;function N0(t,s,o){const n=new i0,c=o-F;return n.absarc(F,F,F,-Math.PI/2,-Math.PI,!0),n.absarc(F,s-c*2,F,Math.PI,Math.PI/2,!0),n.absarc(t-c*2,s-c*2,F,Math.PI/2,0,!0),n.absarc(t-c*2,F,F,0,-Math.PI/2,!0),n}const C0=x.forwardRef(function({args:[s=1,o=1,n=1]=[],radius:c=.05,steps:l=1,smoothness:a=4,bevelSegments:u=4,creaseAngle:r=.4,children:i,...p},m){return x.createElement("mesh",n0({ref:m},p),x.createElement(L0,{args:[s,o,n],radius:c,steps:l,smoothness:a,bevelSegments:u,creaseAngle:r}),i)}),L0=x.forwardRef(function({args:[s=1,o=1,n=1]=[],radius:c=.05,steps:l=1,smoothness:a=4,bevelSegments:u=4,creaseAngle:r=.4,...i},p){const m=x.useMemo(()=>N0(s,o,c),[s,o,c]),f=x.useMemo(()=>({depth:n-c*2,bevelEnabled:!0,bevelSegments:u*2,steps:l,bevelSize:c-F,bevelThickness:c,curveSegments:a}),[n,c,a,u,l]),d=x.useRef(null);return x.useLayoutEffect(()=>{d.current&&(d.current.center(),q0(d.current,r))},[m,f,r]),x.useImperativeHandle(p,()=>d.current),x.createElement("extrudeGeometry",n0({ref:d,args:[m,f]},i))}),T=[0,0,0],R="#f1ba62",P="#fff1d8",A="#113868",Z="#071731",O0="#127e90",D0="#a3332b",W0="#151518";function N({color:t}){return e.jsx("meshStandardMaterial",{color:t,roughness:t===R?.26:.43,metalness:t===R?.47:.07})}function M({dim:t,p:s=T,c:o=R,r:n=T,b:c=.009}){return c>0?e.jsx(C0,{args:t,radius:Math.min(c,Math.min(...t)*.42),smoothness:2,bevelSegments:2,position:s,rotation:n,children:e.jsx(N,{color:o})}):e.jsxs("mesh",{position:s,rotation:n,children:[e.jsx("boxGeometry",{args:t}),e.jsx(N,{color:o})]})}function z({rad:t,height:s,p:o=T,c:n=R,r:c=T,top:l=t,sides:a=24}){return e.jsxs("mesh",{position:o,rotation:c,children:[e.jsx("cylinderGeometry",{args:[l,t,s,a]}),e.jsx(N,{color:n})]})}function k({s:t,p:s=T,c:o=R,r:n=T}){return e.jsxs("mesh",{scale:t,position:s,rotation:n,children:[e.jsx("sphereGeometry",{args:[1,20,12]}),e.jsx(N,{color:o})]})}function q({points:t,depth:s,c:o,p:n=T,r:c=T}){const l=x.useMemo(()=>new i0(t.map(([a,u])=>new H(a,u))),[t]);return e.jsxs("mesh",{position:n,rotation:c,children:[e.jsx("extrudeGeometry",{args:[l,{depth:s,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:2}]}),e.jsx(N,{color:o})]})}function U0(){return e.jsxs("group",{rotation:[.16,-.36,0],children:[[A,D0,O0].map((t,s)=>e.jsxs("group",{position:[0,-.4+s*.158,.02],rotation:[0,s===1?-.42:.04,0],children:[e.jsx(M,{dim:[.99,.15,.68],c:t,b:.03}),e.jsx(M,{dim:[.96,.089,.669],p:[.03,0,.023],c:P}),[-1,1].map(o=>e.jsx(M,{dim:[.012,.137,.68],p:[-.423+o*.023,0,0],b:0},o))]},s)),e.jsxs("group",{position:[0,.165,0],rotation:[.04,.05,-.065],children:[e.jsx(z,{height:.249,rad:.31,top:.34,c:Z}),e.jsx(z,{height:.019,rad:.315,p:[0,-.084,0]}),e.jsx(M,{dim:[.95,.063,.95],p:[0,.124,0],r:[0,.785,0],c:A,b:.022}),e.jsx(M,{dim:[.945,.016,.945],p:[0,.114,0],r:[0,.785,0]}),e.jsx(k,{s:[.048,.026,.048],p:[0,.167,0]}),e.jsx(z,{rad:.013,height:.523,p:[.238,.17,.08],r:[.31,0,-Math.PI/2]}),e.jsx(z,{rad:.014,height:.335,p:[.476,0,.16]}),e.jsx(k,{s:[.034,.045,.034],p:[.476,-.165,.16]}),e.jsx(z,{rad:.054,top:.019,height:.178,p:[.477,-.269,.16]})]})]})}function H0(){return e.jsxs("group",{rotation:[.12,0,0],children:[[-1,1].map(t=>e.jsxs("group",{position:[t*.556,0,-.28],children:[e.jsx(z,{rad:.064,top:.044,height:.88,p:[0,-.035,0],c:P,sides:8}),[-.15,.11,.34].map(s=>e.jsx(z,{rad:.078,height:.043,p:[0,s,0]},s)),e.jsx(z,{rad:.066,height:.18,top:.008,p:[0,.47,0]}),e.jsx(k,{p:[0,.586,0],s:[.022,.04,.022]})]},t)),e.jsxs("group",{rotation:[0,-.52,0],children:[e.jsx(M,{dim:[.767,.83,.767],p:[0,-.041,0],c:W0,b:.01}),e.jsx(M,{dim:[.78,.067,.78],p:[0,.203,0]}),e.jsx(M,{dim:[.778,.011,.778],p:[0,.138,0]}),e.jsx(M,{dim:[.79,.06,.79],p:[0,-.425,0],c:P}),e.jsx(M,{dim:[.155,.326,.023],p:[-.19,-.112,.387]}),e.jsx(M,{dim:[.105,.26,.006],p:[-.19,-.112,.401],c:"#9d6428"}),[-1,0,1].map(t=>e.jsxs("group",{children:[e.jsx(M,{dim:[.113,.048,.01],p:[.254*t,.07,.383],b:0}),e.jsx(M,{dim:[.01,.048,.113],p:[.383,.07,.254*t],b:0})]},t))]})]})}function $0(){return e.jsxs("group",{rotation:[-.19,.81,.075],scale:1.01,children:[e.jsx(k,{s:[.139,.143,.872],c:P}),e.jsx(k,{s:[.128,.116,.319],p:[0,-.01,.567],c:P}),e.jsx(k,{s:[.104,.046,.078],p:[0,.061,.762],c:Z,r:[.19,0,0]}),e.jsx(q,{points:[[-.6,0],[-.86,.405],[-.94,.405],[-.8,-.03]],p:[-.016,.06,0],r:[0,-Math.PI/2,0],depth:.032,c:A}),[-1,1].map(t=>e.jsxs("group",{scale:[t,1,1],children:[e.jsx(q,{points:[[.072,-.26],[.88,.249],[.91,.37],[.8,.38],[.075,.095]],p:[0,.005,0],r:[-Math.PI/2,0,.075],depth:.033,c:P}),e.jsx(q,{points:[[.87,.244],[.906,.303],[.907,.412],[.86,.361]],p:[0,.079,0],r:[-1.05,0,0],depth:.015,c:R}),e.jsx(q,{points:[[.04,.53],[.39,.8],[.39,.875],[.039,.73]],r:[-Math.PI/2,0,0],depth:.022,c:P}),e.jsx(z,{rad:.081,top:.094,height:.277,p:[.366,-.09,.032],r:[Math.PI/2,0,0],c:A}),e.jsx(z,{rad:.095,height:.022,p:[.366,-.09,.17],r:[Math.PI/2,0,0]}),e.jsx(z,{rad:.071,height:.023,p:[.366,-.09,.174],r:[Math.PI/2,0,0],c:Z}),e.jsx(M,{dim:[.045,.133,.112],p:[.365,0,-.032],c:P}),Array.from({length:11},(s,o)=>e.jsx(k,{p:[.131*Math.sqrt(1-((o-5)*.069/.872)**2),.046,(o-5)*.069],s:[.01,.014,.018],c:A},o))]},t))]})}function X0(){return e.jsxs("group",{rotation:[.13,-.19,0],children:[e.jsx(k,{s:[.661,.096,.49],p:[0,-.373,0],c:"#3ac9c4"}),e.jsx(k,{s:[.544,.158,.439],p:[-.04,-.315,.01],c:"#ffcf88"}),e.jsx(z,{p:[-.234,.123,0],rad:.052,top:.029,height:.73,c:"#99552f",r:[0,0,-.215]}),Array.from({length:8},(t,s)=>e.jsxs("group",{position:[-.155,.458,0],rotation:[0,s*.785,.25*Math.sin(s)],children:[e.jsx(k,{s:[.234,.04,.087],p:[.161,-.041,0],r:[0,0,-.356],c:s%2?"#35b77b":"#1b7a56"}),e.jsx(k,{s:[.079,.026,.044],p:[.343,-.138,0],r:[0,0,-.93],c:"#19834e"})]},s)),e.jsxs("group",{position:[.289,-.01,.063],rotation:[0,.19,-.23],children:[e.jsx(z,{height:.567,rad:.012,c:P}),Array.from({length:8},(t,s)=>e.jsxs("mesh",{position:[0,.195,0],children:[e.jsx("cylinderGeometry",{args:[.012,.285,.143,3,1,!1,s*Math.PI/4,Math.PI/4]}),e.jsx(N,{color:s%2?P:"#e9683c"})]},s))]}),e.jsx(k,{s:[.082,.082,.082],p:[.099,-.132,.259],c:"#ed734d"})]})}function Y0(){return e.jsxs("group",{rotation:[.08,-.43,-.127],children:[e.jsxs("group",{position:[.19,.086,-.095],rotation:[0,0,-.24],children:[e.jsx(M,{dim:[.64,.89,.065],c:P,b:.03}),e.jsx(M,{dim:[.64,.094,.076],c:"#3ca3bc",p:[0,.315,0]}),[.2,.14,.08].map((t,s)=>e.jsx(M,{dim:[.52,.022,.08],c:A,p:[0,t,0]},s))]}),e.jsx(M,{dim:[.75,.99,.132],c:A,b:.053}),e.jsx(M,{dim:[.013,.89,.011],p:[-.3,0,.068]}),e.jsx(M,{dim:[.365,.022,.014],p:[.021,.316,.068]}),e.jsx(M,{dim:[.135,.051,.014],p:[.021,-.335,.068]}),[1,.49].map(t=>e.jsxs("mesh",{scale:[t,1,1],position:[.018,.005,.07],children:[e.jsx("torusGeometry",{args:[.199,.014,8,44]}),e.jsx(N,{color:R})]},t)),[-1,0,1].map(t=>e.jsx(M,{dim:[t?.34:.395,.016,.016],p:[.018,t*.092,.075]},t)),e.jsxs("group",{position:[.321,-.203,.174],rotation:[0,.05,.13],children:[e.jsx(q,{points:[[0,-.278],[.183,-.13],[.2,.122],[0,.183],[-.2,.122],[-.183,-.13]],depth:.035,c:R}),e.jsx(M,{dim:[.105,.033,.01],r:[0,0,-.78],p:[-.068,-.048,.041],c:A}),e.jsx(M,{dim:[.205,.033,.011],r:[0,0,.86],p:[.036,-.012,.041],c:A})]})]})}function Z0(){return e.jsxs("group",{rotation:[.16,-.29,0],children:[e.jsx(M,{dim:[1.21,.083,.81],p:[0,-.43,0],c:P}),e.jsx(M,{dim:[1.09,.055,.745],p:[0,-.367,0]}),e.jsx(M,{dim:[1.014,.601,.53],p:[0,-.054,-.078],c:A}),[-2,-1,0,1,2].map(t=>e.jsxs("group",{position:[t*.21,-.048,.253],children:[e.jsx(z,{height:.53,rad:.056,top:.047,c:P,sides:10}),e.jsx(z,{height:.063,rad:.079,top:.056,p:[0,-.259,0]}),e.jsx(z,{height:.066,rad:.059,top:.075,p:[0,.254,0]})]},t)),e.jsx(M,{dim:[1.166,.072,.764],p:[0,.259,0],c:P}),e.jsx(q,{points:[[-.629,.292],[0,.605],[.629,.292]],p:[0,0,-.384],depth:.779,c:R}),e.jsx(q,{points:[[-.46,.329],[0,.548],[.46,.329]],p:[0,0,.396],depth:.008,c:A}),e.jsx(z,{rad:.057,height:.027,p:[0,.412,.416],r:[Math.PI/2,0,0]})]})}const J0=[U0,H0,$0,X0,Y0,Z0],D=40,$=2*Math.tan(D*Math.PI/360),W=10,c0=-8;function l0(t,s,o){const n=$*(c0-t.z)/o;return{x:(t.x-s*.5)*n,y:(o*.5-t.y)*n,z:t.z,unit:n*t.unit/1.6}}function K0({slots:t,flight:s}){const o=x.useRef(new H);return O(({camera:n,size:c},l)=>{const a=n,u=s.progress,r=s.focus,i=c.width,p=c.height,m=o.current,f=1-Math.exp(-7*Math.min(.16,l));m.x+=(s.px-m.x)*f,m.y+=(s.py-m.y)*f;const d=1-j(.12,.46,u),v=j(.69,1,u),h=.226*d+.08*v;if(a.position.set(m.x*h,m.y*h*.69+(p*.5-r0(i,p))*$*W/p*j(.09,.48,u)*(1-j(.54,.9,u)),C.lerp(W,c0,u+(1-u)*j(.58,.9,u))),a.rotation.set(-m.y*.012*d,-m.x*.014*d,-Math.sin(u*Math.PI)*.014),a.fov=D+10*Math.sin(Math.PI*j(.155,.798,u))**2-3.2*r,r>0&&s.index>=0){const y=l0(t[s.index],i,p),g=i<650&&i/p<1.3,b=Math.min(g?p*(p<=715?.177:.206):p*.46,i*(g?.58:.33)),w=y.unit*1.6*p/(b*(2*Math.tan((D-3.2)*Math.PI/360))),B=w*(2*Math.tan((D-3.2)*Math.PI/360)),S=Math.min(.42*i,435),_=g?0:-(S+.065*i)*.5;a.position.x=C.lerp(a.position.x,y.x-_*B/p+.061*m.x,r),a.position.y=C.lerp(a.position.y,y.y-(g?p<=715?.327:.303:.008)*B+.04*m.y,r),a.position.z=C.lerp(a.position.z,y.z+w,r)}a.updateProjectionMatrix()},-2),null}const Q0=x.memo(({index:t})=>{const s=J0[t];return e.jsx(g0,{speed:1.55,rotationIntensity:t===1?0:.12,floatIntensity:1,floatingRange:[-.028,.028],children:e.jsx(s,{})})});function ee({i:t,slot:s,flight:o}){const n=J(p=>p.size),c=x.useRef(null),l=x.useRef(null),a=x.useRef(null),u=x.useRef(0),r=l0(s,n.width,n.height),i=x.useMemo(()=>({level:{value:.45}}),[]);return O(({clock:p,camera:m},f)=>{const d=o.progress,v=o.index===t,h=j(.602+t*.02,.879+t*.019,d)*(v?1:1-j(.06,.4,o.focus));if(c.current.visible=h>.002,!c.current.visible)return;const y=o.hover===t&&o.focus<.01;u.current+=((y?1:0)-u.current)*(1-Math.exp(-f*9));const g=u.current,b=v?o.focus:0;c.current.position.set(r.x,r.y+r.unit*(.09*g+.02*Math.cos(p.elapsedTime*.8+t)),r.z),c.current.scale.setScalar(h*r.unit*(1+.084*g));const w=Math.atan2(m.position.x-r.x,m.position.z-r.z);c.current.rotation.y=w*.9,l.current.rotation.set(.05-g*.14,g*.31+b*.18*Math.sin(p.elapsedTime*.54),-.067*g),a.current.uniforms.level.value=(t===1?.76:.53)+g*.37+.2*b}),e.jsxs("group",{name:"station"+t,ref:c,visible:!1,children:[e.jsxs("mesh",{position:[0,-.025,-.42],children:[e.jsx("planeGeometry",{args:[2.35,2.35]}),e.jsx("shaderMaterial",{ref:a,uniforms:i,transparent:!0,depthWrite:!1,blending:a0,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float level;void main(){float r=length(v-.5);gl_FragColor=vec4(1.,.625,.22,level*pow(1.-smoothstep(.04,.5,r),2.));}"})]}),e.jsx("group",{ref:l,children:e.jsx(Q0,{index:t})}),e.jsxs("group",{position:[0,-.559,0],rotation:[.24,0,0],children:[e.jsxs("mesh",{children:[e.jsx("cylinderGeometry",{args:[.662,.615,.051,64]}),e.jsx("meshStandardMaterial",{color:"#152844",roughness:.23,metalness:.6})]}),e.jsxs("mesh",{position:[0,.029,0],rotation:[-Math.PI/2,0,0],children:[e.jsx("torusGeometry",{args:[.646,.012,6,64]}),e.jsx("meshBasicMaterial",{color:"#ffdc89",toneMapped:!1})]}),e.jsxs("mesh",{position:[0,.029,0],rotation:[-Math.PI/2,0,0],children:[e.jsx("torusGeometry",{args:[.541,.005,6,64]}),e.jsx("meshBasicMaterial",{color:"#c28d47",toneMapped:!1})]}),e.jsxs("mesh",{position:[0,-.021,0],rotation:[-Math.PI/2,0,0],children:[e.jsx("torusGeometry",{args:[.628,.008,6,64]}),e.jsx("meshBasicMaterial",{color:"#e59a3b"})]})]})]})}function te({flight:t,slots:s,onReady:o,onFailure:n}){const{size:c,gl:l}=J(),{width:a,height:u}=c;return x.useEffect(()=>{const r=l.domElement;function i(p){p.preventDefault(),n()}return r.addEventListener("webglcontextlost",i),()=>r.removeEventListener("webglcontextlost",i)},[l,n]),e.jsxs(e.Fragment,{children:[e.jsx(K0,{flight:t,slots:s}),e.jsx("ambientLight",{intensity:1.02}),e.jsx("hemisphereLight",{args:["#fff3d7","#556c91",1.12]}),e.jsx("directionalLight",{position:[1,8,-29],color:"#ffbc5a",intensity:3.48}),e.jsx("directionalLight",{position:[-5,6,4],color:"#fff3df",intensity:2.46}),e.jsx("directionalLight",{position:[5,0,-11],color:"#bbd6ff",intensity:1.3}),e.jsx(T0,{flight:t,ready:o,height:m0(a,u)*$*W/u,center:(u/2-r0(a,u))*$*W/u}),e.jsx(E0,{flight:t}),s.map((r,i)=>e.jsx(ee,{flight:t,slot:r,i},i))]})}function ae(t){return e.jsx("div",{className:"stage","aria-hidden":"true",children:e.jsx(p0,{dpr:[1,1.5],flat:!0,frameloop:t.active?"always":"never",gl:{alpha:!0,antialias:!0,powerPreference:"high-performance"},camera:{position:[0,0,W],near:.022,far:100,fov:D},children:e.jsx(te,{...t})})})}export{K0 as Camera,ee as Station,ae as default};
