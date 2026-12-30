/* LED sign assembly, unboxing to L brackets. The film is a function of time; index.html plays it */
window.W = {}; window.FILM = {"width": 1920, "height": 1280, "scenes": [{"id": "crate", "name": "The crate", "dur": 7.2}, {"id": "unbox", "name": "Unboxing", "dur": 14.4}, {"id": "stand", "name": "Stand up", "dur": 9.6}, {"id": "kit", "name": "Hardware", "dur": 7.2}, {"id": "edges", "name": "Inside edges", "dur": 7.2}, {"id": "join", "name": "Join A and B", "dur": 7.2}, {"id": "bolt", "name": "M8 bolt in", "dur": 7.2}, {"id": "wrench", "name": "M8 tightened", "dur": 9.6}, {"id": "bolts", "name": "All M8 bolts", "dur": 9.6}, {"id": "xplate", "name": "X bracket set", "dur": 4.8}, {"id": "xdrill", "name": "X bracket driven", "dur": 9.6}, {"id": "xall", "name": "All X brackets", "dur": 9.6}, {"id": "lplate", "name": "L bracket set", "dur": 7.2}, {"id": "ldrill", "name": "L bracket driven", "dur": 7.2}, {"id": "lall", "name": "All L brackets", "dur": 14.4}, {"id": "done", "name": "Assembled", "dur": 12}]};
(() => {
const root = document.getElementById('film'), clamp01 = (x) => Math.min(1, Math.max(0, x)), scenes = {}, opts = { place: 'Bottom', names: true };
const canvas = document.createElement('canvas'); canvas.className = 'film'; root.append(canvas);
const base = { W: FILM.width, H: FILM.height, clamp01, seg: (t, a, b) => clamp01((t - a) / (b - a)), eo: (x) => 1 - Math.pow(1 - clamp01(x), 3), eio: (x) => { x = clamp01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, eob: (x, s = 1.4) => { x = clamp01(x) - 1; return 1 + (s + 1) * x * x * x + s * x * x; },
  esc: (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), h: (s) => { const d = document.createElement('div'); d.innerHTML = s; return d.childNodes.length === 1 ? d.firstChild : Object.assign(document.createDocumentFragment(), {}).appendChild(d); },
  control: (id, v) => opts[id] ?? v, assets: { image: (n) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(n)); i.src = n; }) } };
window.kit = { ...base, scene: (id, def) => { scenes[id] = def; } };
W.play = {
  opts,
  async init(quality) { W.quality = quality; canvas.width = base.W * quality; canvas.height = base.H * quality; let at = 0;
    for (const s of FILM.scenes) { const stage = document.createElement('div'); stage.className = 'scene'; root.append(stage); s.at = at; at += s.dur; s.stage = stage;
      s.kit = { ...base, stage, dur: s.dur, start: s.at, el: (tag) => (tag === 'canvas' ? Object.assign(document.createElement('span'), { getContext: () => ({ drawImage: (src) => pen.drawImage(src, 0, 0, canvas.width, canvas.height) }) }) : document.createElement(tag)),
        svgLayer: () => { const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('viewBox', '0 0 ' + base.W + ' ' + base.H); v.setAttribute('class', 'marks'); stage.append(v); return v; } };
      await scenes[s.id].init(s.kit); stage.hidden = true; }
    this.duration = at; },
  at: (t) => FILM.scenes.findLast((s) => t >= s.at) || FILM.scenes[0],
  show(t) { const s = this.at(t); FILM.scenes.forEach((q) => { if (q.stage.hidden !== (q !== s)) q.stage.hidden = q !== s; }); scenes[s.id].render(t - s.at, s.kit); return s; } };
const pen = canvas.getContext('2d');
})();

{
window.W ||= {};
/* the real cabinet module, measured from product photos. Unit: one module side (12.6 in, 320 mm); the LED face is +z */
W.cabinet = function (THREE, mats) {
const {cast,lugM,lugRing,hole,tile,plateM,xM,x10M,lidM,zincM,portM,coreM,pinM} = mats;
function merge(list,copies){ /* many small geometries -> one, repeated at each [x,y] */
 const P=[],U=[],R=[];
 list.forEach(g=>{const n=g.index?g.toNonIndexed():g;P.push(n.attributes.position);R.push(n.attributes.normal);U.push(n.attributes.uv);});
 const c=P.reduce((a,p)=>a+p.count,0),p=new Float32Array(c*3*copies.length),r=new Float32Array(c*3*copies.length),u=new Float32Array(c*2*copies.length);
 let i=0;copies.forEach(([x,y])=>P.forEach((a,k)=>{for(let j=0;j<a.count;j++,i++){
  p[i*3]=a.getX(j)+x;p[i*3+1]=a.getY(j)+y;p[i*3+2]=a.getZ(j);r[i*3]=R[k].getX(j);r[i*3+1]=R[k].getY(j);r[i*3+2]=R[k].getZ(j);u[i*2]=U[k].getX(j);u[i*2+1]=U[k].getY(j);}}));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(r,3));g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;
}

function moduleParts(){
 const K=[],HO=[],T=[],LG=[],LR=[],F=0.135; /* half of the 3.4 in depth */
 const bx=(w,h,z1,z0,x,y,to=K)=>to.push(new THREE.BoxGeometry(w,h,z1-z0).translate(x,y,(z1+z0)/2));
 const poly=(pts,z0,z1,holes,to=K,bev=0)=>{const s=new THREE.Shape(pts.map(a=>new THREE.Vector2(a[0],a[1])));(holes||[]).forEach(h=>s.holes.push(h));
  const g=new THREE.ExtrudeGeometry(s,{depth:z1-z0-2*bev,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelOffset:-bev,bevelSegments:1,curveSegments:10});g.translate(0,0,z0+bev);to.push(g);return g;};
 const circ=(x,y,r)=>new THREE.Path().absarc(x,y,r,0,Math.PI*2,true);
 const rr=(C,w,h,r)=>{const p=new C(),x=w/2,y=h/2;p.moveTo(-x+r,-y);p.lineTo(x-r,-y);p.absarc(x-r,-y+r,r,-Math.PI/2,0,false);p.lineTo(x,y-r);p.absarc(x-r,y-r,r,0,Math.PI/2,false);p.lineTo(-x+r,y);p.absarc(-x+r,y-r,r,Math.PI/2,Math.PI,false);p.lineTo(-x,-y+r);p.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5,false);return p;};
 /* LED tile, dark seal gap, base frame */
 bx(0.997,0.997,F-0.002,0.098,0,0,T);bx(0.985,0.985,0.0975,0.07,0,0,T);bx(1.0,1.0,0.07,0.058,0,0,HO);
 bx(1.0,1.0,0.058,0.026,0,0);
 [1,-1].forEach(a=>{bx(0.02,0.9,0.026,0.0,a*0.44,0);bx(0.9,0.02,0.026,0.0,0,a*0.44);});
 /* raised body whose corners flow into four hollow, thin-walled pockets with round screw bosses */
 const e=0.385,bc=0.4,br=0.045,deg=Math.PI/180,A=[0.4988,0.428],
  ta=Math.atan2(A[1]-bc,A[0]-bc)-Math.acos(br/Math.hypot(A[0]-bc,A[1]-bc)), /* where the pocket wall touches the boss */
  nx=Math.cos(ta),ny=Math.sin(ta),Tg=[bc+br*nx,bc+br*ny],wall=0.012,ia=ta+Math.acos((br-wall)/br),
  inY=bc+((br-wall)-nx*(0.488-bc))/ny,cv=Tg[1]-(Tg[0]-e)*(-nx/ny),N=12,arc=(a,b)=>Array.from({length:N+1},(_,k)=>{const t=a+(b-a)*k/N;return[bc+br*Math.cos(t),bc+br*Math.sin(t)];});
 const quad=(p,c,q)=>Array.from({length:9},(_,k)=>{const t=k/8,u=1-t;return[u*u*p[0]+2*u*t*c[0]+t*t*q[0],u*u*p[1]+2*u*t*c[1]+t*t*q[1]];});
 const flip=p=>[p[1],p[0]],H=Math.PI/2;
 const pocket=[[0.484,0.488],[0.488,0.484],[0.488,inY],...arc(ia,H-ia),[inY,0.488]];                  /* inside of the hollow */
 const collar=[[0.4988,0.4988],A,...arc(ta,ta-(Math.PI*2-(H-2*ta))),flip(A)];                             /* pocket wall + boss */
 const up=[...quad([e,0.27],[e,cv],Tg),A,[0.4988,0.4988],flip(A),...quad([e,0.27],[e,cv],Tg).reverse().map(flip)]; /* body edge, one corner */
 const Q=[[1,1],[-1,1],[-1,-1],[1,-1]],turn=(l,[a,b])=>{const m=l.map(p=>[p[0]*a,p[1]*b]);return a*b<0?m.reverse():m;};
 const path=l=>new THREE.Path(l.map(p=>new THREE.Vector2(p[0],p[1])));
 poly(Q.flatMap(q=>turn(up,q)),-0.108,0.026,Q.map(q=>path(turn(pocket,q))),K,0.005);
 Q.forEach(q=>{const [a,b]=q;
  poly(turn(collar,q),-0.129,-0.1,[path(turn(pocket,q)),circ(a*bc,b*bc,0.0165)],K,0.0025);
  const f=new THREE.ShapeGeometry(new THREE.Shape(turn(pocket,q).map(p=>new THREE.Vector2(p[0],p[1])))).rotateY(Math.PI);
  f.translate(0,0,0.0255);HO.push(f); /* dark floor of the hollow; the shape is symmetrical over the four corners */
  HO.push(new THREE.CircleGeometry(0.0168,14).rotateY(Math.PI).translate(a*bc,b*bc,-0.1095));
 });
 /* on each side: a cable duct with a framed opening, and two drilled lugs. Drawn for +x, then turned */
 for(let s=0;s<4;s++){
  const A=[],B=[],C=[],G=[],q=s*Math.PI/2,o=s%2?0.24:0.262;
  const side=(shape,d)=>new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:4}).rotateY(Math.PI/2); /* shape x -> -z, y -> y */
  const fl=rr(THREE.Shape,0.166,0.245,0.012);fl.holes.push(rr(THREE.Path,0.092,0.155,0.01));
  A.push(side(fl,0.018).translate(0.478,0,-0.03));
  const rim=rr(THREE.Shape,0.118,0.18,0.014);rim.holes.push(rr(THREE.Path,0.092,0.155,0.01));A.push(side(rim,0.004).translate(0.496,0,-0.03));
  const th=rr(THREE.Shape,0.128,0.175,0.01);th.holes.push(rr(THREE.Path,0.092,0.155,0.01));A.push(side(th,0.1).translate(0.38,0,-0.036));
  B.push(new THREE.PlaneGeometry(0.1,0.16).rotateY(Math.PI/2).translate(0.41,0,-0.03));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,v])=>B.push(new THREE.CircleGeometry(0.005,10).rotateY(Math.PI/2).translate(0.4965,v*0.112,-0.03+u*0.073)));
  [o,-o].forEach(y=>{
   const lg=rr(THREE.Shape,0.112,0.086,0.012);lg.holes.push(new THREE.Path().absarc(0.015,0,0.0135,0,Math.PI*2,true));
   C.push(new THREE.ExtrudeGeometry(lg,{depth:0.0229,bevelEnabled:true,bevelThickness:0.0015,bevelSize:0.0015,bevelOffset:-0.0015,bevelSegments:1,curveSegments:8}).rotateY(Math.PI/2).translate(0.4755,y,-0.028));
   const rg=new THREE.Shape().absarc(0.015,0,0.0205,0,Math.PI*2,false);rg.holes.push(new THREE.Path().absarc(0.015,0,0.0136,0,Math.PI*2,true)); /* machined seat round the hole */
   G.push(side(rg,0.0012).translate(0.4989,y,-0.028));
   [1,-1].forEach(v=>A.push(new THREE.BoxGeometry(0.108,0.011,0.075).translate(0.437,y+v*0.049,-0.011))); /* ribs boxing in the lug */
   B.push(new THREE.CircleGeometry(0.0139,18).rotateY(Math.PI/2).translate(0.4835,y,-0.043)); /* the bore reads as a black hole */
  });
  A.forEach(g=>K.push(g.rotateZ(q)));C.forEach(g=>LG.push(g.rotateZ(q)));G.forEach(g=>LR.push(g.rotateZ(q)));B.forEach(g=>HO.push(g.rotateZ(q)));
 }
 const pl=new THREE.PlaneGeometry(0.752,0.752).rotateY(Math.PI).translate(0,0,-0.1086);
 return [[K,cast],[LG,lugM],[LR,lugRing],[HO,hole],[T,tile],[[pl],plateM]];
}

function xParts(){ /* centred on the joint; back of the bosses is z=-0.129 */
 const c=0.1,r=0.047,m=0.117,R=(c*c+(m-c)*(m-c)-r*r)/(2*(r-(m-c))),P=[],n=12; /* R: radius of the hollow sides, touching the round ends */
 const t0=Math.atan2(m+R-c,-c); /* from a round end towards the centre of the hollow above it */
 for(let k=0;k<4;k++){const ro=(x,y)=>{for(let i=0;i<k;i++)[x,y]=[-y,x];P.push(new THREE.Vector2(x,y));};
  const a0=Math.PI/2-t0; /* same point on the right-hand hollow */
  for(let i=0;i<=n;i++){const t=a0+(t0-a0)*i/n;ro(c+r*Math.cos(t),c+r*Math.sin(t));}
  const h=t0-Math.PI; /* the hollow, seen from its own centre */
  for(let i=1;i<n;i++){const t=h+(-Math.PI-2*h)*i/n;ro(R*Math.cos(t),m+R+R*Math.sin(t));}
 }
 const s=new THREE.Shape(P);
 [[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([a,b])=>{ /* four-leaf openings over the pockets */
  const x=a*0.046,y=b*0.046,q=[],o=0.0172,l=0.0172; /* neighbouring lobes meet on the diagonal */
  for(let k=0;k<4;k++)for(let i=0;i<8;i++){const u=k*Math.PI/2,t=u-Math.PI/2+Math.PI*i/8;q.push(new THREE.Vector2(x+o*Math.cos(u)+l*Math.cos(t),y+o*Math.sin(u)+l*Math.sin(t)));}
  s.holes.push(new THREE.Path(q.reverse()));
 });
 [[c,c],[-c,c],[-c,-c],[c,-c]].forEach(([x,y])=>s.holes.push(new THREE.Path().absarc(x,y,0.0188,0,Math.PI*2,true))); /* 12 mm holes for the M10 bolts */
 const g=new THREE.ExtrudeGeometry(s,{depth:0.0095,bevelEnabled:true,bevelThickness:0.0015,bevelSize:0.0015,bevelOffset:-0.0015,bevelSegments:1,curveSegments:16});g.translate(0,0,-0.129-0.011);
 const mm=1/320,B=[];
 [[c,c],[-c,c],[-c,-c],[c,-c]].forEach(([x,y])=>{ /* M10: 17 mm hex head, 6.4 mm high, chamfered */
  B.push(new THREE.CylinderGeometry(9.8*mm,9.8*mm,5.4*mm,6).rotateX(Math.PI/2).rotateZ(Math.PI/6).translate(x,y,-0.1415-2.7*mm));
  B.push(new THREE.CylinderGeometry(9.6*mm,8.1*mm,1*mm,6).rotateX(Math.PI/2).rotateZ(Math.PI/6).translate(x,y,-0.1415-5.9*mm));
  B.push(new THREE.CylinderGeometry(5*mm,5*mm,0.03,10).rotateX(Math.PI/2).translate(x,y,-0.126));
 });
 return [[[g],xM],[B,x10M]];
}

function ductRect(C,w,h,r){const p=new C(),x=w/2,y=h/2;p.moveTo(-x+r,-y);p.lineTo(x-r,-y);p.absarc(x-r,-y+r,r,-Math.PI/2,0,false);p.lineTo(x,y-r);p.absarc(x-r,y-r,r,0,Math.PI/2,false);p.lineTo(-x+r,y);p.absarc(-x+r,y-r,r,Math.PI/2,Math.PI,false);p.lineTo(-x,-y+r);p.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5,false);return p;}
function lidParts(q){ /* on the +x side of a module, then turned by q */
 const out=(sh,d,x)=>new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:6}).rotateY(Math.PI/2).translate(x,0,-0.03);
 const L=[out(ductRect(THREE.Shape,0.166,0.245,0.012),0.0042,0.4966)],Z=[],X=[];
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,v])=>{const y=v*0.112,z=-0.03+u*0.073;
  Z.push(new THREE.CylinderGeometry(0.0068,0.0088,0.0016,16).rotateZ(-Math.PI/2).translate(0.5016,y,z));
  [0.6,0.6+Math.PI/2].forEach(t=>X.push(new THREE.PlaneGeometry(0.0085,0.0017).rotateZ(t).rotateY(Math.PI/2).translate(0.50246,y,z))); /* cross slot */
 });
 return [[L,lidM],[Z,zincM],[X,hole]].map(([l,m])=>[l.map(g=>g.rotateZ(q)),m]);
}

function gasketPart(q){const f=ductRect(THREE.Shape,0.166,0.245,0.012);f.holes.push(ductRect(THREE.Path,0.092,0.155,0.01));
 return [new THREE.ExtrudeGeometry(f,{depth:0.0076,bevelEnabled:false,curveSegments:6}).rotateY(Math.PI/2).translate(-0.0038,0,-0.03).rotateZ(q)];}

function portParts(){
 const mm=1/320,z=-0.1086,FL=[],CO=[],PI=[],SC=[],SL=[];
 const ring=(ro,ri,z0,z1)=>{const p=new THREE.Shape().absarc(0,0,ro*mm,0,Math.PI*2,false);p.holes.push(new THREE.Path().absarc(0,0,ri*mm,0,Math.PI*2,true));
  return new THREE.ExtrudeGeometry(p,{depth:(z1-z0)*mm,bevelEnabled:false,curveSegments:20}).translate(0,0,z-z1*mm);};
 const cyl=(r,z0,z1,x,y,n)=>new THREE.CylinderGeometry(r*mm,r*mm,(z1-z0)*mm,n).rotateX(Math.PI/2).translate(x*mm,y*mm,z-(z0+z1)/2*mm);
 const three=[[0,4.2],[-3.7,-2.4],[3.7,-2.4]],nine=[[0,0]];for(let k=0;k<8;k++)nine.push([5.2*Math.sin(k*Math.PI/4),5.2*Math.cos(k*Math.PI/4)]);
 [[0.2945,0.2385,three,1.35],[-0.299,0.2385,three,1.35],[0.2945,-0.2310,nine,0.85],[-0.299,-0.2310,nine,0.85]].forEach(([x,y,pins,r])=>{
  const at=(l,g)=>l.push(g.translate(x,y,0));
  const f=ductRect(THREE.Shape,29*mm,29*mm,3*mm);f.holes.push(new THREE.Path().absarc(0,0,9.4*mm,0,Math.PI*2,true));
  at(FL,new THREE.ExtrudeGeometry(f,{depth:3*mm,bevelEnabled:true,bevelThickness:0.4*mm,bevelSize:0.4*mm,bevelOffset:-0.4*mm,bevelSegments:1,curveSegments:16}).translate(0,0,z-3.4*mm));
  at(FL,ring(11.6,9.4,3,11));at(FL,ring(12.6,9.4,5.2,7));                       /* barrel and its collar */
  at(FL,new THREE.BoxGeometry(6*mm,3*mm,6*mm).translate(0,12.4*mm,z-6*mm));      /* catch for the plug's latch */
  at(CO,cyl(9.4,0,4.5,0,0,28));at(FL,new THREE.BoxGeometry(2.4*mm,1.8*mm,5.5*mm).translate(0,-8.6*mm,z-7*mm)); /* insulator, key */
  pins.forEach(p=>at(PI,cyl(r,4,9,p[0],p[1],12)));
  [[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([a,b])=>{at(SC,cyl(1.9,3,4.6,a*11.4,b*11.4,14));
   [0.6,0.6+Math.PI/2].forEach(t=>at(SL,new THREE.PlaneGeometry(2.6*mm,0.55*mm).rotateZ(t).rotateY(Math.PI).translate(a*11.4*mm,b*11.4*mm,z-4.7*mm)));});
 });
 return [[FL,portM],[CO,coreM],[PI,pinM],[SC,zincM],[SL,hole]];
}

return { merge, moduleParts, xParts, ductRect, lidParts, gasketPart, portParts };
};

}
{
window.W ||= {};
/* everything on the set: two shipped sections, the crate, the fasteners, the brackets, the wrench and the drill */
W.things = function (THREE, plate) {
  const PI2 = Math.PI / 2, mm = 1 / 320, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const std = (color, metalness, roughness, more) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, more));
  const rnd = (seed) => () => ((seed = Math.imul(seed ^ (seed >>> 15), 2246822519) + 0x6d2b79f5 | 0), ((seed ^ (seed >>> 13)) >>> 0) / 4294967296);
  const tex = (w, h, draw, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; };

  /* materials. The recesses of the cast body fall away into the dark */
  const deep = (m, lo) => { m.onBeforeCompile = (sh) => {
    sh.vertexShader = 'varying float vDeep;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vDeep = position.z;');
    sh.fragmentShader = 'varying float vDeep;\n' + sh.fragmentShader.replace('#include <tonemapping_fragment>', ' gl_FragColor.rgb *= mix(' + lo.toFixed(2) + ', 1.0, smoothstep(0.03, -0.108, vDeep));\n#include <tonemapping_fragment>');
  }; return m; };
  const plateTex = new THREE.Texture(plate); plateTex.encoding = THREE.sRGBEncoding; plateTex.anisotropy = 8; plateTex.needsUpdate = true;
  const plateM = std(0xffffff, 0.15, 0.5, { map: plateTex, transparent: true, polygonOffset: true, polygonOffsetFactor: -1 });
  plateM.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n vec2 ed = min(vUv, 1.0 - vUv); diffuseColor.a *= smoothstep(0.0, 0.03, min(ed.x, ed.y));'); };
  const mats = { cast: deep(std(0x050607, 0.25, 0.5), 0.3), lugM: std(0x111215, 0.4, 0.45), lugRing: std(0x2c2e31, 0.6, 0.4), hole: std(0x020202, 0, 0.95), tile: std(0x08090a, 0.1, 0.55), plateM,
    xM: std(0x0d0e10, 0.55, 0.42), x10M: std(0x1b1d20, 0.8, 0.32), lidM: std(0x171915, 0.65, 0.4), zincM: std(0xc9ccce, 0.85, 0.25), portM: std(0x08090a, 0.2, 0.45), coreM: std(0x050506, 0, 0.8), pinM: std(0xe3a92f, 0.9, 0.25) };
  const steel = std(0xc3c7cb, 0.95, 0.24), thread = std(0xaeb2b6, 0.95, 0.35), bracketM = std(0x4a4e53, 0.8, 0.38), rubber = std(0x0a0a0b, 0, 0.35), gasketM = std(0x55594f, 0.8, 0.32);
  const C = W.cabinet(THREE, mats), { merge, ductRect } = C;
  const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
  const ext = (sh, depth, bev = 0, seg = 12) => new THREE.ExtrudeGeometry(sh, { depth: depth - 2 * bev, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: seg }).translate(0, 0, bev);
  const rect = (w, h, r) => ductRect(THREE.Shape, w, h, r);

  /* the glow that says "done": a warm light in the part itself and a crisp rim round it */
  const GLOW = new THREE.Color(0xffc414), HOT = new THREE.Color(0.62, 0.24, 0.004);
  const glowing = (g) => { const list = []; const hulls = [];
    g.traverse((o) => { if (!o.isMesh) return; o.material = o.material.clone(); o.material.emissive = new THREE.Color(0xff8400); o.material.emissiveIntensity = 0; o.userData.base = o.material.color.clone(); list.push(o); });
    list.forEach((o) => { const m = new THREE.MeshBasicMaterial({ color: GLOW, side: THREE.BackSide, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const u = { value: 0.004 };
      m.onBeforeCompile = (sh) => { sh.uniforms.fat = u; sh.vertexShader = 'uniform float fat;\n' + sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * fat;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>'); };
      const h = new THREE.Mesh(o.geometry, m); h.renderOrder = 5; h.visible = false; o.add(h); hulls.push([h, u]); });
    g.userData.glow = (k, fat = 0.004) => { list.forEach((o) => { o.material.emissiveIntensity = k * 0.3; o.material.color.copy(o.userData.base).lerp(HOT, k * 0.75); }); hulls.forEach(([h, u]) => { h.visible = k > 0.01; h.material.opacity = k; u.value = fat; }); };
    return g; };

  /* one shipped section: 4 x 4 modules, modules bolted and wired at the factory. side: which edge is the open seam (+1 or -1) */
  const led = tex(1024, 1024, (x, w, h) => { x.fillStyle = '#0b0c0d'; x.fillRect(0, 0, w, h); const n = 32, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = '#080909'; x.fillRect(i * s, j * s + s * 0.06, s, s * 0.1); x.fillStyle = '#767671'; x.fillRect(i * s + s * 0.31, j * s + s * 0.34, s * 0.38, s * 0.38); x.fillStyle = '#94948e'; x.fillRect(i * s + s * 0.37, j * s + s * 0.4, s * 0.26, s * 0.26); } });
  led.wrapS = led.wrapT = THREE.RepeatWrapping; led.repeat.set(5, 5); led.anisotropy = 16; /* 32 LEDs x 5 over 4 modules: P8, 40 x 40 LEDs a module */
  const seamTex = tex(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.19)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { const p = i * w / 4; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, h); x.moveTo(0, p); x.lineTo(w, p); x.stroke(); } });
  const ledM = std(0xffffff, 0.05, 0.5, { map: led }), seamM = new THREE.MeshBasicMaterial({ map: seamTex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 });
  const at = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) at.push([i - 1.5, j - 1.5]);
  const shared = [], add = (l, m, p) => shared.push([merge(l, p), m]);
  C.moduleParts().forEach(([l, m]) => add(l, m, at));
  [1, 3].forEach((k) => C.lidParts(k * Math.PI / 2).forEach(([l, m]) => add(l, m, at.filter((p) => p[1] === (k === 1 ? 1.5 : -1.5)))));
  add(C.gasketPart(0), gasketM, at.filter((p) => p[0] < 1.5).map((p) => [p[0] + 0.5, p[1]]));
  add(C.gasketPart(Math.PI / 2), gasketM, at.filter((p) => p[1] < 1.5).map((p) => [p[0], p[1] + 0.5]));
  const four = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) four.push([i - 1, j - 1]);
  C.xParts().forEach(([l, m]) => add(l, m, four));
  C.portParts().forEach(([l, m]) => add(l, m, [[-0.5, -1.5]]));

  /* M8: washer, 13 mm hex head and shank along +x from the head; the joint is at x = 0, where the two lugs meet face to face.
     The bolt screws into the second lug: no nut, only the tip shows on the far side */
  const cx = (r, len, x, n) => new THREE.CylinderGeometry(r * mm, r * mm, len * mm, n).rotateZ(Math.PI / 2).translate(x, 0, 0), out = 0.0262, w16 = 1.6 * mm;
  const threads = (r, x0, x1) => { const P = [], n = Math.round((x1 - x0) / (1.25 * mm)); for (let i = 0; i <= n * 2; i++) P.push(new THREE.Vector2((i % 2 ? r : r - 0.75) * mm, x0 + (x1 - x0) * i / (n * 2))); return new THREE.LatheGeometry(P, 14).rotateZ(-Math.PI / 2); };
  const tipX = out + 2.6 * mm, tipG = () => new THREE.CylinderGeometry(3.2 * mm, 4.1 * mm, 0.8 * mm, 20).rotateZ(-Math.PI / 2).translate(tipX + 0.4 * mm, 0, 0);
  const headG = () => [cx(7.5, 4.7, -out - w16 - 2.35 * mm, 6), new THREE.CylinderGeometry(6.2 * mm, 7.5 * mm, 0.7 * mm, 6).rotateZ(Math.PI / 2).translate(-out - w16 - 5.05 * mm, 0, 0), cx(8, 1.6, -out - w16 / 2, 20)];
  const shankG = () => [threads(4.2, -out - w16, tipX), tipG()];
  const fixed = (l, turn) => l.map((g) => g.rotateZ(turn).translate(0, 0, -0.043));
  const up = [], lev = []; at.forEach(([x, y]) => [1, -1].forEach((k) => { if (x < 1.5) up.push([x + 0.5, y + k * 0.262]); if (y < 1.5) lev.push([x + k * 0.24, y + 0.5]); }));
  [[up, 0], [lev, -Math.PI / 2]].forEach(([p, a]) => { add(fixed(headG(), a), steel, p); add(fixed([cx(4.2, (tipX + out + w16) / mm, (tipX - out - w16) / 2, 12), tipG()], a), thread, p); });

  const section = (side) => {
    const g = new THREE.Group(), s = new THREE.Group(); g.add(s); s.position.set(0, 2.004, 0.1305); /* origin: the bottom edge at the back of the cabinet */
    shared.forEach(([geo, m]) => s.add(mesh(geo, m, m === mats.cast || m === mats.tile || m === mats.lidM)));
    C.lidParts(side > 0 ? Math.PI : 0).forEach(([l, m]) => s.add(mesh(merge(l, at.filter((p) => p[0] === -side * 1.5)), m, false)));
    const f = mesh(new THREE.PlaneGeometry(4, 4), ledM, false); f.position.z = 0.1355; s.add(f);
    const f2 = mesh(new THREE.PlaneGeometry(4, 4), seamM, false); f2.position.z = 0.1358; s.add(f2);
    const edge = at.filter((p) => p[0] === side * 1.5), ring = (w, h, w2, h2, d) => { const r = rect(w, h, 0.012); r.holes.push(ductRect(THREE.Path, w2, h2, 0.01)); return new THREE.ExtrudeGeometry(r, { depth: d, bevelEnabled: false, curveSegments: 6 }).rotateY(Math.PI / 2).translate(0.5, 0, -0.03); };
    const seal = new THREE.Group();
    if (side > 0) seal.add(mesh(merge([ring(0.142, 0.2, 0.126, 0.184, 0.0055), ring(0.114, 0.172, 0.1, 0.158, 0.0055)], edge), rubber)); /* rubber seal */
    else { const flip = ring(0.166, 0.245, 0.092, 0.155, 0.0042).rotateZ(Math.PI); seal.add(mesh(merge([flip], edge), gasketM)); } /* its mate: a bare metal gasket */
    s.add(glowing(seal)); g.userData.seal = seal; g.userData.body = s; return g; };

  const m8 = () => { const g = new THREE.Group(), b = new THREE.Group(); b.add(mesh(merge(headG(), [[0, 0]]), steel), mesh(merge(shankG(), [[0, 0]]), thread)); g.add(b); g.userData = { b }; return glowing(g); };
  /* M10 x 20, black, 17 mm head. Origin on the face it clamps; the head stands towards -z */
  const m10geo = merge([new THREE.CylinderGeometry(9.8 * mm, 9.8 * mm, 5.4 * mm, 6).rotateX(Math.PI / 2).translate(0, 0, -2.7 * mm), new THREE.CylinderGeometry(9.7 * mm, 8.2 * mm, 1 * mm, 6).rotateX(Math.PI / 2).translate(0, 0, -5.9 * mm)], [[0, 0]]);
  const m10shank = threads(5, 0, 20 * mm).rotateY(-Math.PI / 2);
  const m10 = () => { const g = new THREE.Group(); g.add(mesh(m10geo, mats.x10M), mesh(m10shank, mats.x10M)); return glowing(g); };
  const xb = C.xParts()[0], xgeo = merge(xb[0], [[0, 0]]).translate(0, 0, 0.1415);
  const xBracket = () => { const g = new THREE.Group(); g.add(mesh(xgeo, xb[1])); return glowing(g); }; /* origin on its outer face */
  const lgeo = (() => { const w = 0.476, r = 0.045, sh = (y0, y1) => { const p = new THREE.Shape(); p.moveTo(-w / 2, y1); p.lineTo(-w / 2, y0 + r); p.absarc(-w / 2 + r, y0 + r, r, Math.PI, Math.PI * 1.5, false); p.lineTo(w / 2 - r, y0); p.absarc(w / 2 - r, y0 + r, r, -Math.PI / 2, 0, false); p.lineTo(w / 2, y1); return p; };
    const leg = sh(-0.19, 0.034), tab = sh(-0.36, 0); [-0.1, 0.1].forEach((x) => leg.holes.push(new THREE.Path().absarc(x, -0.1, 5.5 * mm, 0, Math.PI * 2, true))); [-0.124, 0.124].forEach((x) => { const h = new THREE.Path(); h.absarc(x + 0.012, -0.235, 0.024, -Math.PI / 2, Math.PI / 2, false); h.absarc(x - 0.012, -0.235, 0.024, Math.PI / 2, Math.PI * 1.5, false); tab.holes.push(h); });
    return merge([ext(leg, 0.019, 0.0015).translate(0, 0, -0.019), ext(tab, 0.019, 0.0015).rotateX(Math.PI / 2).translate(0, 0.034, 0)], [[0, 0]]); })();
  const lBracket = () => { const g = new THREE.Group(); g.add(mesh(lgeo, bracketM)); return glowing(g); }; /* origin: display edge, outer face of the bosses */

  /* 13 mm ratcheting wrench: ring round the origin, bolt axis along x, handle towards -z */
  const wrench = (() => { const g = new THREE.Group(), i = new THREE.Group(); g.add(i); i.rotation.y = Math.PI / 2; const P = (pts) => new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0] * mm, p[1] * mm)));
    const hex = (r) => { const p = new THREE.Path(); for (let k = 0; k < 6; k++) { const a = -k * Math.PI / 3 + Math.PI / 6; p[k ? 'lineTo' : 'moveTo'](r * mm * Math.cos(a), r * mm * Math.sin(a)); } p.closePath(); return p; };
    const ring = new THREE.Shape().absarc(0, 0, 13 * mm, 0, Math.PI * 2, false); ring.holes.push(hex(7.9)); i.add(mesh(ext(ring, 9 * mm, 0.8 * mm, 28).translate(0, 0, -4.5 * mm), steel));
    const rim = new THREE.Shape().absarc(0, 0, 11 * mm, 0, Math.PI * 2, false); rim.holes.push(new THREE.Path().absarc(0, 0, 9.3 * mm, 0, Math.PI * 2, true)); i.add(mesh(ext(rim, 9.8 * mm, 0, 28).translate(0, 0, -4.9 * mm), mats.x10M));
    i.add(mesh(ext(P([[10, -5.5], [24, -4.8], [138, -5.8], [150, -9], [150, 9], [138, 5.8], [24, 4.8], [10, 5.5]]), 6 * mm, 1.4 * mm).translate(0, 0, -3 * mm), steel));
    const groove = mesh(ext(rect(96 * mm, 5 * mm, 2.4 * mm), 6.3 * mm).translate(80 * mm, 0, -3.15 * mm), std(0x74797e, 0.9, 0.5)); i.add(groove);
    const jaw = P([[142, -7], [152, -14], [166, -15], [178, -9.5], [176, -6.7], [160, -6.7], [157, 0], [160, 6.7], [176, 6.7], [178, 9.5], [166, 15], [152, 14], [142, 7]]); i.add(mesh(ext(jaw, 7.5 * mm, 1 * mm).translate(0, 0, -3.75 * mm), steel)); return g; })();

  /* cordless drill with a 17 mm socket: the socket's mouth is at the origin, the tool reaches back along -z, grip down */
  const drill = (() => { const g = new THREE.Group(), spin = new THREE.Group(); g.add(spin); const dark = std(0x08090b, 0.1, 0.55), grip = std(0x040405, 0, 0.85), tint = std(0x01323c, 0.1, 0.42), gun = std(0x33363a, 0.85, 0.3), chr = std(0xb9bdc2, 0.95, 0.2);
    const cz = (r0, r1, z0, z1, n = 40) => new THREE.CylinderGeometry(r0 * mm, r1 * mm, (z1 - z0) * mm, n).rotateX(-Math.PI / 2).translate(0, 0, -(z0 + z1) / 2 * mm); /* r0 at z1, r1 at z0 (nearer the bolt) */
    const sk = new THREE.Shape().absarc(0, 0, 12.6 * mm, 0, Math.PI * 2, false); { const p = new THREE.Path(); for (let k = 0; k < 6; k++) { const a = -k * Math.PI / 3 + Math.PI / 2; p[k ? 'lineTo' : 'moveTo'](10.2 * mm * Math.cos(a), 10.2 * mm * Math.sin(a)); } p.closePath(); sk.holes.push(p); }
    spin.add(mesh(ext(sk, 14 * mm, 0.6 * mm, 30).translate(0, 0, -14 * mm), chr), mesh(cz(9, 12.6, 14, 30), chr), mesh(cz(6, 6, 30, 48), gun));
    { const mk = mesh(new THREE.BoxGeometry(3 * mm, 0.5 * mm, 22 * mm).translate(0, 12.5 * mm, -11 * mm), std(0x23262a, 0.4, 0.5)); spin.add(mk); }
    spin.add(mesh(cz(20, 13, 48, 62), gun), mesh(cz(21, 21, 62, 84), dark)); for (let k = 0; k < 12; k++) { const r = mesh(new THREE.BoxGeometry(3 * mm, 2 * mm, 18 * mm).translate(0, 21 * mm, -73 * mm), dark); r.rotation.z = k * Math.PI / 6; spin.add(r); }
    g.add(mesh(cz(25, 22, 84, 92), gun), mesh(cz(29, 26, 92, 104), dark), mesh(cz(31, 29.5, 104, 122), tint), mesh(cz(32, 31, 122, 196), dark), mesh(cz(24, 32, 196, 210), dark));
    for (let k = 0; k < 5; k++) [1, -1].forEach((s) => { const v = mesh(new THREE.BoxGeometry(2 * mm, 16 * mm, 3 * mm), grip); v.position.set(s * 31.4 * mm, 4 * mm, -(152 + k * 8) * mm); g.add(v); });
    const side = (pts, w, m, bev = 5) => { const s = new THREE.Shape(); s.moveTo(pts[0][0] * mm, pts[0][1] * mm); s.splineThru(pts.slice(1).concat([pts[0]]).map((p) => new THREE.Vector2(p[0] * mm, p[1] * mm))); const o = mesh(ext(s, w * mm, bev * mm, 6).translate(0, 0, -w / 2 * mm).rotateY(Math.PI / 2), m); g.add(o); return o; };
    side([[130, -18], [182, -18], [178, -60], [186, -112], [188, -136], [138, -136], [140, -104], [134, -62]], 40, grip, 8); side([[121, -36], [133, -34], [134, -58], [124, -56]], 15, tint, 3);
    const box = (w, h, d, y, z, m, r = 5) => { const o = mesh(ext(rect(w * mm, d * mm, r * mm), h * mm, 2.5 * mm, 6).rotateX(-Math.PI / 2).translate(0, y * mm, -z * mm), m); g.add(o); };
    box(62, 16, 96, -150, 160, dark); box(68, 44, 112, -195, 158, grip); box(69, 6, 100, -176, 158, tint);
    g.userData.spin = spin; return g; })();

  /* the crate: plywood on battens, standing on three skids */
  const R = rnd(4127), ply = tex(1024, 1024, (x, w, h) => { x.fillStyle = '#c99f69'; x.fillRect(0, 0, w, h); for (let i = 0; i < 520; i++) { const y = R() * h, a = 0.03 + R() * 0.09; x.strokeStyle = (R() < 0.6 ? 'rgba(112,70,28,' : 'rgba(255,226,178,') + a + ')'; x.lineWidth = 0.6 + R() * 3; x.beginPath(); x.moveTo(0, y); const b = (R() - 0.5) * 34, p = R() * 6; for (let k = 0; k <= 16; k++) x.lineTo(k * w / 16, y + Math.sin(k * 0.45 + p) * b * 0.45); x.stroke(); }
    for (let i = 0; i < 7; i++) { const X = R() * w, Y = R() * h, r = 7 + R() * 11; for (let k = 5; k > 0; k--) { x.strokeStyle = 'rgba(92,52,18,' + (0.1 + 0.05 * (5 - k)) + ')'; x.lineWidth = 2; x.beginPath(); x.ellipse(X, Y, r * k * 0.5, r * k * 0.24, 0.05, 0, 7); x.stroke(); } } });
  ply.wrapS = ply.wrapT = THREE.RepeatWrapping;
  const wood = std(0xffffff, 0, 0.78, { map: ply }), batten = std(0xd9c4a6, 0, 0.8, { map: ply }), foam = std(0xf2f3f1, 0, 0.95), beam = std(0xd9b486, 0, 0.82, { map: ply });
  const uvBox = (w, h, d) => { const g = new THREE.BoxGeometry(w, h, d), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; const tall = h > w && h > d; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i); let a = Math.abs(n.getX(i)) > 0.5 ? [Z, Y] : Math.abs(n.getY(i)) > 0.5 ? [X, Z] : [X, Y]; if (tall && Math.abs(n.getY(i)) < 0.5) a = [a[1], a[0]]; u.setXY(i, a[0] / 3.2 + 0.37, a[1] / 3.2 + 0.21); } return g; };
  const bx = (g, m, w, h, d, x, y, z) => { const o = mesh(uvBox(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
  const crate = (() => { const g = new THREE.Group(), w = 4.62, h = 4.46, d = 1.5, y0 = 0.36, t = 0.05, shell = new THREE.Group(), front = new THREE.Group(), lid = new THREE.Group(); g.add(shell, front, lid);
    [-1.95, 0, 1.95].forEach((x) => { [-0.6, 0.6].forEach((z) => bx(shell, beam, 0.42, 0.28, 0.32, x, 0.14, z)); }); bx(shell, batten, w, 0.08, d, 0, 0.32, 0);
    bx(shell, wood, w, h, t, 0, y0 + h / 2, d / 2 - t / 2); [-1, 1].forEach((s) => { bx(shell, wood, t, h, d - 2 * t, s * (w / 2 - t / 2), y0 + h / 2, 0); [-1, 1].forEach((q) => bx(shell, batten, 0.05, h, 0.2, s * (w / 2 + 0.025), y0 + h / 2, q * (d / 2 - 0.1))); [0.1, h - 0.1].forEach((y) => bx(shell, batten, 0.05, 0.2, d - 0.4, s * (w / 2 + 0.025), y0 + y, 0)); });
    bx(front, wood, w, h, t, 0, h / 2, 0); [-1, 1].forEach((s) => bx(front, batten, 0.24, h, 0.055, s * (w / 2 - 0.12), h / 2, -0.052)); [0.12, h - 0.12].forEach((y) => bx(front, batten, w - 0.48, 0.24, 0.055, 0, y, -0.052)); front.position.set(0, y0, -d / 2 + t / 2);
    const mark = tex(1400, 1000, (x, W2, H2) => { x.clearRect(0, 0, W2, H2); x.fillStyle = 'rgba(28,20,12,.86)'; const arrow = (X, Y) => { x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 90, Y + 120); x.lineTo(X + 36, Y + 120); x.lineTo(X + 36, Y + 270); x.lineTo(X - 36, Y + 270); x.lineTo(X - 36, Y + 120); x.lineTo(X - 90, Y + 120); x.fill(); }; arrow(170, 60); arrow(390, 60); x.fillRect(70, 350, 420, 22);
      /* a stemmed glass: fragile */ x.lineWidth = 20; x.strokeStyle = x.fillStyle; x.beginPath(); x.moveTo(1130, 70); x.lineTo(1150, 200); x.quadraticCurveTo(1160, 240, 1210, 240); x.quadraticCurveTo(1260, 240, 1270, 200); x.lineTo(1290, 70); x.closePath(); x.fill(); x.fillRect(1200, 235, 20, 110); x.fillRect(1130, 345, 160, 24);
      x.textAlign = 'center'; x.font = '800 128px Montserrat, Archivo, Arial, sans-serif'; x.fillText('LED SIGN CITY', W2 / 2, 640); x.font = '700 62px Montserrat, Archivo, Arial, sans-serif'; x.fillText('THIS SIDE UP', W2 / 2, 760); x.fillText('4 \u00d7 8 FT  \u00b7  2 SECTIONS', W2 / 2, 860); });
    const mk = mesh(new THREE.PlaneGeometry(3.3, 2.357).rotateY(Math.PI), std(0xffffff, 0, 0.8, { map: mark, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }), false); mk.position.set(0, h / 2, -0.027); front.add(mk);
    bx(lid, wood, w + 0.1, t, d + 0.1, 0, t / 2, 0); [-1, 1].forEach((s) => bx(lid, batten, 0.24, 0.055, d + 0.1, s * (w / 2 - 0.2), t + 0.027, 0)); lid.position.set(0, y0 + h, 0);
    const pads = new THREE.Group(); [-1.55, 1.55].forEach((x) => { const o = bx(pads, foam, 0.7, 0.26, d - 0.14, x, 0, 0); void o; }); pads.position.set(0, y0 + h - 0.15, 0); g.add(pads);
    [-1.55, 1.55].forEach((x) => bx(shell, foam, 0.7, 0.1, d - 0.14, x, y0 + 0.03, 0)); [-1, 1].forEach((s) => bx(shell, foam, 0.16, 2.6, d - 0.14, s * 2.17, y0 + 2.2, 0));
    const screws = [[-1, 1], [1, 1], [1, 0], [-1, 0]].map(([s, k]) => { const o = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(9 * mm, 9 * mm, 5 * mm, 6).rotateX(Math.PI / 2).translate(0, 0, -2.5 * mm), steel); const q = mesh(new THREE.CylinderGeometry(3 * mm, 2 * mm, 50 * mm, 10).rotateX(Math.PI / 2).translate(0, 0, 25 * mm), thread); o.add(b, q); o.userData.home = V(s * (w / 2 - 0.12), y0 + (k ? h - 0.12 : 0.12), -d / 2 - 0.055); g.add(o); return o; });
    g.userData = { front, lid, pads, shell, screws, y0, h, d }; return g; })();

  /* a hand pallet truck: its forks run in under the crate from behind */
  const truck = (() => { const g = new THREE.Group(), fork = new THREE.Group(), handle = new THREE.Group(), paint = std(0x9a3a02, 0.2, 0.42), blk = std(0x050506, 0, 0.6), st = std(0x2c2f33, 0.8, 0.4), wheels = []; g.add(fork);
    const b = (p, m, w, h, d, x, y, z) => { const o = mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
    [-0.85, 0.85].forEach((x) => { b(fork, paint, 0.46, 0.14, 2.0, x, 0.32, 0.35); const k = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.3, 24).rotateZ(PI2), blk); k.position.set(x, 0.11, -0.42); g.add(k); wheels.push(k); });
    b(fork, paint, 2.16, 0.5, 0.22, 0, 0.5, 1.44); b(fork, paint, 1.0, 0.62, 0.18, 0, 1.0, 1.5); const cyl = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 24), st); cyl.position.set(0, 0.95, 1.8); g.add(cyl); b(g, blk, 0.7, 0.16, 0.42, 0, 0.45, 1.8);
    [-0.2, 0.2].forEach((x) => { const k = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.18, 32).rotateZ(PI2), blk); k.position.set(x, 0.28, 1.8); g.add(k); wheels.push(k); });
    handle.position.set(0, 1.35, 1.8); g.add(handle); const rod = mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.4, 18), blk); rod.position.y = 1.2; handle.add(rod); const loop = mesh(new THREE.TorusGeometry(0.3, 0.05, 12, 40), blk); loop.position.y = 2.65; handle.add(loop); b(handle, paint, 0.22, 0.3, 0.12, 0, 2.3, 0);
    handle.traverse((o) => { o.castShadow = false; }); g.userData = { fork, handle, wheels }; return g; })();
  const block = () => mesh(uvBox(0.44, 0.5, 0.7), beam);
  const mat = (() => { const g = new THREE.Group(); const o = mesh(ext(rect(5.4, 2.5, 0.12), 0.04, 0.008, 8).rotateX(-Math.PI / 2), std(0x14171b, 0, 0.95)); g.add(o); return g; })();
  return { section, m8, m10, xBracket, lBracket, wrench, drill, crate, truck, block, mat, mesh, std, mm, V };
};

}
{
window.W ||= {};
/* the whole assembly as one function of time. Scenes only choose their camera and their words */
W.BEATS = [['crate', 7.2], ['unbox', 14.4], ['stand', 9.6], ['kit', 7.2], ['edges', 7.2], ['join', 7.2], ['bolt', 7.2], ['wrench', 9.6], ['bolts', 9.6], ['xplate', 4.8], ['xdrill', 9.6], ['xall', 9.6], ['lplate', 7.2], ['ldrill', 7.2], ['lall', 14.4], ['done', 12]];
W.AT = {}; W.BEATS.reduce((a, [id, d]) => ((W.AT[id] = a), a + d), 0);

W.film = function (THREE, plate, w, h) {
  const K = W.things(THREE, plate), { mm, V } = K, T0 = W.AT, PI = Math.PI;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => cl((t - a) / (b - a)), lerp = (a, b, p) => a + (b - a) * p;
  const eio = (x) => x * x * x * (x * (x * 6 - 15) + 10), eo = (x) => 1 - Math.pow(1 - x, 3), ei = (x) => x * x * x;
  /* keys: [time, value or list, ease?]; eases into each key */
  const key = (K2, t) => { if (t <= K2[0][0]) return K2[0][1]; for (let i = 1; i < K2.length; i++) if (t < K2[i][0]) { const [a, A] = K2[i - 1], [b, B, e] = K2[i], p = (e || eio)((t - a) / (b - a)); return Array.isArray(A) ? A.map((v, k) => lerp(v, B[k], p)) : lerp(A, B, p); } return K2[K2.length - 1][1]; };
  const pulse = (t, a, hold = 0.9) => eio(seg(t, a, a + 0.35)) * (1 - eio(seg(t, a + 0.35 + hold, a + 1.15 + hold)));

  const R = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  R.setPixelRatio(W.quality || 1); R.setSize(w, h, false); R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, w / h, 0.05, 90);

  /* the studio: a softbox room for reflections, a warm-grey cyclorama to look at */
  { const e = new THREE.Scene(), room = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ color: 0x6d7174, side: THREE.BackSide })); e.add(room);
    const soft = (sx, sy, x, y, z, v) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sy), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v * 1.02), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    soft(9, 6, 0, 5.8, -3, 7); soft(5, 7, -9, 2, -5, 5); soft(4, 6, 9, 1.5, -4, 3.4); soft(8, 1.2, 0, 1.6, -9.5, 6); soft(7, 5, 2, 3, 9.5, 3.5); const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ color: 0x9a9c9d })); fl.rotation.x = -PI / 2; fl.position.y = -5.9; e.add(fl);
    const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(e, 0.02).texture; pm.dispose(); }
  const paper = 0xd9dbdc, bg = new THREE.Color(paper);
  { const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * vec4((viewMatrix * vec4(position * 40.0, 0.0)).xyz, 1.0); }',
      fragmentShader: 'varying vec3 p; float n(vec2 q){ return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ float y = normalize(p).y; vec3 lo = vec3(0.768, 0.776, 0.782), hi = vec3(0.905, 0.911, 0.914), c = mix(lo, hi, smoothstep(-0.02, 0.42, y)); gl_FragColor = vec4(c + (n(gl_FragCoord.xy) - 0.5) / 180.0, 1.0); }' });
    const s = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), m); s.frustumCulled = false; s.renderOrder = -10; scene.add(s); }
  { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 q; void main(){ q = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }',
      fragmentShader: 'varying vec3 q; float n(vec2 a){ return fract(sin(dot(a, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ float d = length(q.xz); vec3 c = mix(vec3(0.862, 0.866, 0.868), vec3(0.768, 0.776, 0.782), smoothstep(2.0, 17.0, d)); gl_FragColor = vec4(c + (n(gl_FragCoord.xy) - 0.5) / 180.0, 1.0 - smoothstep(17.0, 30.0, d)); }' });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(80, 80).rotateX(-PI / 2), m); f.position.y = -0.002; f.renderOrder = -9; scene.add(f); const s = new THREE.Mesh(new THREE.PlaneGeometry(80, 80).rotateX(-PI / 2), new THREE.ShadowMaterial({ opacity: 0.34, color: 0x10151c })); s.receiveShadow = true; s.renderOrder = -8; scene.add(s); }
  /* soft dark under what stands on the floor */
  const under = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(14,18,24,.62)'); g.addColorStop(0.45, 'rgba(14,18,24,.3)'); g.addColorStop(1, 'rgba(14,18,24,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); return () => { const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); o.position.y = 0.003; o.renderOrder = -7; scene.add(o); return o; }; })();
  const sun = new THREE.DirectionalLight(0xfff4e6, 2.1), fill = new THREE.DirectionalLight(0xdfeaff, 0.5); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 5; sun.shadow.bias = -0.0004; scene.add(sun, sun.target, fill, fill.target);

  /* the cast */
  const A = K.section(1), B = K.section(-1), sign = new THREE.Group(); sign.add(A, B); scene.add(sign, K.crate, K.truck, K.wrench, K.drill, K.mat);
  const cr = K.crate.userData, ua = under(), ub = under(), uc = under();
  const J = (x, y, z) => V(x, 2.004 + y, z); /* a point of the joined display: the middle of its back is x 0, y 0 */
  const M8 = [], M8at = []; [1.5, 0.5, -0.5, -1.5].forEach((r) => [0.262, -0.262].forEach((k) => M8at.push(J(0, r + k, 0.0875))));
  const F8 = 2; /* the one we follow */
  M8at.forEach((p) => { const o = K.m8(); o.userData.p = p; sign.add(o); M8.push(o); });
  const XY = [1, 0, -1], X = XY.map((y) => { const o = K.xBracket(); o.userData.p = J(0, y, -0.011); sign.add(o); return o; }), QUAD = [[0.1, 0.1], [-0.1, -0.1], [-0.1, 0.1], [0.1, -0.1]];
  const XB = X.map((o) => QUAD.map(([x, y]) => { const b = K.m10(); b.userData.p = o.userData.p.clone().add(V(x, y, 0)); sign.add(b); return b; }));
  /* L brackets: every second joint, right round. Clockwise from the top, seen from behind; the first is the one we follow */
  const LP = [[1, 2, 0], [-1, 2, 0], [-3, 2, 0], [-4, 1, PI / 2], [-4, -1, PI / 2], [-3, -2, PI], [-1, -2, PI], [1, -2, PI], [3, -2, PI], [4, -1, -PI / 2], [4, 1, -PI / 2], [3, 2, 0]];
  const L = LP.map(([x, y, a]) => { const o = K.lBracket(); o.userData.p = J(x, y, 0.0015); o.rotation.z = a; sign.add(o); return o; });
  const LB = L.map((o, i) => [-0.1, 0.1].map((x) => { const b = K.m10(), a = LP[i][2]; b.userData.p = o.userData.p.clone().add(V(x * Math.cos(a) + 0.1 * Math.sin(a), x * Math.sin(a) - 0.1 * Math.cos(a), -0.019)); sign.add(b); return b; }));
  const blocks = [-3.62, -2, 0, 2, 3.62].filter((x) => x).map((x) => { const o = K.block(); o.userData.x = x; scene.add(o); return o; });

  /* when each thing happens */
  const t = T0, at = {};
  at.m8 = M8.map((_, i) => i === F8 ? { in: t.bolt + 0.6, turn: t.bolt + 3.6, a: t.wrench + 1.5, b: t.wrench + 7.1 } : null);
  { let k = 0; M8.forEach((_, i) => { if (i !== F8) { at.m8[i] = { in: t.bolts + 0.35 + k * 0.17, turn: t.bolts + 1.84 + k * 0.17, a: t.bolts + 2.5 + k * 0.72, b: t.bolts + 3.02 + k * 0.72, quick: 1 }; k++; } }); }
  at.m8glow = t.bolts + 7.7;
  at.x = [t.xplate + 0.5, t.xall + 0.5, t.xall + 0.8];
  at.xb = X.map((_, i) => QUAD.map((_, k) => i === 0 ? { in: t.xdrill + 0.35 + k * 0.42, a: t.xdrill + 2.75 + k * 1.3, b: t.xdrill + 3.7 + k * 1.3 } : { in: t.xall + 1.75 + (i - 1) * 0.3 + k * 0.12, a: t.xall + 3.1 + ((i - 1) * 4 + k) * 0.52, b: t.xall + 3.46 + ((i - 1) * 4 + k) * 0.52, quick: 1 }));
  at.xglow = t.xall + 7.75;
  at.raise = [t.xall + 9.6 - 0.01, t.lplate + 1.9];
  at.l = L.map((_, i) => i === 0 ? t.lplate + 3.4 : t.lall + 0.4 + (i - 1) * 0.17);
  at.lb = L.map((_, i) => [0, 1].map((k) => i === 0 ? { in: t.ldrill + 0.3 + k * 0.45, a: t.ldrill + 2.1 + k * 1.75, b: t.ldrill + 3.3 + k * 1.75 } : { in: t.lall + 1.6 + (i - 1) * 0.17 + k * 0.1, a: t.lall + 4.1 + (i - 1) * 0.72 + k * 0.33, b: t.lall + 4.34 + (i - 1) * 0.72 + k * 0.33, quick: 1 }));
  at.lglow = t.lall + 12.35;

  /* tools go from job to job: [arrive, start, end, target] */
  const visits = (list) => list.sort((a, b) => a.a - b.a);
  const wv = visits(M8.map((o, i) => ({ a: at.m8[i].a, b: at.m8[i].b, p: o.userData.p, quick: at.m8[i].quick })));
  const dv = visits([...XB.flatMap((r, i) => r.map((o, k) => ({ ...at.xb[i][k], p: o.userData.p, g: 'x' + (i ? 1 : 0) }))), ...LB.flatMap((r, i) => r.map((o, k) => ({ ...at.lb[i][k], p: o.userData.p, g: 'l' + (i ? 1 : 0) })))]);

  const place = (o, x, y, z) => o.position.set(x, y, z);
  function sections(T) {
    const u = t.unbox, s = t.stand, e = t.edges, j = t.join;
    /* [x, bottom, z, tilt]: tilt leans the display back on to its cabinet */
    const LEAN = 0.3;
    const a = key([[u, [0, 0, -0.24, 0]], [u + 6.2, [0, 0, -0.24, 0]], [u + 7.2, [0, 0, -0.24, LEAN]], [u + 7.35, [0, 0, -0.24, LEAN]], [u + 9.9, [0, 0, -7.2, LEAN]], [u + 11.3, [-2.62, 0, -7.2, LEAN]], [s, [-2.62, 0, -7.2, LEAN]], [s + 0.01, [-2.62, 0, 0, LEAN]], [s + 2.0, [-2.62, 0, 0, LEAN]], [s + 4.0, [-2.62, 0, 0, 0]], [e, [-2.62, 0, 0, 0]], [e + 0.01, [-2, 0, 0, 0]]], T);
    const b = key([[u, [0, 0, 0.36, 0]], [u + 8.7, [0, 0, 0.36, 0]], [u + 9.7, [0, 0, 0.36, LEAN]], [u + 9.85, [0, 0, 0.36, LEAN]], [u + 12.4, [0, 0, -5.6, LEAN]], [u + 13.5, [2.62, 0, -5.7, LEAN]], [u + 14.3, [2.62, 0, -7.2, LEAN]], [s, [2.62, 0, -7.2, LEAN]], [s + 0.01, [2.62, 0, 0, LEAN]], [s + 3.4, [2.62, 0, 0, LEAN]], [s + 5.4, [2.62, 0, 0, 0]], [e, [2.62, 0, 0, 0]], [j + 0.4, [2.62, 0, 0, 0]], [j + 2.7, [2.03, 0, 0, 0]], [j + 3.3, [2.03, 0, 0, 0]], [j + 4.0, [2, 0, 0, 0], ei]], T);
    /* the open front is a ramp: from the crate's floor down to the ground */
    const ramp = (z) => z > -0.62 ? 0.425 : z > -0.9 ? lerp(0.375, 0.425, (z + 0.9) / 0.28) : Math.max(0, 0.388 + 0.075 * (z + 0.725));
    if (T < s) { a[1] = ramp(a[2]); b[1] = ramp(b[2]); }
    [[A, a], [B, b]].forEach(([o, k]) => { place(o, k[0], k[1], k[2]); o.rotation.x = -k[3]; });
    const lift = 0.5 * key([[at.raise[0], 0], [at.raise[1], 1]], T); sign.position.y = lift;
    blocks.forEach((o, i) => { const p = eo(seg(T, at.raise[0] + 0.5 + i * 0.08, at.raise[1] - 0.05)); o.visible = T > at.raise[0]; place(o, o.userData.x, 0.25, 0.13 + lerp(4.2, 0, p)); });
    [[ua, a], [ub, b]].forEach(([o, k]) => { o.visible = T >= s || k[2] < -5.0; const q = cl(1 - (k[1] + lift) / 1.1); o.scale.set(4.5, 1, 1.1); place(o, k[0], 0.003, k[2] + 0.12); o.material.opacity = q; });
    const g = pulse(T, e + 1.3, 1.5), g2 = pulse(T, e + 4.1, 1.5), g3 = pulse(T, j + 4.1, 1.3); A.userData.seal.userData.glow(Math.max(g, g3), 0.003); B.userData.seal.userData.glow(Math.max(g2, g3), 0.003);
  }
  function crate(T) {
    const u = t.unbox, g = K.crate, tr = K.truck; g.visible = T < t.stand; tr.visible = T < u; if (!g.visible) { uc.visible = false; return; }
    const roll = eio(seg(T, -2.0, 3.6)), up = 0.13 * (1 - eio(seg(T, 3.7, 4.5))), go = ei(seg(T, 4.8, 7.6)); place(g, 0, up, lerp(13, 0, roll)); place(tr, -5.5 * go, 0, lerp(13, 0, roll) + go * 26);
    tr.userData.fork.position.y = up - 0.13; tr.userData.wheels.forEach((o) => { o.rotation.x = -(lerp(13, 0, roll) + go * 26) / 0.13; }); tr.userData.handle.rotation.x = 0.5 - 0.22 * eio(seg(T, 3.7, 4.5)) + 0.3 * go;
    uc.visible = true; uc.scale.set(5.6, 1, 2.6); place(uc, 0, 0.003, g.position.z);
    cr.screws.forEach((o, i) => { const a = u + 0.75 + i * 0.62, p = seg(T, a, a + 0.42), q = seg(T, a + 0.42, a + 1.05); place(o, o.userData.home.x, o.userData.home.y - ei(q) * 0.9, o.userData.home.z - p * 0.16 - q * 0.25); o.rotation.z = p * PI * 8; o.rotation.x = q * 1.2; o.visible = q < 1; });
    const l = u + 3.5, p = eio(seg(T, l, l + 0.8)), q = eio(seg(T, l + 0.55, l + 2.0)); place(cr.lid, q * 7.6, cr.y0 + cr.h + p * 0.7 + Math.sin(q * PI) * 0.35, q * 0.8); cr.lid.rotation.z = -q * 0.28; cr.lid.visible = q < 1;
    const f = u + 4.5, fall = seg(T, f, f + 1.25), bang = seg(T, f + 1.25, f + 1.75); cr.front.rotation.x = -(PI / 2 + 0.075) * ei(fall) * (fall < 1 ? 1 : 1) + (bang > 0 && bang < 1 ? Math.sin(bang * PI) * 0.035 * (1 - bang) : 0);
    const c = eio(seg(T, l + 1.5, l + 2.9)); place(cr.pads, c * 8, cr.y0 + cr.h - 0.15 + Math.sin(Math.min(1, c * 1.6) * PI / 2) * 0.55, 0); cr.pads.visible = c < 1;
    const out = eio(seg(T, u + 12.4, u + 14.4)); void out;
  }
  function kitLayout(T) { /* the parts, laid out on a mat in front of the sign */
    const on = T >= t.kit && T < t.edges; K.mat.visible = on; if (!on) return false; place(K.mat, 0, 0, -8); const drop = (o, x, z, i, rx, ry, rz, y) => { const p = seg(T, t.kit + 0.15 + i, t.kit + 0.75 + i), f = eo(p); o.visible = p > 0; place(o, x, 0.04 + y + (1 - f) * 0.55, -8 + z); o.rotation.set(rx, ry, rz, 'XYZ'); };
    M8.forEach((o, i) => { drop(o, 2.2 - (i % 4) * 0.2, -0.62 + Math.floor(i / 4) * 0.26, i * 0.03, 0, PI / 2, 0, 8 * mm); o.userData.b.position.set(0, 0, 0); o.userData.b.rotation.x = 0.52; });
    X.forEach((o, i) => drop(o, 1.05 - i * 0.36, -0.5, 0.5 + i * 0.06, PI / 2, 0, 0, 0.012));
    L.forEach((o, i) => drop(o, 2.2 - (i % 6) * 0.54, 0.42 + Math.floor(i / 6) * 0.52, 0.9 + i * 0.04, 0, 0, 0, 0.19));
    [...XB.flat(), ...LB.flat()].forEach((o, i) => drop(o, -0.62 - (i % 9) * 0.115, -0.72 + Math.floor(i / 9) * 0.15, 1.3 + i * 0.012, -PI / 2, 0, 0, 7 * mm + 0.0));
    const w = eo(seg(T, t.kit + 1.9, t.kit + 2.6)), d = eo(seg(T, t.kit + 2.2, t.kit + 2.9)); K.wrench.visible = w > 0; place(K.wrench, -2.15, 0.055 + (1 - w) * 0.5, -8 - 0.72); K.wrench.rotation.set(0, PI, PI / 2); K.drill.visible = d > 0; place(K.drill, -2.2, 0.145 + (1 - d) * 0.5, -8 + 0.55); K.drill.rotation.set(0, -PI / 2 + 0.0, -PI / 2, 'YXZ');
    return true;
  }
  function fasteners(T) {
    M8.forEach((o, i) => { const q = at.m8[i], { b } = o.userData, k = q.quick ? 0.55 : 1; o.visible = T >= q.in; o.position.copy(o.userData.p); o.rotation.set(0, 0, 0);
      const come = eio(seg(T, q.in, q.in + 1.5 * k)), push = eio(seg(T, q.in + 1.5 * k, q.in + 2.7 * k)), slack = 5 * mm, tight = q.quick ? eio(seg(T, q.a + 0.06, q.b - 0.04)) : ratchet(T, q).p;
      /* through the first lug by hand, screwed into the second one, then tightened */
      const s2 = eio(seg(T, q.turn, q.turn + (q.quick ? 0.55 : 2.6))), enter = 11.5 * mm;
      b.position.set(-0.078 * (1 - push) - (lerp(enter, slack, s2)) * (1 - tight) * push, 0, -(1 - come) * 0.62); b.rotation.x = s2 * PI * 8 + (q.quick ? tight * PI * 2.5 : ratchet(T, q).turn);
      o.userData.glow(Math.max(i === F8 ? pulse(T, t.wrench + 7.75, 0.75) : 0, pulse(T, at.m8glow, 0.75)), T > t.bolts ? 0.014 : 0.004); });
    const m10 = (o, q) => { const k = q.quick ? 0.5 : 1; o.visible = T >= q.in; const come = eio(seg(T, q.in, q.in + 1.1 * k)), tight = q.quick ? eio(seg(T, q.a + 0.04, q.b - 0.03)) : eio(seg(T, q.a + 0.12, q.b - 0.1)), left = 11 * mm; o.position.copy(o.userData.p).add(V(0, 0, -(1 - come) * 0.7 - left * (1 - tight))); o.rotation.set(0, 0, come * PI * (q.quick ? 1 : 3) + tight * PI * 12); };
    X.forEach((o, i) => { const p = eio(seg(T, at.x[i], at.x[i] + 1.5)); o.visible = T >= at.x[i]; o.position.copy(o.userData.p).add(V((1 - p) * 0.35, (1 - p) * 0.16, -(1 - p) * 1.15)); o.rotation.set(0, (1 - p) * -0.5, (1 - p) * -0.9); const g = Math.max(i === 0 ? pulse(T, t.xplate + 2.3, 1.0) : 0, i === 0 ? pulse(T, t.xdrill + 7.95, 0.6) : 0, pulse(T, at.xglow, 0.75)); o.userData.glow(g, 0.006); XB[i].forEach((b, k) => { m10(b, at.xb[i][k]); b.userData.glow(Math.max(i === 0 ? pulse(T, t.xdrill + 7.95, 0.6) : 0, pulse(T, at.xglow, 0.75)), 0.004); }); });
    L.forEach((o, i) => { const s = at.l[i], d = i ? 0.95 : 1.7, p = eio(seg(T, s, s + d)), a = LP[i][2], off = V(-Math.sin(a), Math.cos(a), 0).multiplyScalar((1 - p) * 0.45); o.visible = T >= s; o.position.copy(o.userData.p).add(off).add(V(0, 0, -(1 - eio(seg(T, s, s + d * 0.85))) * 0.8)); o.rotation.set(0, 0, a); const g = Math.max(i === 0 ? pulse(T, t.lplate + 5.2, 0.75) : 0, i === 0 ? pulse(T, t.ldrill + 5.55, 0.45) : 0, pulse(T, at.lglow, 0.8)); o.userData.glow(g, i || T > t.lall ? 0.012 : 0.006); LB[i].forEach((b, k) => { m10(b, at.lb[i][k]); b.userData.glow(Math.max(i === 0 ? pulse(T, t.ldrill + 5.55, 0.45) : 0, pulse(T, at.lglow, 0.8)), 0.004); }); });
  }
  /* a ratchet: the bolt turns on the pull and stays put on the way back */
  function ratchet(T, q) { const n = 5, u = seg(T, q.a, q.b) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i, sw = 1.05, pull = eio(cl(f / 0.62)), back = eio(cl((f - 0.62) / 0.38)), last = i === n - 1; return { p: 1 - Math.pow(1 - (i + pull) / n, 1.6), turn: (i + pull) * sw, swing: -sw / 2 + sw * (pull - (last ? 0 : back)) }; }
  function tools(T) {
    const w = K.wrench, d = K.drill; w.visible = d.visible = false; w.scale.setScalar(1);
    if (T >= t.wrench - 0.01 && T < t.xplate) { const i = Math.max(0, wv.findIndex((v) => T < v.b + (v.quick ? 0.06 : 1.0))), end = T > wv[wv.length - 1].b + 0.06, v = end ? wv[wv.length - 1] : wv[i], pr = wv[i - 1]; w.visible = true;
      const back = V(0, 0.05, -1.3); let p, sw;
      if (!v.quick) { const inn = eio(seg(T, t.wrench + 0.1, t.wrench + 1.35)), gone = eio(seg(T, v.b + 0.15, v.b + 1.0)); p = v.p.clone().add(back.clone().multiplyScalar(1 - inn + gone)); const r = ratchet(T, v); sw = r.swing; p.x += -0.04 - (1 - inn) * 0.0 - 5 * mm * (1 - r.p); w.rotation.z = 0; if (T > v.b + 1) w.visible = false; }
      else { const first = !pr || !pr.quick, a = first ? eio(seg(T, v.a - 0.9, v.a - 0.04)) : eio(seg(T, pr.b + 0.02, v.a - 0.02)), src = first ? v.p.clone().add(V(0, 0, -1.6)) : pr.p; p = src.clone().lerp(v.p, a); if (!first) p.z -= Math.sin(a * PI) * 0.2; sw = lerp(-0.5, 0.55, eio(seg(T, v.a, v.b))) * a + 0.55 * (1 - a) * (first ? 0 : 1); p.x -= 0.04; if (end) { const g = eio(seg(T, v.b + 0.06, v.b + 0.8)); p.z -= g * 1.8; sw = 0.55; if (g >= 1) w.visible = false; } if (T < v.a - 0.9 && first) w.visible = false; }
      w.position.copy(p).add(V(0, sign.position.y, 0)); w.rotation.set(sw, 0, 0); }
    if (T >= t.unbox && T < t.unbox + 3.6) { d.visible = true; const S = cr.screws.map((o, i) => ({ a: t.unbox + 0.75 + i * 0.62, b: t.unbox + 1.17 + i * 0.62, p: o.userData.home })); drive(T, S, 0.16); d.rotation.set(0, 0, 0); }
    else if (T >= t.xdrill + 1.6 && T < t.done) { const grp = T < t.xall ? 'x0' : T < t.lplate ? 'x1' : T < t.lall ? 'l0' : 'l1'; d.visible = drive(T, dv.filter((v) => v.g === grp), 0); d.position.y += sign.position.y; }
    function drive(T, S, away) { const first = S[0], last = S[S.length - 1]; if (T < first.a - 0.95 || T > last.b + 0.9) { d.visible = false; return false; }
      let i = S.findIndex((v) => T < v.b); if (i < 0) i = S.length - 1; const v = S[i], pr = S[i - 1], from = pr ? pr.p : v.p.clone().add(V(-0.1, -0.5, -1.9)), hop = pr ? Math.min(0.34, 0.06 + pr.p.distanceTo(v.p) * 0.16) : 0;
      const a = pr ? eio(seg(T, pr.b + 0.02, v.a - 0.01)) : eio(seg(T, v.a - 0.95, v.a)), p = from.clone().lerp(v.p, a); p.z -= Math.sin(a * PI) * hop; const run = seg(T, v.a, v.b); const tight = eio(seg(T, v.a + (v.quick ? 0.04 : 0.12), v.b - (v.quick ? 0.03 : 0.1))); p.z -= away ? -0.0 + run * away : 11 * mm * (1 - tight) * (a >= 1 || !pr ? 1 : a); p.z -= 0.5 * mm;
      if (T > last.b) { const g = eio(seg(T, last.b + 0.08, last.b + 0.9)); p.add(V(-0.3 * g, -0.7 * g, -2.2 * g)); }
      d.position.copy(p); d.userData.spin.rotation.z = (away ? -1 : 1) * S.reduce((s, q) => s + eio(seg(T, q.a, q.b)) * PI * 12, 0); d.rotation.set(0, 0, 0); return true; }
  }
  /* cameras: [scene seconds, eye, look, lens]. Seen from behind the sign: the camera is on -z, and +x is on the left */
  const ez = t.join, P8 = M8at[F8], PX = X[0].userData.p, PL = L[0].userData.p.clone().add(V(0, 0.5, 0));
  const CAM = {
    crate: [[0, [0, 2.7, -12.6], [0, 2.4, 0], 23], [3.0, [0, 2.7, -12.6], [0, 2.4, 0], 23], [7.2, [4.4, 3.1, -11.6], [0, 2.4, 0], 23]],
    unbox: [[0, [4.4, 3.1, -11.6], [0, 2.4, 0], 23], [3.2, [3.6, 3.2, -11.8], [0, 2.4, 0], 23], [5.6, [6.5, 4.0, -13.6], [0, 2.1, -0.9], 28], [7.6, [13.4, 3.7, -12.6], [0, 1.95, -2.6], 26], [10.6, [13.8, 3.9, -14.6], [0, 1.9, -3.6], 26], [14.4, [2.0, 4.6, -22.0], [0, 2.0, -4.0], 25]],
    stand: [[0, [-12.4, 2.3, -7.4], [-0.35, 2.05, 0.3], 25], [5.6, [-11.4, 2.5, -9.4], [-0.25, 2.05, 0.1], 25], [9.6, [-1.6, 2.9, -15.0], [0, 2.05, 0], 23]],
    kit: [[0, [0, 3.7, -12.7], [0, 0.1, -7.95], 27], [7.2, [0, 4.3, -12.1], [0, 0.1, -7.95], 27]],
    edges: [[0, [0.6, 3.1, -3.4], [0.05, 2.6, 0.05], 27], [1.2, [1.0, 2.78, -1.7], [0, 2.51, 0.08], 22], [3.6, [1.0, 2.78, -1.7], [0, 2.51, 0.08], 22], [4.6, [-0.42, 2.78, -1.75], [0.62, 2.51, 0.08], 22], [7.2, [-0.42, 2.78, -1.75], [0.62, 2.51, 0.08], 22]],
    join: [[0, [0.9, 2.9, -11.6], [0.31, 2.05, 0], 25], [2.7, [0.3, 2.8, -5.6], [0.02, 2.5, 0], 27], [4.0, [0.25, 2.75, -4.6], [0, 2.5, 0], 27], [7.2, [0.2, 2.75, -4.4], [0, 2.5, 0], 27]],
    bolt: [[0, [-0.62, P8.y + 0.42, -1.5], [0, P8.y, 0.05], 22], [2.6, [-0.5, P8.y + 0.26, -0.98], [0, P8.y, 0.08], 22], [3.6, [-0.5, P8.y + 0.26, -0.98], [0, P8.y, 0.08], 22], [5.2, [0.52, P8.y + 0.26, -1.0], [0, P8.y, 0.08], 22], [7.2, [0.5, P8.y + 0.24, -1.0], [0, P8.y, 0.08], 22]],
    wrench: [[0, [-1.05, P8.y + 0.5, -1.45], [-0.02, P8.y - 0.03, -0.12], 26], [7.2, [-0.95, P8.y + 0.44, -1.3], [-0.02, P8.y - 0.03, -0.1], 26], [8.4, [-0.52, P8.y + 0.27, -0.95], [0, P8.y, 0.07], 23], [9.6, [-0.5, P8.y + 0.26, -0.92], [0, P8.y, 0.07], 23]],
    bolts: [[0, [-1.35, 3.7, -2.9], [0, 3.25, 0], 32], [2.6, [-1.35, 3.7, -2.8], [0, 3.25, 0], 32], [7.0, [-1.35, 1.3, -2.8], [0, 0.9, 0], 32], [8.1, [-0.9, 2.4, -7.4], [0, 2.0, 0], 33], [9.6, [-0.8, 2.4, -7.4], [0, 2.0, 0], 33]],
    xplate: [[0, [0.95, PX.y + 0.45, -2.2], [0, PX.y, 0], 24], [4.8, [0.62, PX.y + 0.3, -1.6], [0, PX.y, 0], 23]],
    xdrill: [[0, [0.72, PX.y + 0.36, -1.7], [0, PX.y, 0], 24], [2.2, [1.5, PX.y + 0.62, -1.75], [0, PX.y - 0.05, -0.2], 28], [7.0, [1.45, PX.y + 0.66, -1.7], [0, PX.y - 0.05, -0.2], 28], [8.0, [0.5, PX.y + 0.28, -1.45], [0, PX.y, 0], 23], [9.6, [0.45, PX.y + 0.26, -1.4], [0, PX.y, 0], 23]],
    xall: [[0, [1.9, 2.6, -5.0], [0, 1.6, 0], 30], [7.2, [1.8, 2.3, -5.2], [0, 1.5, 0], 30], [8.2, [0.9, 2.4, -7.4], [0, 2.0, 0], 32], [9.6, [0.8, 2.4, -7.4], [0, 2.0, 0], 32]],
    lplate: [[0, [2.6, 3.0, -13.6], [0, 2.4, 0], 22.5], [2.0, [2.4, 3.2, -13.2], [0, 2.4, 0], 22.5], [3.6, [2.3, PL.y + 0.85, -3.4], [1.0, PL.y - 0.02, 0], 25], [7.2, [1.85, PL.y + 0.55, -2.25], [1.0, PL.y - 0.03, -0.05], 23]],
    ldrill: [[0, [1.8, PL.y + 0.55, -2.2], [1.0, PL.y - 0.05, -0.05], 23], [1.8, [2.55, PL.y + 0.8, -2.15], [1.0, PL.y - 0.12, -0.2], 28], [4.6, [2.5, PL.y + 0.8, -2.1], [1.0, PL.y - 0.12, -0.2], 28], [5.6, [1.6, PL.y + 0.5, -1.9], [1.0, PL.y - 0.05, -0.05], 23], [7.2, [1.55, PL.y + 0.48, -1.85], [1.0, PL.y - 0.05, -0.05], 23]],
    lall: [[0, [3.6, 3.6, -13.0], [0, 2.4, 0], 23], [11.4, [1.4, 3.2, -13.8], [0, 2.4, 0], 21.5], [14.4, [0.6, 3.0, -14.0], [0, 2.4, 0], 21.5]],
  };
  const deg = PI / 180, look = V(0, 0, 0);
  function camera(T, id) {
    let e, l, f; const s = T - t[id];
    if (id === 'done') { const p = eio(seg(s, 0.2, 8.4)), a = lerp(-90 + 3, -90 - 205, p) * deg, r = 14; e = [Math.cos(a) * r, lerp(3.0, 2.7, p), Math.sin(a) * r]; l = [0, 2.4, 0]; f = lerp(21.5, 22.5, p) + 5 * Math.sin(p * PI); }
    else { const k = CAM[id]; e = key(k.map((q) => [q[0], q[1]]), s); l = key(k.map((q) => [q[0], q[2]]), s); f = key(k.map((q) => [q[0], q[3]]), s); }
    cam.position.set(...e); look.set(...l); cam.fov = f; cam.aspect = w / CORE; cam.setViewOffset(w, CORE, 0, -room, w, h); cam.updateProjectionMatrix(); cam.lookAt(look); cam.updateMatrixWorld();
    const D = cam.position.distanceTo(look), c = cl(D * Math.tan(f * deg / 2) * 2.1, 0.9, 8.5), S = sun.shadow.camera; sun.position.copy(look).add(V(-5.2, 9.5, -7.5)); sun.target.position.copy(look); fill.position.copy(look).add(V(7, 4, -5)); fill.target.position.copy(look);
    if (id === 'done') { const p = eio(seg(s, 1.5, 6)); sun.position.copy(look).add(V(lerp(-5.2, 5.0, p), 9.5, lerp(-7.5, 7.0, p))); }
    S.left = S.bottom = -c; S.right = S.top = c; S.near = 1; S.far = 30; S.updateProjectionMatrix(); sun.shadow.normalBias = c * 0.004; sun.shadow.radius = 4;
  }
  /* each shot is framed for CORE rows; the rest of the frame is clear room above it (room px) and below, where the words go */
  const CORE = 930; let room = 0;
  function draw(T, id, over = 0) {
    room = over;
    sections(T); crate(T); if (!kitLayout(T)) { fasteners(T); tools(T); if (T < t.bolt) [...M8, ...X, ...L, ...XB.flat(), ...LB.flat()].forEach((o) => { o.visible = false; }); }
    else { [...M8, ...X, ...L, ...XB.flat(), ...LB.flat()].forEach((o) => { o.userData.glow(0); }); }
    A.visible = B.visible = T >= t.unbox && !(T >= t.kit && T < t.edges); if (T >= t.kit && T < t.edges) ua.visible = ub.visible = false;
    camera(T, id); R.render(scene, cam);
  }
  /* where a point of the set is on screen */
  const spot = { m8: () => P8.clone().add(V(-0.045 + M8[F8].userData.b.position.x, 0, 0)), tip: () => P8.clone().add(V(0.034 + Math.min(0, M8[F8].userData.b.position.x), 0, 0)), wrench: () => K.wrench.localToWorld(V(0, 0, -95 * mm)), top: () => A.localToWorld(V(0, 4, 0)), drill: () => K.drill.localToWorld(V(0, 20 * mm, -140 * mm)), socket: () => K.drill.localToWorld(V(0, 10 * mm, -12 * mm)), x: () => PX.clone().add(V(0.06, 0.1, 0)), x2: () => X[1].userData.p.clone(), m10: () => XB[0][2].getWorldPosition(V(0, 0, 0)), l: () => L[0].getWorldPosition(V(0, 0, 0)).add(V(0, 0.03, -0.18)), lbolt: () => LB[0][1].getWorldPosition(V(0, 0, 0)),
    a: () => A.localToWorld(V(-1, 3.1, 0)), b: () => B.localToWorld(V(1, 3.1, 0)), foot: () => A.localToWorld(V(-2, 0.02, 0)), face: () => A.localToWorld(V(-2, 2.6, 0.27)), rubber: () => A.localToWorld(V(2, 2.504, 0.06)), gasket: () => B.localToWorld(V(-2.0, 2.504, 0.06)), seam: () => V(0, 2.004 + 0.5, 0.0), crate: () => V(1.2, 4.6, -0.7), xyz: (x, y, z) => V(x, y, z) };
  const where = (name, ...a) => { const p = (typeof name === 'string' ? spot[name](...a) : V(...name)).project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h]; };
  scene.traverse((o) => { const m = o.material; if (m && m.isMeshStandardMaterial) m.envMapIntensity = m.metalness > 0.5 ? 0.6 : 0.13; });
  R.compile(scene, cam);
  return { draw, where, canvas: R.domElement, at, renderer: R };
};

}
{
window.W ||= {};
/* one stage for the whole film: the 3D set is built once, and every scene films its own stretch of it */
W.stageUp = (kit) => W.ready ||= (async () => {
if (!window.THREE) new Function([1, 2, 3, 4].map((n) => kit.module('three-' + n + '.txt')).join(''))();
  const plate = await kit.assets.image('plate.jpg');
  return (W.set = W.film(window.THREE, plate, kit.W, kit.H));
})();
/* cfg: step, title, sub, tags: [{ name, at, xy, t: [in, out], done }], xy is the tag's corner in the picture.
   The words sit on a light see-through bar in the clear room under the shot; Tweaks can move them up or take them away */
W.shot = (id, cfg) => ({
  async init(kit) {
    const set = await W.stageUp(kit), c = kit.el('canvas', { class: 'film', attrs: { width: kit.W, height: kit.H } });
    this.pen = c.getContext('2d'); this.set = set; kit.stage.append(kit.h('<div class="ground"></div>'), c);
    const svg = kit.svgLayer(), NS = 'http://www.w3.org/2000/svg', part = (n, cl) => { const o = document.createElementNS(NS, n); o.setAttribute('class', cl); svg.append(o); return o; };
    this.tags = (cfg.tags || []).map((g) => { const line = part('polyline', 'lead'), ring = part('circle', 'ring'), dot = part('circle', 'dot'); dot.setAttribute('r', 7);
      const e = kit.h('<div class="tag words"><p class="name">' + kit.esc(g.name) + '</p></div>'); kit.stage.append(e);
      if (g.done !== undefined) { const k = kit.h('<div class="tick"><svg viewBox="0 0 40 40"><path d="M10 21 L17.5 28 L31 13"></path></svg></div>'); e.append(k); e.tick = k; }
      return { g, e, line, dot, ring }; });
    this.say = kit.h('<div class="step words"><span class="num">' + kit.esc(cfg.step) + '</span><h2 class="line">' + kit.esc(cfg.title) + '</h2><p class="sub">' + kit.esc(cfg.sub) + '</p></div>'); kit.stage.append(this.say);
    if (document.fonts) await document.fonts.ready;
    this.tags.forEach((q) => { q.w = q.e.offsetWidth; q.h = q.e.offsetHeight; });
  },
  render(t, kit) {
    const { seg, eo, eio } = kit, T = W.AT[id] + Math.min(Math.max(t, 0), kit.dur - 0.0005), mode = kit.control('place', 'Bottom'), names = kit.control('names', true), spare = kit.H - 930, room = mode === 'Top' ? spare * 0.66 : mode === 'Bottom' ? spare * 0.38 : spare / 2;
    this.set.draw(T, id, room); this.pen.drawImage(this.set.canvas, 0, 0, kit.W, kit.H);
    { const p = cfg.still ? 1 : eo(seg(t, 0.05, 0.5)); this.say.className = 'step words' + (mode === 'Bottom' ? ' low' : ''); this.say.style.opacity = mode === 'Off' ? 0 : p; this.say.style.transform = 'translate(-50%, ' + (1 - p) * -12 + 'px)'; }
    this.tags.forEach(({ g, e, line, dot, ring, w, h }) => { const p = names ? eio(seg(t, g.t[0], g.t[0] + 0.45)) * (1 - eio(seg(t, g.t[1] - 0.35, g.t[1]))) : 0, [x, y] = this.set.where(g.at);
      const L = Math.min(g.xy[0], kit.W - 60 - w), U = Math.min(g.xy[1] + room, kit.H - (mode === 'Bottom' ? 150 : 50) - h), inside = x > L && x < L + w, left = x < L, ax = left ? L : L + w, ay = inside ? (y > U ? U + h : U) : U + h / 2, bx = inside ? x : ax, k = eo(seg(t, g.t[0], g.t[0] + 0.45));
      const mx = inside ? bx : left ? ax - 34 : ax + 34, X = mx + (x - mx) * k, Y = ay + (y - ay) * k; e.style.left = L + 'px'; e.style.top = U + 'px';
      line.setAttribute('points', bx + ',' + ay + ' ' + mx + ',' + ay + ' ' + X + ',' + Y); dot.setAttribute('cx', X); dot.setAttribute('cy', Y); ring.setAttribute('cx', X); ring.setAttribute('cy', Y);
      const d = g.done === undefined ? 0 : eo(seg(t, g.done, g.done + 0.45)); ring.setAttribute('r', 7 + 26 * d); ring.style.opacity = d > 0 ? (1 - seg(t, g.done + 0.1, g.done + 0.8)) * p : 0;
      [line, dot].forEach((o) => { o.style.opacity = p; }); e.style.opacity = p; e.style.transform = 'translateY(' + (1 - p) * 10 + 'px)';
      if (e.tick) { e.tick.style.opacity = Math.min(1, d * 1.6); e.tick.style.transform = 'scale(' + (0.6 + 0.4 * kit.eob(seg(t, g.done, g.done + 0.45))) + ')'; } });
  },
});

}
{
kit.scene('crate', W.shot('crate', {
  step: '1', title: 'Your crate arrives upright', sub: 'Keep it standing. Never lay it flat.', still: true,
  tags: [],
}));

}
{
kit.scene('unbox', W.shot('unbox', {
  step: '1', title: 'Unbox the two sections', sub: 'Tilt each one back on its cabinet, then ease it down',
  tags: [{ name: 'Tilt back on the cabinet', at: 'top', xy: [1250, 60], t: [6.6, 9.2] },
    { name: 'Section A', at: 'a', xy: [1500, 120], t: [11.2, 14.7] },
    { name: 'Section B', at: 'b', xy: [130, 120], t: [13.0, 14.7] }],
}));

}
{
kit.scene('stand', W.shot('stand', {
  step: '2', title: 'Stand each section up', sub: 'Lean on the cabinet, never on the LED face',
  tags: [{ name: 'LED face stays clear', at: 'face', xy: [1420, 150], t: [0.5, 2.7] },
    { name: 'Cabinet edge on the floor', at: 'foot', xy: [1400, 820], t: [0.5, 2.7] }],
}));

}
{
kit.scene('kit', W.shot('kit', {
  step: '3', title: 'Lay out the hardware', sub: 'Everything for a 4 \u00d7 8 ft sign',
  tags: [{ name: 'L brackets \u00d7 12', at: [1.12, 0.3, -7.32], xy: [230, 60], t: [1.3, 7.6] },
    { name: 'Drill + 17 mm socket', at: [-1.95, 0.25, -7.4], xy: [1380, 60], t: [2.7, 7.6] },
    { name: 'M8 bolts \u00d7 8', at: [1.9, 0.08, -8.75], xy: [150, 820], t: [0.6, 7.6] },
    { name: 'X brackets \u00d7 3', at: [0.69, 0.06, -8.66], xy: [520, 820], t: [0.95, 7.6] },
    { name: 'M10 bolts \u00d7 36', at: [-1.1, 0.08, -8.78], xy: [990, 820], t: [1.9, 7.6] },
    { name: '13 / 14 mm wrench', at: [-2.15, 0.08, -8.55], xy: [1450, 820], t: [2.4, 7.6] }],
}));

}
{
kit.scene('edges', W.shot('edges', {
  step: '4', title: 'Check the two inside edges', sub: 'They press together and keep water out',
  tags: [{ name: 'Rubber seal', at: 'rubber', xy: [150, 140], t: [1.2, 3.9], done: 2.3 },
    { name: 'Metal gasket', at: 'gasket', xy: [1450, 140], t: [4.6, 7.6], done: 5.2 }],
}));

}
{
kit.scene('join', W.shot('join', {
  step: '4', title: 'Slide B against A', sub: 'Seat them fully before any bolt goes in',
  tags: [{ name: 'Sections joined', at: 'seam', xy: [1380, 780], t: [4.1, 7.6], done: 4.6 }],
}));

}
{
kit.scene('bolt', W.shot('bolt', {
  step: '5', title: 'Fit the M8 bolts', sub: 'Two on every module along the seam',
  tags: [{ name: 'M8 bolt', at: 'm8', xy: [1420, 640], t: [1.7, 3.6] },
    { name: 'Screws in, no nut', at: 'tip', xy: [150, 640], t: [5.2, 7.6] }],
}));

}
{
kit.scene('wrench', W.shot('wrench', {
  step: '5', title: 'Tighten with the ratcheting wrench', sub: 'Top bolt, then bottom, in turns',
  tags: [{ name: '13 / 14 mm ratcheting wrench', at: 'wrench', xy: [90, 60], t: [1.4, 7.0] },
    { name: 'M8 bolt tight', at: 'm8', xy: [1420, 200], t: [7.7, 10], done: 8.1 }],
}));

}
{
kit.scene('bolts', W.shot('bolts', {
  step: '5', title: 'Repeat down the seam', sub: 'Eight M8 bolts in all',
  tags: [{ name: '8 of 8 M8 bolts tight', at: [0, 2.24, 0.03], xy: [1360, 780], t: [7.9, 10], done: 8.3 }],
}));

}
{
kit.scene('xplate', W.shot('xplate', {
  step: '6', title: 'Set the X bracket', sub: 'Where four module corners meet',
  tags: [{ name: 'X bracket', at: 'x', xy: [1380, 140], t: [1.9, 5.2], done: 2.5 }],
}));

}
{
kit.scene('xdrill', W.shot('xdrill', {
  step: '6', title: 'Drive four M10 bolts', sub: 'Start all four loose, then tighten corner to corner',
  tags: [{ name: 'M10 bolt', at: 'm10', xy: [150, 140], t: [1.3, 2.9] },
    { name: 'Drill + 17 mm socket', at: 'drill', xy: [1380, 120], t: [3.2, 7.4] },
    { name: 'X bracket fixed', at: 'x', xy: [1380, 140], t: [7.9, 10], done: 8.3 }],
}));

}
{
kit.scene('xall', W.shot('xall', {
  step: '6', title: 'Repeat at the other two corners', sub: 'Three X brackets in all',
  tags: [{ name: '3 of 3 X brackets fixed', at: [-0.12, 2.004, 0], xy: [1360, 780], t: [7.9, 10], done: 8.3 }],
}));

}
{
kit.scene('lplate', W.shot('lplate', {
  step: '7', title: 'Set the L brackets', sub: 'Raise the sign on blocks, then start at a module joint',
  tags: [{ name: 'L bracket', at: 'l', xy: [1380, 120], t: [4.9, 7.6], done: 5.4 }],
}));

}
{
kit.scene('ldrill', W.shot('ldrill', {
  step: '7', title: 'Drive two M10 bolts', sub: 'Same bolt as the X brackets',
  tags: [{ name: 'Drill + 17 mm socket', at: 'drill', xy: [1400, 80], t: [2.4, 5.0] },
    { name: 'L bracket fixed', at: 'lbolt', xy: [1400, 740], t: [5.4, 7.6], done: 5.8 }],
}));

}
{
kit.scene('lall', W.shot('lall', {
  step: '7', title: 'Work round the edge', sub: 'One L bracket every two modules',
  tags: [{ name: '12 of 12 L brackets fixed', at: [-4.05, 1.55, 0], xy: [1400, 800], t: [12.4, 14.8], done: 12.8 }],
}));

}
{
kit.scene('done', W.shot('done', {
  step: '\u2713', title: 'Assembled and ready to mount', sub: '8 M8 \u00b7 3 X \u00b7 12 L \u00b7 36 M10', all: true,
  tags: [],
}));

}