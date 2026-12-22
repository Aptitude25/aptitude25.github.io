/* Geography notes – 3D animations (plain canvas, no libraries). Designed by Sivananda Pujari. */
(function(){
const TAU=Math.PI*2,D=Math.PI/180,te=()=>typeof LANG!=='undefined'&&LANG==='te',T=(e,t)=>te()?t:e;
const CH={'g-solar':['solar','seasons','eclipse'],'g-latlong':['globe'],'g-ll':['latlong','globe'],'g-earth3':['latlong','globe','seasons','eclipse'],'g-earth':['solar','latlong','globe','seasons','eclipse'],'g-interior':['interior','waves'],'g-plates':['pangaea','pbglobe','plates','india'],'g-quake':['waves','plates'],'g-mountains':['plates'],'g-volcano':['plates'],'g-ocean':['currents']};
const MODE0={'g-mountains':2,'g-volcano':1,'g-quake':3};
function rot(p,yaw,pitch){let x=p[0],y=p[1],z=p[2],c=Math.cos(yaw),s=Math.sin(yaw);const x1=x*c+z*s,z1=-x*s+z*c;c=Math.cos(pitch);s=Math.sin(pitch);return [x1,y*c-z1*s,y*s+z1*c]}
const stars=[];for(let i=0;i<160;i++)stars.push([Math.random(),Math.random(),Math.random()*1.2+.2]);
function bg(g,st){g.fillStyle='#040714';g.fillRect(0,0,st.W,st.H);g.fillStyle='#fff';stars.forEach(s=>{g.globalAlpha=.25+.5*s[2]/1.4;g.fillRect(s[0]*st.W,s[1]*st.H,s[2],s[2])});g.globalAlpha=1}
function label(g,x,y,s,col,sz,al){g.font=`600 ${sz||12}px "Noto Sans Telugu","Poppins",sans-serif`;g.textAlign=al||'left';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.65)';g.strokeText(s,x,y);g.fillStyle=col||'#fff';g.fillText(s,x,y)}
function wrap(g,t,w){const out=[];String(t).split('\n').forEach(par=>{let line='';par.split(' ').forEach(wd=>{const tt=line?line+' '+wd:wd;if(line&&g.measureText(tt).width>w){out.push(line);line=wd}else line=tt});out.push(line)});return out}
function info(g,st,lines){const sz=st.W<420?11.5:12.5;g.font=`600 ${sz}px "Noto Sans Telugu","Poppins",sans-serif`;g.textAlign='left';let y=17;lines.forEach(l=>wrap(g,l[0],st.W-62).forEach(t=>{g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(t,10,y);g.fillStyle=l[1]||'#ffe9a8';g.fillText(t,10,y);y+=sz+3.5}))}
function ball(g,x,y,r,col,lx,ly){const gr=g.createRadialGradient(x+lx*r*.5,y+ly*r*.5,r*.1,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(.25,col);gr.addColorStop(1,'#0a0a12');g.fillStyle=gr;g.beginPath();g.arc(x,y,Math.max(r,.8),0,TAU);g.fill()}
/* ---------- 1. Solar system ---------- */
const PL=[['Mercury','బుధుడు',1.0,.9,'#b9ada0',.24],['Venus','శుక్రుడు',1.45,1.5,'#e8c27a',.62],['Earth','భూమి',2.0,1.6,'#3b82f6',1],['Mars','అంగారకుడు',2.6,1.1,'#d2603a',1.88],['Jupiter','బృహస్పతి',3.9,3.7,'#d9b38c',11.86],['Saturn','శని',5.1,3.1,'#e6cf8f',29.46],['Uranus','యురేనస్',6.2,2.3,'#8fd8e0',84],['Neptune','నెప్ట్యూన్',7.2,2.2,'#4f6bd8',165]];
const AST=[];for(let i=0;i<220;i++)AST.push([3.05+Math.random()*.5,Math.random()*TAU,(Math.random()-.5)*.08]);
function solar(g,st){bg(g,st);const S=Math.min(st.W,st.H*1.6)/16*st.zoom,cx=st.W/2,cy=st.H/2,cam=26;
  const P=p=>{const r=rot(p,st.yaw,st.pitch),f=cam/(cam-r[2]);return [cx+r[0]*S*f,cy-r[1]*S*f,r[2],f]};
  g.lineWidth=1;PL.forEach(p=>{g.strokeStyle='rgba(150,170,220,.28)';g.beginPath();for(let i=0;i<=72;i++){const a=i/72*TAU,q=P([p[2]*Math.cos(a),0,p[2]*Math.sin(a)]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()});
  g.fillStyle='rgba(200,190,170,.6)';AST.forEach(a=>{const an=a[1]+st.t*.35,q=P([a[0]*Math.cos(an),a[2],a[0]*Math.sin(an)]);g.fillRect(q[0],q[1],1.2,1.2)});
  const items=[{z:P([0,0,0])[2],d:()=>{const q=P([0,0,0]),r=.55*S*q[3];const gl=g.createRadialGradient(q[0],q[1],r*.2,q[0],q[1],r*2.4);gl.addColorStop(0,'rgba(255,220,120,.9)');gl.addColorStop(1,'rgba(255,160,40,0)');g.fillStyle=gl;g.beginPath();g.arc(q[0],q[1],r*2.4,0,TAU);g.fill();g.fillStyle='#ffd45c';g.beginPath();g.arc(q[0],q[1],r,0,TAU);g.fill();label(g,q[0],q[1]+r+14,T('Sun','సూర్యుడు'),'#ffd45c',12,'center')}}];
  PL.forEach((p,i)=>{const an=st.t*TAU/(6*p[5])+i*1.3,pos=[p[2]*Math.cos(an),0,p[2]*Math.sin(an)],q=P(pos);
    items.push({z:q[2],d:()=>{const r=p[3]*.06*S*q[3],sp=P([0,0,0]),dx=sp[0]-q[0],dy=sp[1]-q[1],dl=Math.hypot(dx,dy)||1;
      if(p[0]==='Saturn'){g.strokeStyle='rgba(230,210,160,.8)';g.lineWidth=Math.max(1,r*.25);g.beginPath();g.ellipse(q[0],q[1],r*2.1,r*2.1*Math.abs(Math.sin(st.pitch))+r*.15,0,0,TAU);g.stroke()}
      ball(g,q[0],q[1],r,p[4],dx/dl,dy/dl);if(st.lab)label(g,q[0]+r+4,q[1]-r-2,`${i+1}. ${te()?p[1]:p[0]}`,i===2?'#9fd0ff':'#fff',11.5)}})});
  items.sort((a,b)=>a.z-b.z).forEach(it=>it.d());
  info(g,st,[[T('Order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune','సూర్యుని నుండి క్రమం: బుధ, శుక్ర, భూమి, అంగారక, బృహస్పతి, శని, యురేనస్, నెప్ట్యూన్')],[T('Asteroid belt between Mars and Jupiter. Sizes and distances not to scale.','అంగారక–బృహస్పతి మధ్య గ్రహశకలాల పట్టీ. పరిమాణాలు, దూరాలు స్కేలు ప్రకారం కాదు.'),'#b9c4dd']])}
/* ---------- helpers for spheres with day/night ---------- */
function dayNight(g,x,y,R,d){/* d = sun direction in camera space (unit) */const phi=Math.atan2(-d[1],d[0]);g.save();g.translate(x,y);g.rotate(phi);g.fillStyle='rgba(0,0,20,.72)';g.beginPath();g.arc(0,0,R,0,TAU);g.fill();
  g.fillStyle='rgba(255,250,220,.0)';g.globalCompositeOperation='destination-out';g.beginPath();g.arc(0,0,R+.5,-Math.PI/2,Math.PI/2);const e=Math.abs(d[2])*R;if(d[2]>=0)g.ellipse(0,0,Math.max(e,.01),R+.5,0,Math.PI/2,3*Math.PI/2,false);else g.ellipse(0,0,Math.max(e,.01),R+.5,0,Math.PI/2,-Math.PI/2,true);g.fillStyle='#000';g.fill();g.restore();g.globalCompositeOperation='source-over'}
/* ---------- 2. Seasons ---------- */
function seasons(g,st){bg(g,st);const S=Math.min(st.W,st.H*1.5)/9.5*st.zoom,cx=st.W/2,cy=st.H/2+8,cam=20,R=3.4,tilt=23.5*D;
  const P=p=>{const r=rot(p,st.yaw,st.pitch),f=cam/(cam-r[2]);return [cx+r[0]*S*f,cy-r[1]*S*f,r[2],f]};
  g.strokeStyle='rgba(150,170,220,.4)';g.lineWidth=1.2;g.beginPath();for(let i=0;i<=96;i++){const a=i/96*TAU,q=P([R*Math.cos(a),0,R*.92*Math.sin(a)]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke();
  const M=[[0,T('22 Dec – Winter solstice (north)','డిసెంబర్ 22 – శీతాకాల ఆయనాంతం')],[Math.PI/2,T('21 Mar – Equinox','మార్చి 21 – విషవత్తు')],[Math.PI,T('21 Jun – Summer solstice (north)','జూన్ 21 – వేసవి ఆయనాంతం')],[3*Math.PI/2,T('23 Sep – Equinox','సెప్టెంబర్ 23 – విషవత్తు')]];
  const a=(st.t*TAU/14)%TAU,ep=[R*Math.cos(a),0,R*.92*Math.sin(a)],eq=P(ep),sq=P([0,0,0]);
  const items=[{z:sq[2],d:()=>{const r=.6*S*sq[3];const gl=g.createRadialGradient(sq[0],sq[1],r*.2,sq[0],sq[1],r*2.2);gl.addColorStop(0,'rgba(255,220,120,.9)');gl.addColorStop(1,'rgba(255,160,40,0)');g.fillStyle=gl;g.beginPath();g.arc(sq[0],sq[1],r*2.2,0,TAU);g.fill();g.fillStyle='#ffd45c';g.beginPath();g.arc(sq[0],sq[1],r,0,TAU);g.fill()}}];
  M.forEach(m=>{const q=P([R*Math.cos(m[0]),0,R*.92*Math.sin(m[0])]);items.push({z:q[2]-.01,d:()=>{g.fillStyle='rgba(255,233,168,.9)';g.beginPath();g.arc(q[0],q[1],3,0,TAU);g.fill();label(g,q[0],q[1]+(q[1]>cy?18:-10),m[1],'#ffe9a8',11,'center')}})});
  items.push({z:eq[2],d:()=>{const Re=.62*S*eq[3],ax=[Math.sin(tilt),Math.cos(tilt),0],sun=[-ep[0],-ep[1],-ep[2]],sl=Math.hypot(...sun),sd=rot(sun.map(v=>v/sl),st.yaw,st.pitch);
    const gr=g.createRadialGradient(eq[0]-Re*.3,eq[1]-Re*.3,Re*.1,eq[0],eq[1],Re);gr.addColorStop(0,'#7fb6ff');gr.addColorStop(1,'#1b4fa0');g.fillStyle=gr;g.beginPath();g.arc(eq[0],eq[1],Re,0,TAU);g.fill();
    /* latitude circles on tilted Earth */const circ=(lat,col,dash)=>{const b1=[Math.cos(tilt),-Math.sin(tilt),0],b2=[0,0,1];g.strokeStyle=col;g.lineWidth=1.4;g.setLineDash(dash||[]);g.beginPath();let pen=false;
      for(let i=0;i<=72;i++){const t=i/72*TAU,v=[0,1,2].map(k=>Math.cos(lat)*(Math.cos(t)*b1[k]+Math.sin(t)*b2[k])+Math.sin(lat)*ax[k]),r=rot(v,st.yaw,st.pitch);if(r[2]<0){pen=false;continue}const X=eq[0]+r[0]*Re,Y=eq[1]-r[1]*Re;pen?g.lineTo(X,Y):g.moveTo(X,Y);pen=true}g.stroke();g.setLineDash([])};
    circ(0,'#ff5252');circ(23.5*D,'#ffb74d',[4,3]);circ(-23.5*D,'#ffb74d',[4,3]);circ(66.5*D,'#81d4fa',[3,3]);circ(-66.5*D,'#81d4fa',[3,3]);
    dayNight(g,eq[0],eq[1],Re,sd);
    const an=rot(ax,st.yaw,st.pitch);g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(eq[0]-an[0]*Re*1.45,eq[1]+an[1]*Re*1.45);g.lineTo(eq[0]+an[0]*Re*1.45,eq[1]-an[1]*Re*1.45);g.stroke();label(g,eq[0]+an[0]*Re*1.5,eq[1]-an[1]*Re*1.5-2,'N','#fff',11,'center')}});
  items.sort((x,y)=>x.z-y.z).forEach(it=>it.d());
  const north=Math.cos(a)<-.3?T('Northern hemisphere tilted TOWARDS the Sun → summer in India','ఉత్తరార్ధగోళం సూర్యుని వైపు వంగింది → భారత్‌లో వేసవి'):Math.cos(a)>.3?T('Northern hemisphere tilted AWAY from the Sun → winter in India','ఉత్తరార్ధగోళం సూర్యునికి దూరంగా వంగింది → భారత్‌లో శీతాకాలం'):T('Sun overhead near the Equator → equal day and night','సూర్యుడు భూమధ్యరేఖపై → పగలు-రాత్రి సమానం');
  info(g,st,[[T('Axis always tilted 23½° and pointing the same way (to the Pole Star)','అక్షం ఎల్లప్పుడూ 23½° వంగి, ఒకే దిశలో (ధ్రువనక్షత్రం వైపు)')],[north,'#9fe0a8'],[T('Red = Equator, orange = Tropics, blue = Polar circles','ఎరుపు = భూమధ్యరేఖ, నారింజ = కర్కట/మకర రేఖలు, నీలం = ధ్రువ వలయాలు'),'#b9c4dd']])}
/* ---------- 3. Eclipses ---------- */
function eclipse(g,st){bg(g,st);const W=st.W,H=st.H,s=Math.min(W/11,H/6)*st.zoom,cy=H/2+10,sx=W*.12,ex=W*.66,cam=14;
  const m=(st.t*TAU/10)%TAU,mr=2.0,P=p=>{const r=rot(p,0,st.pitch*.8),f=cam/(cam-r[2]);return [ex+r[0]*s*f,cy-r[1]*s*f,r[2],f]};
  const gl=g.createRadialGradient(sx,cy,10,sx,cy,s*2.6);gl.addColorStop(0,'rgba(255,215,110,1)');gl.addColorStop(.45,'rgba(255,190,60,.9)');gl.addColorStop(1,'rgba(255,150,30,0)');g.fillStyle=gl;g.beginPath();g.arc(sx,cy,s*2.6,0,TAU);g.fill();label(g,sx,cy+s*1.6,T('Sun','సూర్యుడు'),'#ffd45c',13,'center');
  const Re=s*.55;/* Earth umbra */g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.moveTo(ex,cy-Re);g.lineTo(ex+s*4.2,cy);g.lineTo(ex,cy+Re);g.fill();
  g.strokeStyle='rgba(160,180,230,.35)';g.lineWidth=1;g.beginPath();for(let i=0;i<=72;i++){const q=P([mr*Math.cos(i/72*TAU),0,mr*Math.sin(i/72*TAU)]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke();
  const mq=P([mr*Math.cos(m),0,mr*Math.sin(m)]),Rm=s*.2*mq[3],ang=((m%TAU)+TAU)%TAU,solar=Math.abs(ang-Math.PI)<.16,lunar=ang<.16||ang>TAU-.16;
  const drawEarth=()=>{const gr=g.createRadialGradient(ex-Re*.5,cy-Re*.3,Re*.1,ex,cy,Re);gr.addColorStop(0,'#9cc8ff');gr.addColorStop(1,'#123a7a');g.fillStyle=gr;g.beginPath();g.arc(ex,cy,Re,0,TAU);g.fill();g.fillStyle='rgba(0,0,25,.65)';g.beginPath();g.arc(ex,cy,Re,-Math.PI/2,Math.PI/2);g.fill();label(g,ex,cy+Re+16,T('Earth','భూమి'),'#9fd0ff',12,'center');if(solar){g.fillStyle='rgba(0,0,0,.85)';g.beginPath();g.arc(ex-Re*.85,cy,Re*.18,0,TAU);g.fill()}};
  const drawMoon=()=>{if(solar){g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.moveTo(mq[0],mq[1]-Rm);g.lineTo(ex-Re*.85,mq[1]);g.lineTo(mq[0],mq[1]+Rm);g.fill()}g.fillStyle=lunar?'#c0392b':'#d8d8d8';g.beginPath();g.arc(mq[0],mq[1],Rm,0,TAU);g.fill();if(!lunar){g.fillStyle='rgba(0,0,20,.7)';g.beginPath();g.arc(mq[0],mq[1],Rm,-Math.PI/2,Math.PI/2);g.fill()}label(g,mq[0],mq[1]-Rm-6,T('Moon','చంద్రుడు'),'#eee',11,'center')};
  if(mq[2]<0){drawMoon();drawEarth()}else{drawEarth();drawMoon()}
  const st1=solar?[T('SOLAR ECLIPSE – Moon between Sun and Earth (New moon / Amavasya)','సూర్యగ్రహణం – సూర్య, భూమిల మధ్య చంద్రుడు (అమావాస్య)'),'#ffd45c']:lunar?[T('LUNAR ECLIPSE – Earth between Sun and Moon (Full moon / Pournami) – Blood moon','చంద్రగ్రహణం – సూర్య, చంద్రుల మధ్య భూమి (పౌర్ణమి) – బ్లడ్ మూన్'),'#ff8a80']:[ang>Math.PI*.5&&ang<Math.PI*1.5?T('Moon moving towards New moon','అమావాస్య వైపు చంద్రుడు'):T('Moon moving towards Full moon','పౌర్ణమి వైపు చంద్రుడు'),'#ffe9a8'];
  info(g,st,[st1,[T('Sun, Moon and Earth in one line = Syzygy. Moon\'s orbit is tilted ~5°, so eclipses do not happen every month.','సూర్య, చంద్ర, భూమి ఒకే రేఖలో = సిజిజీ. చంద్ర కక్ష్య ~5° వంగి ఉండటంతో ప్రతి నెలా గ్రహణం రాదు.'),'#b9c4dd']])}
/* ---------- 4. Globe ---------- */
let LAND=null;function land(){if(LAND||!window.GNW)return LAND;LAND=GNW.land.map(r=>r.split(' ').map(p=>{const[x,y]=p.split(',').map(Number);return [84-y*360/380,x*360/380-180]}));return LAND}
function sph(lat,lon){lat*=D;lon*=D;return [Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)]}
function globeBase(g,st,R,cx,cy,yaw){const gr=g.createRadialGradient(cx-R*.35,cy-R*.35,R*.1,cx,cy,R);gr.addColorStop(0,'#3d8fe0');gr.addColorStop(1,'#0b2d63');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
  const L=land();if(L){g.fillStyle='#d9c79b';g.strokeStyle='#8a7550';g.lineWidth=.6;L.forEach(ring=>{let vis=0;const pts=ring.map(([la,lo])=>{const r=rot(sph(la,lo),yaw,st.pitch);if(r[2]>0)vis++;let x=r[0],y=r[1];if(r[2]<=0){const n=Math.hypot(x,y)||1;x/=n;y/=n}return [cx+x*R,cy-y*R]});if(!vis)return;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke()})}}
function gline(g,st,R,cx,cy,yaw,f,col,w,dash,lab){g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();let pen=false,lp=null;for(let i=0;i<=180;i++){const p=f(i/180),r=rot(sph(p[0],p[1]),yaw,st.pitch);if(r[2]<0){pen=false;continue}const X=cx+r[0]*R,Y=cy-r[1]*R;pen?g.lineTo(X,Y):g.moveTo(X,Y);pen=true;if(r[2]>.55&&!lp)lp=[X,Y]}g.stroke();g.setLineDash([]);if(lab&&lp)label(g,lp[0]+4,lp[1]-4,lab,col,11)}
function globe(g,st){bg(g,st);const R=Math.min(st.W,st.H)*.42*st.zoom,cx=st.W/2,cy=st.H/2,yaw=st.yaw+st.t*.25;globeBase(g,st,R,cx,cy,yaw);
  for(let la=-60;la<=60;la+=30)if(la)gline(g,st,R,cx,cy,yaw,u=>[la,-180+360*u],'rgba(255,255,255,.25)',.7);
  for(let lo=-180;lo<180;lo+=30)gline(g,st,R,cx,cy,yaw,u=>[-90+180*u,lo],'rgba(255,255,255,.25)',.7);
  gline(g,st,R,cx,cy,yaw,u=>[0,-180+360*u],'#ff5252',2.2,0,T('Equator 0°','భూమధ్యరేఖ 0°'));
  gline(g,st,R,cx,cy,yaw,u=>[23.5,-180+360*u],'#ffb74d',1.6,[5,4],T('Tropic of Cancer 23½°N','కర్కటరేఖ 23½°ఉ'));
  gline(g,st,R,cx,cy,yaw,u=>[-23.5,-180+360*u],'#ffb74d',1.6,[5,4],T('Tropic of Capricorn 23½°S','మకరరేఖ 23½°ద'));
  gline(g,st,R,cx,cy,yaw,u=>[66.5,-180+360*u],'#81d4fa',1.4,[4,4],T('Arctic Circle','ఆర్కిటిక్ వలయం'));
  gline(g,st,R,cx,cy,yaw,u=>[-66.5,-180+360*u],'#81d4fa',1.4,[4,4],T('Antarctic Circle','అంటార్కిటిక్ వలయం'));
  gline(g,st,R,cx,cy,yaw,u=>[-90+180*u,0],'#69f0ae',2,0,T('Greenwich 0°','గ్రీనిచ్ 0°'));
  gline(g,st,R,cx,cy,yaw,u=>[-90+180*u,82.5],'#ce93d8',2,0,T('IST 82½°E','IST 82½°తూ'));
  gline(g,st,R,cx,cy,yaw,u=>[-90+180*u,180],'#eeeeee',1.6,[6,4],T('Date line 180°','దినరేఖ 180°'));
  info(g,st,[[T('Drag to turn the globe. 1° longitude = 4 minutes; 15° = 1 hour.','గ్లోబ్ తిప్పడానికి లాగండి. 1° రేఖాంశం = 4 నిమిషాలు; 15° = 1 గంట.')]])}
/* ---------- 5. India's journey ---------- */
let INDIA=null;function india(){if(INDIA||!window.HNG)return INDIA;INDIA=[];HNG.in.forEach(a=>a.slice(1).forEach(r=>INDIA.push(r.split(' ').map(p=>{const[x,y]=p.split(',').map(Number);return [38-y/10,60+x/10]}))));return INDIA}
function indiaTrip(g,st){bg(g,st);const R=Math.min(st.W,st.H)*.43*st.zoom,cx=st.W/2,cy=st.H/2,yaw=st.yaw-80*D,u=Math.min(1,(st.t%16)/13),k=1-u;globeBase(g,st,R,cx,cy,yaw);
  const I=india();if(I){const fill=(dl,dlo,c,s)=>{g.fillStyle=c;g.strokeStyle=s;g.lineWidth=.6;I.forEach(ring=>{let vis=0;const pts=ring.map(([la,lo])=>{const r=rot(sph(la+dl,lo+dlo),yaw,st.pitch);if(r[2]>0)vis++;let x=r[0],y=r[1];if(r[2]<=0){const n=Math.hypot(x,y)||1;x/=n;y/=n}return [cx+x*R,cy-y*R]});if(!vis)return;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();if(s)g.stroke()})};
    fill(0,0,'#1d4f95',null);const e=Math.pow(k,1.2);fill(-52*e,-12*e,'#ff9f43','#b35400');
    if(u>.62&&u<.99){g.fillStyle='rgba(255,60,40,.85)';const r=rot(sph(19-52*e,76-12*e),yaw,st.pitch);if(r[2]>0){g.beginPath();g.arc(cx+r[0]*R,cy-r[1]*R,6,0,TAU);g.fill()}}}
  const ma=Math.round(135*k),msg=ma>90?T('India breaks away from Gondwana (Y-shaped rift) and moves north','ఇండియా గోండ్వానా నుండి విడిపోయి ఉత్తరానికి కదులుతోంది'):ma>55?T('Crosses the Réunion hotspot → lava floods → Deccan Traps / black soil','రీయూనియన్ హాట్‌స్పాట్ మీదుగా → లావా → దక్కన్ ట్రాప్స్ / నల్లరేగడి నేల'):ma>3?T('Hits Asia, closes the Tethys Sea → Himalayas and Tibet rise','ఆసియాను ఢీకొని టెథిస్ మూసుకుపోయింది → హిమాలయాలు, టిబెట్'):T('Today – India still moves north ~5 cm a year','నేడు – ఇండియా ఇంకా ఏటా ~5 సెం.మీ ఉత్తరానికి కదులుతోంది');
  info(g,st,[[T(`≈ ${ma} million years ago`,`≈ ${ma} మిలియన్ సంవత్సరాల క్రితం`),'#ffd45c'],[msg,'#ffe9a8'],[T('Orange = Indian plate; positions are a simplified sketch','నారింజ = ఇండియా పలక; స్థానాలు సరళీకృత రేఖాచిత్రం'),'#b9c4dd']])}
/* ---------- 6. Earth's interior (3D cutaway) ---------- */
const LAY=[[1,.965,'#8d6e63','Crust (5–70 km)','పటలం (5–70 కి.మీ)'],[.965,.89,'#e67e22','Upper mantle (to ~700 km)','ఎగువ ప్రావారం (~700 కి.మీ)'],[.89,.545,'#d35400','Lower mantle (to 2,900 km)','దిగువ ప్రావారం (2,900 కి.మీ)'],[.545,.19,'#f1c40f','Outer core – liquid (to 5,150 km)','బాహ్య కేంద్రం – ద్రవం (5,150 కి.మీ)'],[.19,0,'#fff3b0','Inner core – solid (6,371 km)','అంతర్ కేంద్రం – ఘనం (6,371 కి.మీ)']];
function interior(g,st){bg(g,st);const R=Math.min(st.W,st.H)*.4*st.zoom,cx=st.W*.42,cy=st.H/2+6,yaw=.75+Math.sin(st.t*.4)*.35+st.yaw,pitch=Math.max(.15,Math.min(.7,st.pitch));
  const gr=g.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);gr.addColorStop(0,'#6fb3ff');gr.addColorStop(.7,'#2d6cc0');gr.addColorStop(1,'#123a7a');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
  const P=v=>{const r=rot(v,yaw,pitch);return [cx+r[0]*R,cy-r[1]*R,r[2]]};
  const faces=[a=>[0,Math.sin(a),Math.cos(a)],a=>[Math.cos(a),Math.sin(a),0],a=>[Math.cos(a),0,Math.sin(a)]].map(f=>({f,z:P(f(Math.PI/4).map(v=>v*.5))[2]})).sort((a,b)=>a.z-b.z);
  faces.forEach(F=>LAY.forEach(l=>{g.fillStyle=l[2];g.beginPath();const o=P([0,0,0]);g.moveTo(o[0],o[1]);for(let i=0;i<=24;i++){const v=F.f(i/24*Math.PI/2).map(x=>x*l[0]),q=P(v);g.lineTo(q[0],q[1])}g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=.6;g.stroke()}));
  const lx=cx+R*1.08;LAY.forEach((l,i)=>{const q=P(faces[2].f(Math.PI/4).map(v=>v*(l[0]+l[1])/2)),y=cy-R*.75+i*R*.38;g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(lx-4,y-4);g.stroke();g.fillStyle=l[2];g.fillRect(lx-2,y-12,9,9);label(g,lx+10,y-3,te()?l[4]:l[3],'#fff',11.5)});
  info(g,st,[[T('Discontinuities: Conrad – Moho – Repetti – Gutenberg – Lehmann','విచ్ఛిన్నతలు: కాన్రాడ్ – మోహో – రెపెట్టి – గుటెన్‌బర్గ్ – లెహ్మాన్')],[T('Crust thickness is enlarged so it can be seen','పటలం కనిపించేందుకు మందం పెంచి చూపాం'),'#b9c4dd']])}
/* ---------- 7. Seismic waves and shadow zone ---------- */
function waves(g,st){bg(g,st);const R=Math.min(st.W*.9,st.H*1.6)*.36*st.zoom,cx=st.W/2,cy=st.H/2+12,rc=R*.545,ric=R*.19,L=(st.t%7)/5;
  g.fillStyle='#8d6e63';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();g.fillStyle='#d35400';g.beginPath();g.arc(cx,cy,R*.97,0,TAU);g.fill();g.fillStyle='#f1c40f';g.beginPath();g.arc(cx,cy,rc,0,TAU);g.fill();g.fillStyle='#fff3b0';g.beginPath();g.arc(cx,cy,ric,0,TAU);g.fill();
  const arc=(a0,a1,col)=>{g.strokeStyle=col;g.lineWidth=7;g.beginPath();g.arc(cx,cy,R+5,a0,a1);g.stroke()};const up=-Math.PI/2;
  arc(up+105*D,up+145*D,'rgba(255,82,82,.9)');arc(up-145*D,up-105*D,'rgba(255,82,82,.9)');arc(up+145*D,up+215*D,'rgba(105,240,174,.9)');
  const fx=cx,fy=cy-R*.97;for(let i=-75;i<=75;i+=10){const th=(90+i)*D,dx=Math.cos(th),dy=Math.sin(th);
    /* chord from focus; closest approach to centre */const tc=((cx-fx)*dx+(cy-fy)*dy),px=fx+dx*tc,py=fy+dy*tc,dmin=Math.hypot(px-cx,py-cy),len=2*tc,show=L*len*1.15;
    const seg=(col,stop)=>{g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();g.moveTo(fx,fy);const e=Math.min(show,stop);g.lineTo(fx+dx*e,fy+dy*e);g.stroke()};
    if(dmin>rc){seg('rgba(129,212,250,.95)',len);seg('rgba(255,171,64,.85)',len)}else{const hit=tc-Math.sqrt(rc*rc-dmin*dmin);seg('rgba(255,171,64,.9)',hit);seg('rgba(129,212,250,.95)',hit);
      if(show>hit){const bx=fx+dx*hit,by=fy+dy*hit,ang=Math.atan2(dy,dx)+(i<0?-1:1)*-0.35,ex=cx+(cx-bx)*.15*0,e2=Math.min(show-hit,R*1.6);g.strokeStyle='rgba(129,212,250,.95)';g.beginPath();g.moveTo(bx,by);const qx=bx+Math.cos(ang)*e2,qy=by+Math.sin(ang)*e2,dd=Math.hypot(qx-cx,qy-cy);const s2=dd>R?R/dd:1;g.lineTo(cx+(qx-cx)*s2,cy+(qy-cy)*s2);g.stroke()}}}
  g.fillStyle='#ff1744';g.beginPath();g.arc(fx,fy,5,0,TAU);g.fill();label(g,fx,fy-9,T('Focus','నాభి'),'#fff',11,'center');
  label(g,cx+R*.75,cy-R*.15,T('P shadow zone 105°–145°','P ఛాయా మండలం 105°–145°'),'#ff8a80',11);label(g,cx,cy+R+22,T('No S-waves beyond 105° (outer core is liquid)','105° దాటి S-తరంగాలు లేవు (బాహ్య కేంద్రం ద్రవం)'),'#69f0ae',11,'center');
  info(g,st,[[T('Blue = P-waves (pass through liquid), Orange = S-waves (stop at the liquid outer core)','నీలం = P-తరంగాలు (ద్రవంలో కూడా), నారింజ = S-తరంగాలు (ద్రవ బాహ్య కేంద్రం వద్ద ఆగుతాయి)')]])}
/* ---------- 8. Plate boundaries as 3D blocks ---------- */
function plates(g,st){g.fillStyle='#bfe0ff';g.fillRect(0,0,st.W,st.H);const s=Math.min(st.W/8.6,st.H/6.4)*st.zoom,c=Math.cos(30*D),sn=Math.sin(30*D),ox=st.W/2,oy=st.H*.36;
  const I=(x,y,z)=>[ox+(x-z)*c*s,oy+(x+z)*sn*s-y*s];const poly=(pts,col,str)=>{g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>{const q=I(...p);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fill();g.strokeStyle=str||'rgba(0,0,0,.35)';g.lineWidth=1;g.stroke()};
  const shade=(h,f)=>{const n=parseInt(h.slice(1),16);let r=(n>>16)*f,gg=(n>>8&255)*f,b=(n&255)*f;return `rgb(${r|0},${gg|0},${b|0})`};
  const box=(x0,x1,y0,y1,z0,z1,col)=>{poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],col);poly([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],shade(col,.72));poly([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],shade(col,.86))};
  const arrow=(x,y,z,dir,col)=>{const a=I(x,y,z),b=I(x+dir*.7,y,z);g.strokeStyle=col||'#c62828';g.lineWidth=3;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();const an=Math.atan2(b[1]-a[1],b[0]-a[0]);g.fillStyle=col||'#c62828';g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(b[0]-9*Math.cos(an-.5),b[1]-9*Math.sin(an-.5));g.lineTo(b[0]-9*Math.cos(an+.5),b[1]-9*Math.sin(an+.5));g.fill()};
  const ph=(st.t%6)/6,m=st.mode,Z0=-1.2,Z1=1.2,Lb=3.2;box(-Lb,Lb,-1.6,-.9,Z0,Z1,'#c0392b');
  let title,lines;
  if(m===0){const gap=.08+.42*ph;box(-Lb,-gap,-.9,0,Z0,Z1,'#2c5f9e');box(gap,Lb,-.9,0,Z0,Z1,'#2c5f9e');poly([[-gap,-.9,Z0],[gap,-.9,Z0],[gap*.4,.05,Z0],[-gap*.4,.05,Z0]],'#ff5722','#bf360c');poly([[-gap,-.9,Z1],[gap,-.9,Z1],[gap*.4,.05,Z1],[-gap*.4,.05,Z1]],'#ff7043','#bf360c');poly([[-gap*.4,.05,Z0],[gap*.4,.05,Z0],[gap*.4,.05,Z1],[-gap*.4,.05,Z1]],'#ffab40','#bf360c');
    for(let x=-Lb+.3;x<-gap;x+=.5)poly([[x,0,Z0],[x+.04,0,Z0],[x+.04,0,Z1],[x,0,Z1]],'rgba(255,255,255,.25)','rgba(0,0,0,0)');arrow(-1.6,.15,0,-1);arrow(1.6,.15,0,1);
    title=T('Divergent (constructive) – plates move apart','అపసరణ (నిర్మాణాత్మక) – పలకలు దూరంగా');lines=T('Magma rises → new crust → mid-ocean ridge / rift valley (Mid-Atlantic Ridge, East African Rift)','మాగ్మా పైకి → కొత్త పటలం → మధ్య సముద్ర రిడ్జ్ / పగులు లోయ (మధ్య అట్లాంటిక్, తూర్పు ఆఫ్రికా)')}
  else if(m===1){const off=ph*.5;box(.2,Lb,-.9,.55,Z0,Z1,'#8d6e63');poly([[.2,-.9-0,Z1],[.2-.0,-.5,Z1],[2.0,-1.55,Z1],[2.0,-1.9,Z1]],'#244f86');box(-Lb,.2,-.75,-.15,Z0,Z1,'#2c5f9e');poly([[.2,-.15,Z1],[.2,-.75,Z1],[2.0,-1.9,Z1],[2.0,-1.3,Z1]],'#1e4677');
    for(let x=-Lb+off;x<.2;x+=.5)poly([[x,-.15,Z0],[x+.05,-.15,Z0],[x+.05,-.15,Z1],[x,-.15,Z1]],'rgba(255,255,255,.35)','rgba(0,0,0,0)');
    const v=[[1.0,.55,0]];poly([[.7,.55,-.3],[1.3,.55,-.3],[1.0,1.3,0]],'#6d4c41');poly([[1.3,.55,-.3],[1.3,.55,.3],[1.0,1.3,0]],'#5d4037');poly([[.7,.55,.3],[1.3,.55,.3],[1.0,1.3,0]],'#795548');
    for(let k=0;k<3;k++){const q=I(1.0,1.35+((ph+k/3)%1)*.9,0);g.fillStyle=`rgba(90,90,90,${.7-((ph+k/3)%1)*.6})`;g.beginPath();g.arc(q[0]+k*4,q[1],6+((ph+k/3)%1)*10,0,TAU);g.fill()}
    const tq=I(.2,-.15,Z1);label(g,tq[0]-8,tq[1]+16,T('Trench','అగాధం'),'#0d2b55',12,'end');arrow(-1.8,0,0,1);
    title=T('Convergent: ocean plate under continent (subduction)','అభిసరణ: ఖండం కిందికి సముద్ర పలక (సబ్‌డక్షన్)');lines=T('Deep trench + volcanoes + fold mountains (Andes, Peru–Chile trench). Ocean–ocean → island arcs (Japan).','లోతైన అగాధం + అగ్నిపర్వతాలు + ముడత పర్వతాలు (ఆండీస్). సముద్ర–సముద్ర → దీవుల చాపాలు (జపాన్).')}
  else if(m===2){const h=.15+1.2*ph,gap=.5*(1-ph);box(-Lb,-.6-gap*.3,-.9,.3,Z0,Z1,'#8d6e63');box(.6+gap*.3,Lb,-.9,.3,Z0,Z1,'#a1887f');
    poly([[-.6-gap*.3,.3,Z0],[.6+gap*.3,.3,Z0],[0,.3+h,Z0+.2]],'#6d4c41');poly([[-.6-gap*.3,.3,Z0],[0,.3+h,Z0+.2],[0,.3+h,Z1-.2],[-.6-gap*.3,.3,Z1]],'#8d6e63');poly([[.6+gap*.3,.3,Z0],[0,.3+h,Z0+.2],[0,.3+h,Z1-.2],[.6+gap*.3,.3,Z1]],'#5d4037');poly([[0,.3+h,Z1-.2],[-.12,.3+h*.82,Z1-.2],[.12,.3+h*.82,Z1-.2]],'#fff','#fff');
    arrow(-2.4,.4,0,1);arrow(2.4,.4,0,-1);title=T('Convergent: continent hits continent','అభిసరణ: ఖండం–ఖండం ఢీ');lines=T('Too light to sink → rocks fold up → young fold mountains (Himalayas, Alps). Tethys Sea closed.','మునగలేవు → శిలలు ముడతలు → నవీన ముడత పర్వతాలు (హిమాలయాలు, ఆల్ప్స్). టెథిస్ మూసుకుపోయింది.')}
  else{const sh=(ph-.5)*.8;box(-Lb+sh,Lb+sh,-.9,0,0,Z1,'#43a047');box(-Lb-sh,Lb-sh,-.9,0,Z0,0,'#66bb6a');
    for(let x=-3;x<=3;x+=1){poly([[x+sh,0,.02],[x+sh+.06,0,.02],[x+sh+.06,0,Z1],[x+sh,0,Z1]],'rgba(255,255,255,.4)','rgba(0,0,0,0)');poly([[x-sh,0,Z0],[x-sh+.06,0,Z0],[x-sh+.06,0,-.02],[x-sh,0,-.02]],'rgba(255,255,255,.4)','rgba(0,0,0,0)')}
    if(Math.abs(Math.sin(st.t*5))>.85){const q=I(0,0,0);g.fillStyle='#ffeb3b';g.beginPath();for(let k=0;k<10;k++){const a=k/10*TAU,r=k%2?6:14;g.lineTo(q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r)}g.fill()}
    arrow(-.5,.15,.6,1,'#1b5e20');arrow(.5,.15,-.6,-1,'#1b5e20');title=T('Transform (conservative) – plates slide past','సమాంతర (సంరక్షక) – పలకలు పక్కపక్కనే జారతాయి');lines=T('No crust made or destroyed; faults and earthquakes (San Andreas Fault, USA)','పటలం ఏర్పడదు, నశించదు; భ్రంశాలు, భూకంపాలు (శాన్ ఆండ్రియాస్, USA)')}
  g.font='600 12px "Noto Sans Telugu","Poppins",sans-serif';const L1=wrap(g,title,st.W-20);g.font='600 11px "Noto Sans Telugu","Poppins",sans-serif';const L2=wrap(g,lines,st.W-20),bh=L1.length*15+L2.length*14+10;
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,st.H-bh,st.W,bh);let yy=st.H-bh+15;L1.forEach(t=>{label(g,10,yy,t,'#ffe082',12);yy+=15});L2.forEach(t=>{label(g,10,yy,t,'#fff',11);yy+=14})}
/* ---------- 9. Pangaea to today (real continent outlines moved on the globe; simplified reconstruction) ---------- */
const PGC={NA:'#ef9a9a',SA:'#a5d6a7',EU:'#ffcc80',AF:'#fff59d',AR:'#ce93d8',IN:'#ff8a65',AU:'#81d4fa',AN:'#eeeeee'};
const PGN={NA:['N. America','ఉ. అమెరికా'],SA:['S. America','ద. అమెరికా'],EU:['Eurasia','యూరేషియా'],AF:['Africa','ఆఫ్రికా'],AR:['Arabia','అరేబియా'],IN:['India','ఇండియా'],AU:['Australia','ఆస్ట్రేలియా'],AN:['Antarctica','అంటార్కిటికా']};
const PGS=[[250,'Pangaea – one super-continent, Panthalassa ocean around it','పాంజియా – ఒకే మహాఖండం, చుట్టూ పెంథాలస్సా'],[200,'Pangaea splits: Laurasia (north) and Gondwana (south), Tethys Sea between','లారేషియా (ఉత్తరం), గోండ్వానా (దక్షిణం) – మధ్యలో టెథిస్'],[150,'North Atlantic opens; Gondwana starts breaking','ఉత్తర అట్లాంటిక్ ఏర్పడుతోంది; గోండ్వానా విడిపోతోంది'],[90,'South Atlantic wide; India breaks free and races north','దక్షిణ అట్లాంటిక్ విస్తరణ; ఇండియా ఉత్తరానికి వేగంగా'],[50,'India hits Asia → Himalayas; Australia leaves Antarctica','ఇండియా ఆసియాను ఢీ → హిమాలయాలు; ఆస్ట్రేలియా విడిపోయింది'],[0,'Today – plates still move a few cm a year','నేడు – పలకలు ఏటా కొన్ని సెం.మీ కదులుతున్నాయి']];
/* per stage: [lat, lon, spin°] of each plate's centre (stage 5 = today, filled from data) */
const PGP={AF:[[-12,8,-8],[-10,10,-6],[-8,13,-4],[-5,15,-2],[0,18,0]],AR:null,SA:[[-19,-31,-56],[-19,-33,-54],[-20,-35,-46],[-20,-44,-24],[-17,-52,-8]],
 NA:[[25,-42,-30],[28,-46,-27],[35,-58,-21],[44,-76,-14],[48,-92,-6]],EU:[[48,28,-22],[48,32,-18],[48,40,-14],[48,55,-8],[50,72,-3]],IN:[[-34,46,62],[-32,50,58],[-30,57,50],[-20,64,30],[6,74,12]],
 AU:[[-50,95,52],[-50,98,48],[-50,106,40],[-50,112,30],[-38,124,12]],AN:[[-64,28,30],[-65,30,28],[-67,34,22],[-72,38,12],[-80,35,5]]};
let PGD=null;
function pgData(t){if(PGD||!window.GNC||(!window.HNG&&t<4))return PGD;const ARB=['Saudi Arabia','Yemen','Oman','United Arab Emirates','Qatar','Kuwait','Jordan'],IND=['Pakistan','Nepal','Bhutan','Bangladesh','Sri Lanka'],AUS=['Australia','Papua New Guinea','New Zealand'];
  const P={};const add=(k,ring)=>{(P[k]=P[k]||{r:[]}).r.push(ring)};
  GNC.forEach(c=>{const nm=c[0];let k=null;if(nm==='India')return;if(ARB.includes(nm))k='AR';else if(IND.includes(nm))k='IN';else if(AUS.includes(nm))k='AU';else k={na:'NA',sa:'SA',eu:'EU',as:'EU',af:'AF',an:'AN'}[c[1]];if(!k)return;
    c[6].forEach(r=>{const out=[];for(let i=0;i<r.length;i+=2)out.push(sph(r[i+1]/10,r[i]/10));add(k,out)})});
  if(window.HNG)HNG.in.forEach(a=>a.slice(1).forEach(r=>add('IN',r.split(' ').map(p=>{const[x,y]=p.split(',').map(Number);return sph(38-y/10,60+x/10)}))));
  for(const k in P){let s=[0,0,0];P[k].r.forEach(r=>r.forEach(v=>{s[0]+=v[0];s[1]+=v[1];s[2]+=v[2]}));const n=Math.hypot(...s);P[k].c=s.map(v=>v/n);const la=Math.asin(P[k].c[1])/D,lo=Math.atan2(P[k].c[0],P[k].c[2])/D;P[k].now=[la,lo,0]}
  PGD=P;return P}
function rodr(v,ax,an){const c=Math.cos(an),s=Math.sin(an),d=ax[0]*v[0]+ax[1]*v[1]+ax[2]*v[2];return [v[0]*c+(ax[1]*v[2]-ax[2]*v[1])*s+ax[0]*d*(1-c),v[1]*c+(ax[2]*v[0]-ax[0]*v[2])*s+ax[1]*d*(1-c),v[2]*c+(ax[0]*v[1]-ax[1]*v[0])*s+ax[2]*d*(1-c)]}
function pgXf(c0,p){const c1=sph(p[0],p[1]);let ax=[c0[1]*c1[2]-c0[2]*c1[1],c0[2]*c1[0]-c0[0]*c1[2],c0[0]*c1[1]-c0[1]*c1[0]];const sn=Math.hypot(...ax),cs=c0[0]*c1[0]+c0[1]*c1[1]+c0[2]*c1[2],an=Math.atan2(sn,cs);ax=sn>1e-9?ax.map(v=>v/sn):[0,1,0];const sp=p[2]*D;return v=>rodr(rodr(v,ax,an),c1,sp)}
function pangaea(g,st){bg(g,st);const R=Math.min(st.W,st.H)*.43*st.zoom,cx=st.W/2,cy=st.H/2+10,yaw=st.yaw,P=pgData(st.t);
  const gr=g.createRadialGradient(cx-R*.35,cy-R*.35,R*.1,cx,cy,R);gr.addColorStop(0,'#3d8fe0');gr.addColorStop(1,'#0b2d63');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
  if(st.pv==null)st.pv=0;if(st.play){st.pg=(st.pg==null?st.pv:st.pg)+((st.speed||1)*.016)/3.5;st.pv=st.pg%6.6}else{st.pg=null;const d=st.mode-st.pv;st.pv+=Math.sign(d)*Math.min(Math.abs(d),.03*(st.speed||1))}const pos=Math.min(5,st.pv);const si=Math.min(5,Math.floor(Math.min(pos,5))),fr=Math.min(1,Math.max(0,pos-si)),s2=Math.min(5,si+1);
  const ease=fr<.25?0:fr>.85?1:(fr-.25)/.6;
  if(!P){info(g,st,[['…']]);return}
  const labs=[];for(const k in P){const pk=k==='AR'?'AF':k,src=P[pk],A=si===5?src.now:PGP[pk][si],B=s2===5?src.now:PGP[pk][s2];let dl=B[1]-A[1];if(dl>180)dl-=360;if(dl<-180)dl+=360;const p=[A[0]+(B[0]-A[0])*ease,A[1]+dl*ease,A[2]+(B[2]-A[2])*ease];
    const xf=si===5&&s2===5?(v=>v):pgXf(src.c,p);g.fillStyle=PGC[k];g.strokeStyle='rgba(60,40,20,.55)';g.lineWidth=.6;
    P[k].r.forEach(ring=>{let vis=0;const pts=ring.map(v=>{const r=rot(xf(v),yaw,st.pitch);if(r[2]>0)vis++;let x=r[0],y=r[1];if(r[2]<=0){const n=Math.hypot(x,y)||1;x/=n;y/=n}return [cx+x*R,cy-y*R]});if(!vis)return;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();g.stroke()});
    const cc=rot(xf(P[k].c),yaw,st.pitch);if(cc[2]>.15)labs.push([cx+cc[0]*R,cy-cc[1]*R,PGN[k][te()?1:0]])}
  labs.forEach(l=>label(g,l[0],l[1],l[2],'#fff',11.5,'center'));
  const S=PGS[ease>.5?s2:si];info(g,st,[[T(`Stage ${(ease>.5?s2:si)+1}/6 · ≈ ${S[0]} million years ago`,`దశ ${(ease>.5?s2:si)+1}/6 · ≈ ${S[0]} మిలియన్ సంవత్సరాల క్రితం`),'#ffd45c'],[T(S[1],S[2]),'#ffe9a8'],[T('Real continent outlines; positions are a simplified reconstruction. Tap a stage or Play.','నిజమైన ఖండ రూపాలు; స్థానాలు సరళీకృత పునర్నిర్మాణం. దశను తాకండి లేదా ఆడించండి.'),'#b9c4dd']])}

function pbGlobe(g,st){bg(g,st);const R=Math.min(st.W,st.H)*.42*st.zoom,cx=st.W/2,cy=st.H/2+8,yaw=st.yaw+st.t*.2;globeBase(g,st,R,cx,cy,yaw);
  if(window.GNPB){const pc={d:'#ff5252',c:'#40c4ff',t:'#69f0ae'};GNPB.forEach(l=>{g.strokeStyle=pc[l[0]];g.lineWidth=2.2;g.beginPath();let pen=false;for(let i=1;i<l.length;i+=2){const r=rot(sph(l[i+1]/10,l[i]/10),yaw,st.pitch);if(r[2]<0){pen=false;continue}const X=cx+r[0]*R,Y=cy-r[1]*R;pen?g.lineTo(X,Y):g.moveTo(X,Y);pen=true}g.stroke()});
    (window.GNPL||[]).forEach(p=>{const r=rot(sph(p[3],p[2]),yaw,st.pitch);if(r[2]>.3)label(g,cx+r[0]*R,cy-r[1]*R,te()?p[1]:p[0],'#fff',10.5,'center')})}
  info(g,st,[[T('Red = divergent (ridges, rifts) · Blue = convergent (subduction, collision) · Green = transform','ఎరుపు = అపసరణ · నీలం = అభిసరణ · ఆకుపచ్చ = సమాంతర')],[T('Data: Bird (2002) PB2002 plate model','ఆధారం: బర్డ్ (2002) PB2002'),'#b9c4dd']])}
/* ---------- Ocean currents – cause and effect ---------- */
const CUR=[
 ['Gulf Stream','గల్ఫ్ స్ట్రీమ్',1,[[25,-80],[32,-78],[38,-70],[42,-55],[48,-35],[55,-15],[62,0],[68,12]],['NW Europe – Britain, Norway','వాయవ్య ఐరోపా – బ్రిటన్, నార్వే'],['Westerlies carry the warm, moist air to Europe → mild winters, rain all year, Norway’s ports stay ice-free.','పశ్చిమ పవనాలు వెచ్చని తేమ గాలిని ఐరోపాకు తెస్తాయి → తేలికపాటి చలికాలం, ఏడాదంతా వర్షం, నార్వే రేవులు గడ్డకట్టవు.']],
 ['Kuroshio','కురోషియో',1,[[15,125],[22,124],[28,128],[33,135],[36,142],[38,155]],['Japan – south and east coast','జపాన్ – దక్షిణ, తూర్పు తీరం'],['Warm water keeps south Japan warm and humid with heavy rain; meets cold Oyashio → fog and rich fishing.','వెచ్చని నీరు దక్షిణ జపాన్‌ను వెచ్చగా, తేమగా ఉంచి భారీ వర్షం ఇస్తుంది; శీతల ఒయాషియోను కలిసి → పొగమంచు, సంపన్న చేపల వేట.']],
 ['Brazil','బ్రెజిల్',1,[[-8,-34],[-15,-38],[-23,-41],[-30,-47],[-38,-54]],['East coast of Brazil','బ్రెజిల్ తూర్పు తీరం'],['SE trade winds blow over the warm water onto the coast → rain, humid coastal forests (Atlantic forest).','ఆగ్నేయ వ్యాపార పవనాలు వెచ్చని నీటిపై నుండి తీరానికి → వర్షం, తేమ తీర అడవులు.']],
 ['East Australian','తూర్పు ఆస్ట్రేలియా',1,[[-12,152],[-20,154],[-28,154],[-35,152],[-40,155]],['East Australia – Queensland, NSW','తూర్పు ఆస్ట్రేలియా – క్వీన్స్‌లాండ్'],['Onshore trade winds bring moisture → rain and rainforests on the east coast; warm water helps the Great Barrier Reef.','తీరం వైపు వ్యాపార పవనాలు తేమ తెస్తాయి → తూర్పు తీరంలో వర్షం, వర్షారణ్యాలు; వెచ్చని నీరు గ్రేట్ బారియర్ రీఫ్‌కు మేలు.']],
 ['Agulhas','అగుల్హాస్',1,[[-10,42],[-20,38],[-28,33],[-34,26],[-37,20]],['SE Africa – Mozambique, Durban','ఆగ్నేయ ఆఫ్రికా – మొజాంబిక్, డర్బన్'],['Warm, moist air gives the south-east African coast rain and green, humid land – unlike the dry west coast.','వెచ్చని తేమ గాలి ఆగ్నేయ ఆఫ్రికా తీరానికి వర్షం, పచ్చదనం ఇస్తుంది – పొడి పశ్చిమ తీరానికి భిన్నంగా.']],
 ['Humboldt (Peru)','హంబోల్ట్ (పెరూ)',0,[[-50,-76],[-40,-75],[-30,-72],[-18,-72],[-8,-80],[-3,-83]],['Atacama Desert – Chile, Peru','అటకామా ఎడారి – చిలీ, పెరూ'],['Coldest effect: Atacama, the driest hot desert; coastal fog (camanchaca); upwelling gives the world’s richest anchovy fishing. El Niño warms it.','అటకామా – అత్యంత పొడి ఎడారి; తీర పొగమంచు (కామంచాకా); ఉపరితలానికి వచ్చే నీరు సంపన్న ఆంకోవీ చేపల వేట. ఎల్ నినో దీనిని వేడెక్కిస్తుంది.']],
 ['Benguela','బెంగ్వెలా',0,[[-34,17],[-28,14],[-22,12],[-15,11],[-8,10]],['Namib Desert – Namibia (Skeleton Coast)','నమీబ్ ఎడారి – నమీబియా (స్కెలిటన్ తీరం)'],['Cold water → sinking dry air → Namib desert; thick fog wrecks ships on the Skeleton Coast; rich fishing.','శీతల నీరు → కిందకు దిగే పొడి గాలి → నమీబ్ ఎడారి; దట్టమైన పొగమంచు – స్కెలిటన్ తీరంలో ఓడలు చిక్కుకుంటాయి; సంపన్న చేపల వేట.']],
 ['California','కాలిఫోర్నియా',0,[[48,-126],[40,-125],[33,-120],[25,-115],[18,-108]],['Sonoran & Mojave deserts, Baja California','సొనోరన్, మొజావే ఎడారులు, బాజా కాలిఫోర్నియా'],['Cool coast, summer fog at San Francisco, dry Baja California and Sonoran desert.','చల్లని తీరం, శాన్ ఫ్రాన్సిస్కోలో వేసవి పొగమంచు, పొడి బాజా కాలిఫోర్నియా, సొనోరన్ ఎడారి.']],
 ['Canary','కానరీ',0,[[42,-10],[35,-11],[28,-15],[21,-18],[15,-19]],['West Sahara coast – Morocco, Mauritania','పశ్చిమ సహారా తీరం – మొరాకో, మారిటేనియా'],['Cold water makes the Atlantic edge of the Sahara very dry and foggy; upwelling – good fishing off NW Africa.','శీతల నీరు సహారా అట్లాంటిక్ అంచును పొడిగా, పొగమంచుగా చేస్తుంది; వాయవ్య ఆఫ్రికా తీరంలో మంచి చేపల వేట.']],
 ['West Australian','పశ్చిమ ఆస్ట్రేలియా',0,[[-36,112],[-30,112],[-23,112],[-16,114]],['Great Sandy & Great Victoria deserts','గ్రేట్ శాండీ, గ్రేట్ విక్టోరియా ఎడారులు'],['Cold current + offshore winds → little rain on the west coast → Australian deserts reach the sea.','శీతల ప్రవాహం + తీరం నుండి వీచే గాలులు → పశ్చిమ తీరంలో తక్కువ వర్షం → ఆస్ట్రేలియా ఎడారులు సముద్రం వరకు.']],
 ['Labrador','లాబ్రడార్',0,[[66,-60],[60,-59],[54,-55],[48,-50],[43,-49]],['Labrador & Newfoundland (Canada)','లాబ్రడార్, న్యూఫౌండ్‌లాండ్ (కెనడా)'],['Brings icebergs south (Titanic, 1912); cold coast; meets warm Gulf Stream at Grand Banks → thick fog and the richest cod fishing.','మంచు కొండలను దక్షిణానికి తెస్తుంది (టైటానిక్, 1912); చల్లని తీరం; గ్రాండ్ బ్యాంక్స్ వద్ద వెచ్చని గల్ఫ్ స్ట్రీమ్‌ను కలిసి → దట్టమైన పొగమంచు, సంపన్న కాడ్ చేపల వేట.'],1]];
function frac(x){return x-Math.floor(x)}
function labL(g,x,y,s,col,sz,al){g.font=`700 ${sz||12}px "Noto Sans Telugu","Poppins",sans-serif`;g.textAlign=al||'left';g.lineWidth=3.5;g.lineJoin='round';g.strokeStyle='rgba(255,255,255,.92)';g.strokeText(s,x,y);g.fillStyle=col||'#222';g.fillText(s,x,y)}
function infoL(g,st,lines){const sz=st.W<420?11.5:12.5;g.font=`700 ${sz}px "Noto Sans Telugu","Poppins",sans-serif`;g.textAlign='left';let y=17;lines.forEach(l=>wrap(g,l[0],st.W-62).forEach(t=>{g.lineWidth=3.5;g.lineJoin='round';g.strokeStyle='rgba(255,255,255,.9)';g.strokeText(t,10,y);g.fillStyle=l[1]||'#222';g.fillText(t,10,y);y+=sz+3.5}));return y}
function currents(g,st){const C=CUR[st.mode]||CUR[0],warm=C[2]===1,ice=C[6];
  const sky=g.createLinearGradient(0,0,0,st.H);sky.addColorStop(0,warm?'#8fc3ef':'#c9d6e3');sky.addColorStop(1,warm?'#dceefc':'#eef1f4');g.fillStyle=sky;g.fillRect(0,0,st.W,st.H);
  const S=Math.min(st.W*.3,st.H*.36)*st.zoom,cx=st.W*.5,cy=st.H*.74,yaw=Math.max(-.9,Math.min(.9,st.yaw))-.5,pit=.42+(st.pitch-.35)*.5;
  const P=(x,y,z)=>{const r=rot([x,y,z],yaw,pit),f=6/(6-r[2]);return [cx+r[0]*S*f,cy-r[1]*S*f,r[2]]};
  const quad=(a,col,st2)=>{g.fillStyle=col;g.beginPath();a.forEach((p,i)=>{const q=P(...p);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fill();if(st2){g.strokeStyle=st2;g.lineWidth=1;g.stroke()}};
  const t=st.t;
  /* sea: front face (depth) and surface */
  const sea=warm?'#1f78d1':'#0f4c8a',deep=warm?'#0b3d7a':'#062a52';
  quad([[-1.2,0,1],[0,0,1],[0,-.42,1],[-1.2,-.42,1]],deep);
  /* upwelling / warm layer on the front face */
  if(!warm){for(let i=0;i<10;i++){const u=frac(t*.25+i/10),x=-.2-i*.09,y=-.4+u*.38,q=P(x,y,1),q2=P(x+.04,y+.06,1);g.strokeStyle='rgba(120,220,255,'+(.9-u*.5)+')';g.lineWidth=1.6;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q2[0],q2[1]);g.stroke()}
    const q=P(-.3,-.33,1);labL(g,q[0],q[1],T('Upwelling: cold deep water rises','అప్‌వెల్లింగ్: లోతైన చల్లని నీరు పైకి'),'#0b4f7a',10.5,'center')}
  else{quad([[-1.2,0,1],[0,0,1],[0,-.1,1],[-1.2,-.1,1]],'rgba(255,120,60,.55)');const q=P(-.5,-.22,1);labL(g,q[0],q[1],T('Warm surface water','వెచ్చని ఉపరితల నీరు'),'#8a2b00',10.5,'center')}
  quad([[-1.2,0,-1],[0,0,-1],[0,0,1],[-1.2,0,1]],sea);
  /* land block */
  const landTop=warm?'#5f9f45':ice?'#dfe6ea':'#e3c47c',landSide=warm?'#3f7330':ice?'#9fb0bb':'#b8954e';
  quad([[0,.06,1],[1.25,.06,1],[1.25,-.42,1],[0,-.42,1]],landSide);quad([[0,.06,-1],[1.25,.06,-1],[1.25,.06,1],[0,.06,1]],landTop);quad([[0,0,1],[0,.06,1],[0,.06,-1],[0,0,-1]],landSide);
  /* current particles flowing along the coast */
  const dir=(C[3][C[3].length-1][0]>C[3][0][0])?1:-1;/* poleward if latitude grows in north */
  for(let i=0;i<46;i++){const x=-1.1+((i*37)%46)/46*.95,z=frac(i*.618+t*.18*(dir*(C[3][0][0]>=0?1:-1)))*2-1,q=P(x,.005,z),q2=P(x,.005,z-.09*(dir*(C[3][0][0]>=0?1:-1)));g.strokeStyle=warm?'#ff8a50':'#7fdcff';g.lineWidth=2.2;g.beginPath();g.moveTo(q2[0],q2[1]);g.lineTo(q[0],q[1]);g.stroke();g.fillStyle=g.strokeStyle;g.beginPath();g.arc(q[0],q[1],1.8,0,TAU);g.fill()}
  let q=P(-.55,.03,.55);labL(g,q[0],q[1],(warm?'🔥 ':'❄ ')+T(C[0]+(warm?' – WARM current':' – COLD current'),C[1]+(warm?' – వెచ్చని ప్రవాహం':' – శీతల ప్రవాహం')),warm?'#b23c00':'#005b8f',12.5,'center');
  if(warm){
    /* evaporation → clouds → rain */
    for(let i=0;i<44;i++){const u=frac(t*.16+i/44),x=-1+u*1.55,y=.04+Math.min(u*1.2,.62),z=((i*53)%44)/44*1.8-.9,p=P(x,y,z);g.fillStyle='rgba(255,255,255,'+(.25+.5*(1-u))+')';g.beginPath();g.arc(p[0],p[1],1.6+u*1.6,0,TAU);g.fill()}
    q=P(-.75,.2,-.85);labL(g,q[0],q[1],T('Evaporation ↑ warm moist air rises','బాష్పీభవనం ↑ వెచ్చని తేమ గాలి పైకి'),'#5b2a00',10.5,'center');
    const cl=[[.25,-.5],[.55,0],[.85,.5],[.4,.6],[.75,-.55]];cl.forEach((c,k)=>{const dx=Math.sin(t*.4+k)*.04;for(let j=0;j<5;j++){const p=P(c[0]+dx+(j-2)*.07,.66+(j%2)*.04,c[1]);g.fillStyle='rgba(240,244,250,.95)';g.beginPath();g.arc(p[0],p[1],S*.07,0,TAU);g.fill()}
      g.strokeStyle='rgba(30,90,200,.75)';g.lineWidth=1.3;for(let r=0;r<6;r++){const u=frac(t*1.3+r/6+k*.17),x=c[0]+dx+(r-2.5)*.05,y=.62-u*.56,a=P(x,y,c[1]),b=P(x-.01,y-.07,c[1]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}});
    q=P(.55,.8,0);labL(g,q[0],q[1],T('Clouds → RAIN on the coast','మేఘాలు → తీరంపై వర్షం'),'#0d47a1',12,'center');
    for(let k=0;k<9;k++){const x=.15+(k%3)*.4,z=-.75+Math.floor(k/3)*.7,b=P(x,.06,z),tp=P(x,.2,z);g.fillStyle='#2e6b22';g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(b[0]-5,b[1]);g.lineTo(b[0]+5,b[1]);g.closePath();g.fill()}
    const a1=P(-.5,.42,-.2),a2=P(.1,.42,-.2);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(a1[0],a1[1]);g.lineTo(a2[0],a2[1]);g.stroke();g.beginPath();g.moveTo(a2[0],a2[1]);g.lineTo(a2[0]-8,a2[1]-5);g.moveTo(a2[0],a2[1]);g.lineTo(a2[0]-8,a2[1]+5);g.stroke();
    q=P(-.2,.47,-.2);labL(g,q[0],q[1],T('moist wind blows onto land →','తేమ గాలి భూమి వైపు →'),'#0d3c6e',10,'center');
  }else{
    /* cool sinking air, fog, desert */
    for(let k=0;k<4;k++){const x=-.95+k*.24,u=frac(t*.35+k*.25),a=P(x,.75-u*.45,0),b=P(x,.68-u*.45,0);g.strokeStyle='rgba(60,90,140,.8)';g.lineWidth=2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(b[0]-4,b[1]-5);g.moveTo(b[0],b[1]);g.lineTo(b[0]+4,b[1]-5);g.stroke()}
    q=P(-.25,.9,0);labL(g,q[0],q[1],T('Air cooled from below → heavy, sinks → no rising clouds','కింద నుండి చల్లబడిన గాలి → బరువై కిందకు → మేఘాలు పైకి లేవవు'),'#1a3a66',10.5,'center');
    for(let k=0;k<14;k++){const x=-.7+frac(k*.37+t*.03)*1.1,z=-.9+(k%7)*.3,p=P(x,.1,z);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(p[0],p[1],S*.16,S*.04,0,0,TAU);g.fill()}
    q=P(-.3,.2,-.7);labL(g,q[0],q[1],T('Coastal FOG, but no rain','తీర పొగమంచు, కానీ వర్షం లేదు'),'#455a64',11,'center');
    if(!ice){g.strokeStyle='#c99b4a';g.lineWidth=1.6;for(let k=0;k<5;k++){g.beginPath();for(let j=0;j<=20;j++){const x=.15+j*.052,z=-.85+k*.42,p=P(x,.06+Math.abs(Math.sin(j*.7+k))*.035,z);j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}
      const sp=P(.9,.95,-.4);g.fillStyle='#ffca28';g.beginPath();g.arc(sp[0],sp[1],S*.07,0,TAU);g.fill();
      q=P(.65,.3,.2);labL(g,q[0],q[1],T('DESERT – dry land','ఎడారి – పొడి భూమి'),'#7a4f10',12.5,'center')}
    else{for(let k=0;k<3;k++){const u=frac(t*.06+k/3),p=P(-.3-k*.25,.0,u*2-1);g.fillStyle='#fff';g.beginPath();g.moveTo(p[0],p[1]-12);g.lineTo(p[0]+9,p[1]);g.lineTo(p[0]-9,p[1]);g.closePath();g.fill()}
      q=P(.65,.3,.2);labL(g,q[0],q[1],T('Cold coast, icebergs','చల్లని తీరం, మంచు కొండలు'),'#37474f',12,'center')}}
  q=P(.7,.1,.6);labL(g,q[0],q[1],T(C[4][0],C[4][1]),warm?'#123d0c':'#5a3a08',11,'center');
  /* locator globe */
  const R=Math.min(st.W,st.H)*.13,gx=st.W-R-8,gy=st.H*.3+R*.2,mid=C[3][Math.floor(C[3].length/2)],gyaw=-mid[1]*D,gp=mid[0]*D*.8;
  const st2={pitch:gp};globeBase(g,st2,R,gx,gy,gyaw);g.strokeStyle=warm?'#ff5722':'#00b0ff';g.lineWidth=2.4;g.beginPath();let pen=false;const pts=[];
  C[3].forEach(p=>{const r=rot(sph(p[0],p[1]),gyaw,gp);pts.push([gx+r[0]*R,gy-r[1]*R]);pen?g.lineTo(gx+r[0]*R,gy-r[1]*R):g.moveTo(gx+r[0]*R,gy-r[1]*R);pen=true});g.stroke();
  const u=frac(t*.3)*(pts.length-1),k=Math.floor(u),f=u-k,a=pts[k],b=pts[Math.min(k+1,pts.length-1)];g.fillStyle='#fff';g.beginPath();g.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,3.2,0,TAU);g.fill();
  const iy=infoL(g,st,[[warm?T('CAUSE: warm water heats the air → more evaporation → warm, moist air rises','కారణం: వెచ్చని నీరు గాలిని వేడి చేస్తుంది → ఎక్కువ బాష్పీభవనం → వెచ్చని తేమ గాలి పైకి లేస్తుంది'):T('CAUSE: cold water cools the air above → air sinks, holds little moisture','కారణం: చల్లని నీరు పై గాలిని చల్లబరుస్తుంది → గాలి కిందకు దిగుతుంది, తేమ తక్కువ'),warm?'#7a1f00':'#0d2b52'],
    [warm?T('EFFECT: clouds and rain on the coast → humid climate, forests','ఫలితం: తీరంపై మేఘాలు, వర్షం → తేమ వాతావరణం, అడవులు'):(ice?T('EFFECT: very cold coast, fog where it meets warm water','ఫలితం: అతి చల్లని తీరం, వెచ్చని నీటిని కలిసే చోట పొగమంచు'):T('EFFECT: fog but no rain → coastal DESERT; upwelling → rich fishing','ఫలితం: పొగమంచు కానీ వర్షం లేదు → తీర ఎడారి; అప్‌వెల్లింగ్ → సంపన్న చేపల వేట')),warm?'#1b5e20':'#5d3a00'],
    [T(C[5][0],C[5][1]),'#263238']])}
/* ---------- latitude & longitude lesson (animated, step by step) ---------- */
function latlong(g,st){bg(g,st);const W=st.W,H=st.H,DUR=9,step=st.mode?st.mode-1:Math.floor(st.t/DUR)%6,u=st.mode?st.t%DUR:st.t%DUR,p=Math.min(1,u/6.5);
  const R=Math.min(W*.4,H*.31)*st.zoom,cx=W/2,cy=H*.62;
  const cap=(a,b)=>info(g,st,[[(step+1)+'/6 · '+a,'#ffe9a8'],[b,'#cfe3ff']]);
  const ln=(x1,y1,x2,y2,c,w,d)=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(d||[]);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.setLineDash([])};
  if(step===2){ /* side cut: latitude is an angle from the centre */
    g.fillStyle='#123f7c';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();ln(cx-R,cy,cx+R,cy,'#ff5252',3);ln(cx,cy-R-10,cx,cy+R+10,'#bbb',1,[4,4]);
    const seq=[23.5,66.5,90,15],k=Math.min(3,Math.floor(u/2.25)),f=Math.min(1,(u-k*2.25)/1.4),from=k?seq[k-1]:0,a=from+(seq[k]-from)*f,ar=a*D,X=cx+R*Math.cos(ar),Y=cy-R*Math.sin(ar);
    ln(cx,cy,cx+R,cy,'#fff',2);ln(cx,cy,X,Y,'#ffd54f',2.6);g.strokeStyle='#ffd54f';g.lineWidth=2;g.beginPath();g.arc(cx,cy,R*.32,-ar,0);g.stroke();
    ln(cx-R*Math.cos(ar),Y,X,Y,'#81d4fa',1.6,[5,4]);ball(g,X,Y,6,'#ffd54f',-1,-1);
    label(g,cx+R*.36,cy-R*.1,Math.round(a*2)/2+'°N','#ffd54f',15);label(g,cx-R+4,cy+16,T('Equator 0°','భూమధ్యరేఖ 0°'),'#ff8a80',12);label(g,cx,cy-R-14,T('North Pole 90°N','ఉత్తర ధ్రువం 90°ఉ'),'#fff',11,'center');label(g,cx-6,cy+4,'•','#fff',20);
    cap(T('Latitude = angle from the Equator, measured at the centre of the Earth','అక్షాంశం = భూకేంద్రం వద్ద భూమధ్యరేఖ నుండి కోణం'),T('23½° Tropic · 66½° Arctic Circle · 90° Pole · 15° N passes near Guntakal','23½° కర్కటరేఖ · 66½° ఆర్కిటిక్ · 90° ధ్రువం · 15°ఉ గుంతకల్ సమీపంలో'));return}
  if(step===4){ /* view from above the North Pole: longitude and time */
    g.fillStyle='#123f7c';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
    for(let l=0;l<360;l+=15){const a=(90-l)*D;ln(cx,cy,cx+R*Math.cos(a),cy-R*Math.sin(a),'rgba(255,255,255,.22)',.8)}
    const lon=82.5*Math.min(1,u/3)+ (u>4?(180-82.5)*Math.min(1,(u-4)/3):0),end=Math.PI/2,A=end-lon*D;
    g.fillStyle='rgba(255,213,79,.3)';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,A,end);g.closePath();g.fill();
    ln(cx,cy,cx,cy+R,'#69f0ae',3);ln(cx,cy,cx+R*Math.cos(A),cy+R*Math.sin(A),'#ffd54f',3);
    const h=lon/15,hh=Math.floor(h),mm=Math.round((h-hh)*60);
    label(g,cx,cy+R+16,T('Greenwich 0° · 12:00 noon','గ్రీనిచ్ 0° · మధ్యాహ్నం 12:00'),'#69f0ae',12,'center');label(g,cx,cy-R-8,'180°','#eee',12,'center');label(g,cx+R+4,cy+4,'90°E','#fff',11);label(g,cx-R-4,cy+4,'90°W','#fff',11,'right');
    label(g,cx,cy-R*.45,Math.round(lon*2)/2+'°E  =  +'+hh+' h '+mm+' min','#ffd54f',15,'center');label(g,cx,cy-5,'N','#fff',13,'center');
    cap(T('Longitude = angle east or west of Greenwich (seen from above the North Pole)','రేఖాంశం = గ్రీనిచ్‌కు తూర్పు/పడమర కోణం (ఉత్తర ధ్రువం పైనుండి)'),T('Earth turns 360° in 24 hours: 15° = 1 hour, 1° = 4 minutes. IST 82½°E = +5:30','24 గంటల్లో 360°: 15° = 1 గంట, 1° = 4 నిమిషాలు. IST 82½°తూ = +5:30'));return}
  const yaw=st.yaw-60*D+(step===3?(u/DUR)*1.6-.8:Math.sin(st.t*.35)*.35);globeBase(g,st,R,cx,cy,yaw);
  const lat=(la,c,w,d,f)=>gline(g,st,R,cx,cy,yaw,v=>[la,-yaw/D-180+360*v*(f==null?1:f)],c,w,d),lon=(lo,c,w,d,f)=>gline(g,st,R,cx,cy,yaw,v=>[90-180*v*(f==null?1:f),lo],c,w,d);
  const tag=(la,lo,s,c,al,dy)=>{const r=rot(sph(la,lo),yaw,st.pitch);if(r[2]>0)label(g,cx+r[0]*R,cy-r[1]*R+(dy||-4),s,c,11.5,al||'center')};
  const side=(la,s,c)=>{const r=rot(sph(la,-yaw/D+58),yaw,st.pitch);label(g,Math.min(W-6,cx+R+6),cy-r[1]*R+4,s,c,11,'right')};
  if(step===0){ /* equator and hemispheres */
    lat(0,'#ff5252',3.5,0,p);if(p>=1){const b=.6+.4*Math.sin(u*4);g.globalAlpha=b;label(g,cx,cy-R*.55,T('NORTHERN HEMISPHERE','ఉత్తరార్ధగోళం'),'#fff',13,'center');label(g,cx,cy+R*.62,T('SOUTHERN HEMISPHERE','దక్షిణార్ధగోళం'),'#fff',13,'center');g.globalAlpha=1}
    tag(0,-yaw/D,T('EQUATOR 0°','భూమధ్యరేఖ 0°'),'#ff8a80','center',-7);
    cap(T('Equator: the 0° latitude, midway between the two poles','భూమధ్యరేఖ: రెండు ధ్రువాల మధ్య 0° అక్షాంశం'),T('It is the longest latitude (about 40,075 km) and divides the Earth into two halves','ఇది అతి పొడవైన అక్షాంశం (సుమారు 40,075 కి.మీ); భూమిని రెండు భాగాలు చేస్తుంది'));return}
  if(step===1){const L=[[0,'Equator 0°','భూమధ్యరేఖ 0°','#ff8a80'],[23.5,'Cancer 23½°N','కర్కటరేఖ 23½°ఉ','#ffb74d'],[-23.5,'Capricorn 23½°S','మకరరేఖ 23½°ద','#ffb74d'],[66.5,'Arctic 66½°N','ఆర్కిటిక్ 66½°ఉ','#81d4fa'],[-66.5,'Antarctic 66½°S','అంటార్కిటిక్ 66½°ద','#81d4fa']],n=Math.floor(u/1.2);
    for(let la=-75;la<=75;la+=15)lat(la,'rgba(255,255,255,.28)',.8);L.forEach((l,i)=>{if(i<=n){lat(l[0],l[3],2.4,i?[6,4]:0,i===n?Math.min(1,(u-i*1.2)/1):1);side(l[0],T(l[1],l[2]),l[3])}});
    cap(T('Latitudes (parallels): circles running east–west','అక్షాంశాలు: తూర్పు–పడమరగా ఉండే వృత్తాలు'),T('They never meet, become smaller towards the poles; 1° of latitude ≈ 111 km','ఇవి కలవవు; ధ్రువాల వైపు చిన్నవవుతాయి; 1° ≈ 111 కి.మీ'));return}
  if(step===3){const n=Math.floor(p*24);for(let i=0;i<n;i++)lon(-180+i*15,'rgba(255,255,255,.35)',.8);lon(0,'#69f0ae',3,0,p);lon(82.5,'#ce93d8',2.6,0,p);lon(180,'#fff',2,[6,4],p);
    if(p>=1){tag(25,0,T('Greenwich 0°','గ్రీనిచ్ 0°'),'#69f0ae','right');tag(-15,82.5,'IST 82½°E','#e1bee7','left');tag(35,-35,T('WEST','పడమర'),'#fff');tag(35,40,T('EAST','తూర్పు'),'#fff')}
    cap(T('Longitudes (meridians): half circles from pole to pole','రేఖాంశాలు: ధ్రువం నుండి ధ్రువం వరకు అర్ధవృత్తాలు'),T('All are equal in length and meet at the poles. 0° Greenwich, 180° date line','అన్నీ సమాన పొడవు, ధ్రువాల వద్ద కలుస్తాయి. 0° గ్రీనిచ్, 180° దినరేఖ'));return}
  /* 6: grid and locating a place */
  for(let la=-75;la<=75;la+=15)lat(la,'rgba(255,255,255,.22)',.7);for(let lo=-180;lo<180;lo+=15)lon(lo,'rgba(255,255,255,.22)',.7);lat(0,'#ff5252',2);lon(0,'#69f0ae',2);
  const f1=Math.min(1,u/2.5),f2=Math.min(1,Math.max(0,(u-2.7)/2.5));lat(15.17,'#ffd54f',2.8,0,f1);if(f2)lon(77.37,'#ff80ab',2.8,0,f2);
  if(f2>=1){const r=rot(sph(15.17,77.37),yaw,st.pitch);if(r[2]>0){const X=cx+r[0]*R,Y=cy-r[1]*R;ball(g,X,Y,5+2*Math.sin(u*6),'#ffeb3b',-1,-1);label(g,Math.max(80,Math.min(X,W-85)),Y-14,T('Guntakal 15.2°N, 77.4°E','గుంతకల్ 15.2°ఉ, 77.4°తూ'),'#fff',12,'center')}}
  cap(T('Latitude + longitude = the exact address of a place','అక్షాంశం + రేఖాంశం = స్థలం ఖచ్చిత చిరునామా'),T('Yellow: latitude of the place. Pink: its longitude. Where they cross is the place.','పసుపు: అక్షాంశం. గులాబీ: రేఖాంశం. రెండూ కలిసేచోటే ఆ స్థలం.'))}
/* ---------- registry, cards, controls ---------- */
const A={latlong:{f:latlong,t:['Animation – Equator, latitudes and longitudes','యానిమేషన్ – భూమధ్యరేఖ, అక్షాంశాలు, రేఖాంశాలు'],h:420,o:{pitch:.35},modes:[['▶ All','▶ అన్నీ'],['1 Equator','1 భూమధ్యరేఖ'],['2 Latitudes','2 అక్షాంశాలు'],['3 Lat. angle','3 అక్షాంశ కోణం'],['4 Longitudes','4 రేఖాంశాలు'],['5 Time','5 సమయం'],['6 Locate','6 స్థలం']]},solar:{f:solar,t:['3D Solar System','3D సౌర వ్యవస్థ'],h:320,o:{pitch:.42,lab:1}},seasons:{f:seasons,t:['Seasons – tilted axis, equinoxes and solstices','ఋతువులు – వంగిన అక్షం, విషవత్తులు, ఆయనాంతాలు'],h:330,o:{pitch:.4}},eclipse:{f:eclipse,t:['Eclipses – solar and lunar','గ్రహణాలు – సూర్య, చంద్ర'],h:260,o:{pitch:.35}},
  globe:{f:globe,t:['3D Globe – latitudes and longitudes','3D గ్లోబ్ – అక్షాంశాలు, రేఖాంశాలు'],h:330,o:{pitch:.35,yaw:-80*D}},india:{f:indiaTrip,t:["India's journey – from Gondwana to Asia","ఇండియా ప్రయాణం – గోండ్వానా నుండి ఆసియాకు"],h:330,o:{pitch:.2,needIndia:1}},
  interior:{f:interior,t:["Earth's interior – 3D cutaway","భూ అంతర్భాగం – 3D కట్‌అవే"],h:310,o:{pitch:.38}},waves:{f:waves,t:['Seismic waves and shadow zone','భూకంప తరంగాలు, ఛాయా మండలం'],h:320,o:{}},
  pangaea:{f:pangaea,t:['Pangaea to today – continents moving (6 stages)','పాంజియా నుండి నేటి వరకు – ఖండాల కదలిక (6 దశలు)'],h:340,o:{pitch:.25,yaw:-15*D,needIndia:1,mode:0},modes:[['250 Ma','250 Ma'],['200 Ma','200 Ma'],['150 Ma','150 Ma'],['90 Ma','90 Ma'],['50 Ma','50 Ma'],['Today','నేడు']]},
  pbglobe:{f:pbGlobe,t:['Real plate boundaries on the globe','గ్లోబ్‌పై నిజమైన పలకల సరిహద్దులు'],h:330,o:{pitch:.3,yaw:-20*D}},
  currents:{f:currents,t:['Ocean currents – cause and effect (rain or desert)','సముద్ర ప్రవాహాలు – కారణం, ఫలితం (వర్షం లేదా ఎడారి)'],h:440,o:{pitch:.35},modes:CUR.map(c=>[(c[2]?'🔥 ':'❄ ')+c[0].replace(' (Peru)',''),(c[2]?'🔥 ':'❄ ')+c[1].replace(' (పెరూ)','')])},
  plates:{f:plates,t:['Plate boundaries in 3D','పలకల సరిహద్దులు – 3D'],h:300,o:{},modes:[['Divergent','అపసరణ'],['Ocean–Continent','సముద్ర–ఖండం'],['Continent–Continent','ఖండం–ఖండం'],['Transform','సమాంతర']]}};
const bst='padding:7px 12px;border-radius:18px;border:1px solid rgba(128,128,128,.45);background:rgba(128,128,128,.12);color:inherit;font-size:13px;font-weight:600';
function card(a,mode){const X=A[a];if(!X)return '';return `<div class="card g3d" data-a="${a}" data-m="${mode||0}" style="padding:10px"><div style="font-weight:700;margin-bottom:6px">🌐 ${T(X.t[0],X.t[1])}</div><div style="position:relative"><canvas style="width:100%;height:${X.h}px;display:block;border-radius:10px;touch-action:pan-y"></canvas><button data-c="fs" style="position:absolute;right:8px;top:8px;${bst};background:rgba(255,255,255,.92);color:#333">⛶</button></div>
 <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><button data-c="play" style="${bst}">⏸ ${T('Pause','ఆపు')}</button><button data-c="slow" style="${bst}">🐢</button><button data-c="fast" style="${bst}">🐇</button>${(X.modes||[]).map((m,i)=>`<button data-mode="${i}" style="${bst}">${T(m[0],m[1])}</button>`).join('')}</div>
 <div class="xs mut" style="margin-top:4px">${T('Drag to rotate · ⛶ for full screen (pinch to zoom there)','తిప్పడానికి లాగండి · పూర్తి స్క్రీన్‌కు ⛶ (అక్కడ రెండు వేళ్లతో జూమ్)')}</div></div>`}
function start(el,full){const a=el.dataset.a,X=A[a],cv=el.querySelector('canvas');const st=Object.assign({yaw:0,pitch:.35,zoom:1,t:0,play:true,speed:1,mode:+el.dataset.m||0,lab:1},X.o);
  if(X.o.needIndia&&!window.HNG&&typeof hnGeo==='function')hnGeo(()=>{});
  const fit=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.max(1,r.width*dpr);cv.height=Math.max(1,r.height*dpr);st.W=r.width;st.H=r.height;st.dpr=dpr};fit();
  const P=new Map();let pinch=null;cv.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);
    if(P.size===1){st.yaw+=(e.clientX-p[0])*.01;if(full)st.pitch=Math.max(-1.2,Math.min(1.3,st.pitch+(e.clientY-p[1])*.008))}
    else if(P.size===2){const[q,r]=[...P.values()],d=Math.hypot(q[0]-r[0],q[1]-r[1]);if(pinch)st.zoom=Math.max(.5,Math.min(4,st.zoom*d/pinch));pinch=d}});
  const up=e=>{P.delete(e.pointerId);pinch=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  if(full)cv.addEventListener('wheel',e=>{e.preventDefault();st.zoom=Math.max(.5,Math.min(4,st.zoom*(e.deltaY<0?1.15:.87)))},{passive:false});
  el.querySelectorAll('[data-c],[data-mode]').forEach(b=>b.onclick=e=>{e.stopPropagation();const c=b.dataset.c;
    if(c==='play'){st.play=!st.play;b.textContent=st.play?'⏸ '+T('Pause','ఆపు'):'▶ '+T('Play','ఆడించు')}else if(c==='slow')st.speed=Math.max(.25,st.speed/1.6);else if(c==='fast')st.speed=Math.min(6,st.speed*1.6);
    else if(c==='fs')openFull(a,st.mode);else if(b.dataset.mode!=null){if(a==='pangaea'){st.pgTarget=+b.dataset.mode;st.play=false;const pb=el.querySelector('[data-c=play]');if(pb)pb.textContent='▶ '+T('Play','ఆడించు')}else st.t=0;st.mode=+b.dataset.mode;el.dataset.m=st.mode;mark()}});
  const mark=()=>el.querySelectorAll('[data-mode]').forEach(b=>{b.style.background=+b.dataset.mode===st.mode?'#2e7d32':'';b.style.color=+b.dataset.mode===st.mode?'#fff':''});mark();
  let last=performance.now();const loop=now=>{if(!cv.isConnected)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(st.play)st.t+=dt*st.speed;const r=cv.getBoundingClientRect();if(Math.abs(r.width-st.W)>1||Math.abs(r.height-st.H)>1)fit();
    const g=cv.getContext('2d');g.setTransform(st.dpr,0,0,st.dpr,0,0);try{X.f(g,st)}catch(err){}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function openFull(a,mode){const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#040714;display:flex;flex-direction:column;color:#eee';
  ov.innerHTML=card(a,mode).replace('class="card g3d"','class="g3d" style="flex:1;display:flex;flex-direction:column;padding:8px"').replace(/height:\d+px;display:block;border-radius:10px;touch-action:pan-y/,'height:100%;display:block;border-radius:10px;touch-action:none').replace('<div style="position:relative">','<div style="position:relative;flex:1;min-height:0">').replace('data-c="fs"','data-c="close"').replace('>⛶</button>','>✕</button>');
  document.body.appendChild(ov);const el=ov.querySelector('.g3d');const close=()=>{ov.remove();window.removeEventListener('popstate',onPop)},onPop=()=>close();try{history.pushState({g3d:1},'');window.addEventListener('popstate',onPop)}catch(e){}
  start(el,true);el.querySelector('[data-c=close]').onclick=e=>{e.stopPropagation();try{if(history.state&&history.state.g3d)history.back();else close()}catch(x){close()}}}
window.GN3D={cards:k=>(CH[k]||[]).map((a,i)=>card(a,a==='plates'?(MODE0[k]||0):0)).join(''),mount:root=>root.querySelectorAll('.g3d').forEach(el=>start(el,false)),has:k=>!!CH[k]};
})();
