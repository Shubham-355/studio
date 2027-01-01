/* v19: apple rebuilt (as tall as wide, shoulders at the upper third, deep stem dip, longer stem, streaks/lenticels/satin), tight contact shadow; board sand detail resolves close up; probe samples off the pawn. v18: apple whole, sandboard pull-up camera. window.Scene3D.mount(el, kind, getState) */
(function () {
  let TP = null;
  const load = () => TP || (TP = import('three'));
  const VS = `varying vec3 vW; varying vec3 vN; varying vec3 vO;
void main(){ vO = position; mat4 mm = modelMatrix;
#ifdef USE_INSTANCING
 mm = modelMatrix * instanceMatrix;
#endif
 vec4 w = mm * vec4(position,1.0); vW = w.xyz; vN = normalize(mat3(mm) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
  const FS = `uniform vec3 uC,uS,uL,uH,uRim,uLd,uSeaA,uSeaB,uTint; uniform float uT,uOcean,uNs,uA,uTintK; uniform float uQ,uWarm,uOpen,uOpenP,uThru,uSlide; uniform vec4 uHole; uniform vec3 uQc,uQn;
uniform vec2 uRes;
varying vec3 vW; varying vec3 vN; varying vec3 vO;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 cell(vec2 p){vec2 i=floor(p),f=fract(p);float d1=9.,d2=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=vec2(h2(i+g),h2(i+g+19.7));vec2 r=g+o-f;r.x*=.4;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=h2(i+g+3.1);}else if(d<d2)d2=d;}return vec3(id,sqrt(d1),sqrt(d2));}
float archSD(float px,float py,float g){float w=.016*g,h=.035*g,y=py-1.335;if(y>h-w)return length(vec2(px,y-(h-w)))-w;return max(abs(px)-w,-(y+h));}
void main(){
 float dF=10.,dS=10.,da=0.;
 if(uQ>1.5){ float an=atan(vO.z,vO.x); float rr=max(length(vO.xz),.2); da=mod(an-1.5707963+3.1415927,6.2831853)-3.1415927;
   dF=archSD(da*rr,vO.y,uOpen); float am=mod(da+.2617994,.5235988)-.2617994; if(abs(da)>.2617994) dS=archSD(am*rr,vO.y,1.);
   if(min(dF,dS)<0.) discard; }
 if(uQ>.5 && !gl_FrontFacing){
   if(uThru>.5){ vec2 fc=gl_FragCoord.xy/uRes; if(length((fc-uHole.xy)/max(uHole.zw,vec2(.0001)))<1.) discard; }
   float ni=vn(vO*40.+uT*.05);
   gl_FragColor=vec4(mix(vec3(.84,.72,.60),vec3(.95,.76,.55),uWarm)*(.88+.16*ni),1.); return; }
 vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
 vec3 V=normalize(cameraPosition-vW); vec3 L=normalize(uLd);
 vec3 q=vO*uNs; float n1=vn(q*vec3(8.,34.,8.)); float n2=vn(q*16.+3.7); float n=n1*.55+n2*.45;
 if(!gl_FrontFacing && uOcean>.5){
   float wv=sin(vO.x*9.+uT*1.3+sin(vO.z*7.+uT*.8)*1.4)*.5+.5;
   float crest=smoothstep(.62,.95,wv+(n-.5)*.45);
   float d=clamp(vO.y*.8+.5+(n-.5)*.25,0.,1.);
   vec3 c=mix(uSeaA,uSeaB,d); c=mix(c,vec3(.96,.94,.9),crest*.6);
   gl_FragColor=vec4(c,1.); return; }
 float ndl=dot(N,L); float l=clamp(ndl*.5+.5+(n-.5)*.3,0.,1.);
 if(uQ>.5){
   if(uThru>.5 && dot(vW-uQc,uQn)<0.){ vec2 fc=gl_FragCoord.xy/uRes; if(length((fc-uHole.xy)/max(uHole.zw,vec2(.0001)))<1.) discard; }
   float qa=atan(vO.z,vO.x), qr=max(length(vO.xz),.12); vec2 sp=vec2(qa*qr,vO.y);
   float wob=vn(vec3(sp*vec2(9.,14.),1.3));
   vec2 P1=vec2(sp.x*30.,sp.y*95.+wob*2.4);
   float s1=vn(vec3(P1.x*.35,P1.y,2.1)), s2=vn(vec3(P1.x*1.1,P1.y*2.3+s1*1.5,4.7)), s3=vn(vec3(P1.x*3.,P1.y*5.,8.3));
   float bri=s1*.55+s2*.3+s3*.15;
   float lq=clamp(l+(s1-.5)*.12+(s2-.5)*.07,0.,1.);
   vec3 pc=mix(uS,uC,smoothstep(.1,.6,lq)); pc=mix(pc,uL,smoothstep(.55,.92,lq));
   pc*=.97+.05*s3;
   vec3 Hh=normalize(L+V); float sp2=pow(max(dot(N,Hh),0.),40.); sp2=smoothstep(.25,.6,sp2+(bri-.5)*.35); pc=mix(pc,uH,sp2*.85);
   float shn=exp(-pow((da+.75-uSlide*1.5)*3.,2.)); pc=mix(pc,vec3(1.,.99,.96),shn*.3*smoothstep(.2,.8,lq)*step(1.5,uQ));
   pc=mix(pc,uRim,pow(1.-max(dot(N,V),0.),2.4)*.3);
   float ewF=.0045*sqrt(max(uOpen,1.)), jm=max(1.-smoothstep(0.,ewF,dF),1.-smoothstep(0.,.0045,dS));
   if(jm>0.){ vec3 sto=mix(vec3(.435,.231,.196),vec3(.68,.42,.31),step(da,0.)); vec3 pj=pc*vec3(.7,.66,.62); pc=mix(pc,mix(pj,sto,uOpenP*step(dF,dS)),jm); }
   if(uWarm>0.){ vec2 su=gl_FragCoord.xy/uRes-.5; float ed=clamp(max(abs(su.x),abs(su.y))*2.,0.,1.);
     float thr=.62*(1.-ed)+.38*s1, k=smoothstep(thr-.06,thr+.04,uWarm*1.12), lum=dot(pc,vec3(.3,.59,.11));
     vec3 tw=mix(vec3(.945,.863,.753),vec3(.851,.667,.471),smoothstep(.2,.85,uWarm-(1.-ed)*.2+(s2-.5)*.2));
     pc=mix(pc,tw*clamp(lum/.86,.84,1.08),k*(1.-jm*uOpenP)); }
   pc=mix(pc,uTint,uTintK);
   gl_FragColor=vec4(pc,uA); return; }
 if(uNs>1.3&&uNs<1.5&&N.y>.6){ float wq=vn(vec3(vW.xz*2.2,4.))*2.6; float rp=sin(vW.x*44.+wq*.35); float sh2=smoothstep(-.6,1.,rp); l=clamp(l-.06+sh2*.1+(vn(vec3(vW.xz*70.,1.))-.5)*.07,0.,1.);
   float dc=1.-smoothstep(1.3,3.6,length(cameraPosition-vW)); float rk=sin(vW.x*131.+wq*1.2+vn(vec3(vW.xz*9.,2.))*1.5); l=clamp(l+(smoothstep(-.3,1.,rk)-.5)*.07*dc+(vn(vec3(vW.xz*300.,2.))-.5)*.1*dc+(vn(vec3(vW.xz*900.,5.))-.5)*.06*dc,0.,1.); }
 vec3 c=mix(uS,uC,smoothstep(.12,.52,l)); c=mix(c,uL,smoothstep(.6,.92,l));
 vec3 H=normalize(L+V); float s=pow(max(dot(N,H),0.),32.); s=smoothstep(.3,.55,s+(n2-.5)*.3); c=mix(c,uH,s*.8);
 float rim=pow(1.-max(dot(N,V),0.),2.4); c=mix(c,uRim,rim*.35);
 c=mix(c,uTint,uTintK);
 gl_FragColor=vec4(c,uA);
}`;
  const C = {
    apple: { c: '#A8242A', s: '#4A0E13', l: '#CF4A3A', h: '#F6E6D2', rim: '#E7C9B0' },
    porcelain: { c: '#F3EDE3', s: '#D6C4AC', l: '#FCF9F3', h: '#FFFFFF', rim: '#F4E6D2' },
    ivory: { c: '#E9DDC3', s: '#8E7C63', l: '#F7F1E5', h: '#FFFFFF', rim: '#8FB0D8' },
    cream: { c: '#E9DDC3', s: '#A89478', l: '#F4EDDD', h: '#FFF8EC', rim: '#C9D6E0' },
    brick: { c: '#8C4A32', s: '#3E1C12', l: '#B0654A', h: '#E7C9B0', rim: '#C9D6E0' },
    base: { c: '#5A2E20', s: '#24110A', l: '#7A4632', h: '#C99A7A', rim: '#8FB0D8' },
    dove: { c: '#EEE8DC', s: '#A99D8E', l: '#FBF8F2', h: '#FFFFFF', rim: '#9FBCE0' },
    stone: { c: '#D9CDB8', s: '#857660', l: '#EFE7D8', h: '#FFF8EC', rim: '#8FB0D8' },
    stem: { c: '#5A3A22', s: '#24160C', l: '#8A6040', h: '#E7C9B0', rim: '#E7C9B0' },
    leaf: { c: '#2F6F7A', s: '#123A40', l: '#5E9C8E', h: '#E7F0E0', rim: '#E7C9B0' },
    wetsand: { c: '#D6BF96', s: '#9C835E', l: '#EBDDBE', h: '#FFF8EC', rim: '#C9D6E0' },
    tide: { c: '#4F98AE', s: '#1F5A66', l: '#8CC4D6', h: '#F3F7F4', rim: '#CFE3E8' },
    print: { c: '#C7B08D', s: '#A39480', l: '#E3CFAB', h: '#EEDDBE', rim: '#D9C3A0' },
    drysand: { c: '#D9C3A0', s: '#ADA08E', l: '#EAD6B3', h: '#F6E9D0', rim: '#E2E6EA' },
    border: { c: '#D9C3A0', s: '#ADA08E', l: '#EAD6B3', h: '#F6E9D0', rim: '#E2E6EA' },
    ridge: { c: '#D9C3A0', s: '#ADA08E', l: '#EAD6B3', h: '#F6E9D0', rim: '#E2E6EA' },
  };
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  function kit(T, mats) {
    const qm = [];
    const mat = (k, o = {}) => {
      const c = C[k]; const m = new T.ShaderMaterial({
        vertexShader: VS, fragmentShader: FS, side: o.double ? T.DoubleSide : T.FrontSide, transparent: !!o.alpha, depthWrite: !o.alpha,
        uniforms: {
          uC: { value: new T.Color(c.c) }, uS: { value: new T.Color(c.s) }, uL: { value: new T.Color(c.l) }, uH: { value: new T.Color(c.h) }, uRim: { value: new T.Color(c.rim) },
          uLd: { value: new T.Vector3(-1, .7, .5).normalize() }, uT: { value: 0 }, uQ: { value: 0 }, uWarm: { value: 0 }, uOpen: { value: 1 }, uOpenP: { value: 0 }, uThru: { value: 0 }, uSlide: { value: 0 }, uHole: { value: new T.Vector4() }, uQc: { value: new T.Vector3() }, uQn: { value: new T.Vector3(0, 0, 1) }, uOcean: { value: o.ocean ? 1 : 0 }, uNs: { value: o.ns || 1 },
          uA: { value: o.alpha || 1 }, uTint: { value: new T.Color(o.tint || '#000000') }, uTintK: { value: o.tintK || 0 }, uRes: { value: new T.Vector2(1, 1) },
          uSeaA: { value: new T.Color('#1F4F5A') }, uSeaB: { value: new T.Color('#5AA3AE') },
        },
      }); mats.push(m); return m;
    };
    const lathe = (pts, k) => { const g = new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(Math.max(x, .0005), y)), 64); const m = new T.Mesh(g, mat(k)); m.castShadow = true; return m; };
    const pawn = (mk) => {
      const g = new T.Group(); const L2 = mk ? (pts) => { const gg = new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(Math.max(x, .0005), y)), 48); return new T.Mesh(gg, mk); } : null;
      if (mk) { g.add(L2([[0, 0], [.52, 0], [.54, .05], [.52, .1], [.44, .13], [.46, .18], [.4, .22], [.3, .26], [.24, .36], [.19, .55], [.16, .72], [.26, .76], [.28, .8], [.24, .84], [.14, .86], [0, .86]])); const hh = new T.Mesh(new T.SphereGeometry(.25, 24, 16), mk); hh.position.y = 1.06; g.add(hh); return g; }
      g.add(lathe([[0, 0], [.52, 0], [.54, .05], [.52, .1], [.44, .13], [.46, .18], [.4, .22], [.3, .26], [.24, .36], [.19, .55], [.16, .72], [.26, .76], [.28, .8], [.24, .84], [.14, .86], [0, .86]], 'ivory'));
      const h = new T.Mesh(new T.SphereGeometry(.25, 32, 20), mat('ivory')); h.position.y = 1.06; h.castShadow = true; g.add(h); return g;
    };
    const QP = [[0, 0], [.56, 0], [.58, .05], [.54, .1], [.44, .13], [.46, .18], [.36, .23], [.26, .3], [.19, .48], [.145, .75], [.135, .95], [.15, 1.05], [.2, 1.1], [.27, 1.13], [.28, 1.155], [.22, 1.18], [.22, 1.24], [.28, 1.36], [.34, 1.52], [.3, 1.535], [.24, 1.55], [.16, 1.6], [.08, 1.635], [0, 1.645]];
    const QI = [[.2024, 1.18], [.2024, 1.24], [.2576, 1.36], [.3128, 1.52]];
    const LG = (pts, n) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(Math.max(x, .0005), y)), n);
    const crown = (g, m, deco) => { const cg = new T.ConeGeometry(.026, .09, 10), bg = new T.SphereGeometry(.03, 14, 10);
      for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * Math.PI * 2 + Math.PI / 2, c = Math.cos(a), sn = Math.sin(a);
        const cn = new T.Mesh(cg, m); cn.position.set(c * .305, 1.575, sn * .305); const b = new T.Mesh(bg, m); b.position.set(c * .305, 1.645, sn * .305); g.add(cn, b); if (deco) deco.push(cn, b); }
      const tb = new T.Mesh(new T.SphereGeometry(.065, 20, 14), m); tb.position.y = 1.7; g.add(tb); if (deco) deco.push(tb); };
    const queen = (mk) => {
      const g = new T.Group();
      if (mk) { g.add(new T.Mesh(LG(QP, 48), mk)); crown(g, mk); return g; }
      const lm = mat('porcelain', { double: true }); lm.uniforms.uQ.value = 2; const bm = mat('porcelain'); bm.uniforms.uQ.value = 1; qm.push(lm, bm);
      const body = new T.Mesh(LG(QP, 128), lm); body.castShadow = true; g.add(body); g.add(new T.Mesh(LG(QI, 128), lm));
      const deco = []; crown(g, bm, deco); deco.forEach(o => o.castShadow = true);
      const jm = new T.ShaderMaterial({ vertexShader: JVS, fragmentShader: JFS, side: T.DoubleSide, uniforms: { uOpen: { value: 1 }, uWarm: { value: 0 } } });
      const jg = new T.BufferGeometry(), P = [], I = [], N = 140; for (let i = 0; i <= N; i++) P.push(i / N, 0, 0, i / N, 1, 0); for (let i = 0; i < N; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      jg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); jg.setIndex(I); const jamb = new T.Mesh(jg, jm); jamb.frustumCulled = false; g.add(jamb);
      g.userData = { deco, jm }; return g;
    };
    const tri = (v) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; };
    const dove = () => {
      const g = new T.Group(), m = mat('dove', { double: true });
      const body = new T.Mesh(new T.SphereGeometry(1, 16, 10), m); body.scale.set(.11, .12, .3); g.add(body);
      const head = new T.Mesh(new T.SphereGeometry(.075, 12, 8), m); head.position.set(0, .06, .3); g.add(head);
      const wr = new T.Mesh(tri([0, 0, .12, 0, 0, -.1, .5, 0, -.04]), m), wl = new T.Mesh(tri([0, 0, .12, -.5, 0, -.04, 0, 0, -.1]), m);
      const tail = new T.Mesh(tri([0, 0, -.22, .13, 0, -.5, -.13, 0, -.5]), m);
      g.add(wr, wl, tail); g.userData = { wr, wl }; return g;
    };
    return { mat, lathe, pawn, queen, dove, qm };
  }

  /* the table board on the ship is the big board itself at a smaller size: these variants shade it in the big board's world (uB2W maps this scene's world there) */
  const VSB = 'uniform mat4 uB2W;\n' + VS.replace('vW = w.xyz; vN = normalize(mat3(mm) * normal);', 'vW = (uB2W * w).xyz; vN = normalize(mat3(uB2W) * mat3(mm) * normal);');
  const CAMB = 'uniform vec3 uCamB; uniform mat3 uFm;\n#define cameraPosition uCamB\n';
  const WVS = `varying vec3 vW; void main(){ mat4 mm = modelMatrix;
#ifdef USE_INSTANCING
 mm = modelMatrix * instanceMatrix;
#endif
 vec4 w = mm * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
  const WFS = `uniform float uT; uniform vec3 uSky,uSkyB,uCloud,uPw; varying vec3 vW;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ vec3 V=normalize(cameraPosition-vW); vec2 p=vW.xz;
 float r=vn(vec3(p*7.,uT*.7))*.5+vn(vec3(p*13.+2.,uT*1.1))*.5; vec2 q=p+vec2(r-.5)*.08;
 float n=vn(vec3(q*1.2+vec2(uT*.04,0.),.5));
 float cl=smoothstep(.5,.78,vn(vec3(q*.7+vec2(uT*.05,.3),1.7))*.7+vn(vec3(q*2.3,3.1))*.3);
 vec3 sky=mix(uSkyB,uSky,clamp(.35+n*.6,0.,1.)); sky=mix(sky,uCloud,cl*.85);
 float rp=sin((q.y*.9+q.x*.35)*24.+vn(vec3(q*2.,6.))*3.); vec3 bed=mix(vec3(.62,.52,.38),vec3(.78,.67,.5),smoothstep(-.3,.9,rp));
 float ca=vn(vec3(q*6.,uT*.5)); ca=pow(1.-abs(ca*2.-1.),6.); bed+=vec3(1.,.97,.86)*ca*.22; bed=mix(bed,vec3(.24,.56,.64),.46);
 float fres=.34+.55*pow(1.-max(V.y,0.),3.); vec3 c=mix(bed,sky,fres); c*=.94+.12*r;
 /* rings spreading from the pawn across the water near it */
 float dp=length(vW.xz-uPw.xy); c*=1.+uPw.z*.18*sin(dp*30.-uT*4.)*exp(-dp*1.3)*smoothstep(.05,.3,dp);
 vec2 g=abs(fract(vW.xz)-.5); float e=max(g.x,g.y); c=mix(c,vec3(.96,.95,.9),smoothstep(.35,.41,e)*(1.-smoothstep(.41,.44,e))*.35);
 c=mix(c,vec3(.40,.34,.25),smoothstep(.41,.5,e)*.62);
 c+=smoothstep(.86,.98,vn(vec3(p*9.,uT*.9)))*smoothstep(.6,.9,cl+.3)*.18;
 gl_FragColor=vec4(c,.92); }`;

  /* graded through the beach layer's warm filter (uFm), as the big board is on screen */
  const FSB = CAMB + FS.replace(' c=mix(c,uTint,uTintK);\n gl_FragColor=vec4(c,uA);', ' c=mix(c,uTint,uTintK);\n gl_FragColor=vec4(clamp(uFm*c,0.,1.),uA);'), WFSB = CAMB + WFS.replace('gl_FragColor=vec4(c,.92);', 'gl_FragColor=vec4(clamp(uFm*c,0.,1.),.92);');
  const WVSB = 'uniform mat4 uB2W;\n' + WVS.replace('vW = w.xyz;', 'vW = (uB2W * w).xyz;');
  /* ---------- v8 apple: Magritte still life on a real floor ---------- */
  const NZ8 = "float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nfloat vn(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.-2.*f);\nreturn mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\nfloat h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nvec3 cell(vec2 p){vec2 i=floor(p),f=fract(p);float d1=9.,d2=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=vec2(h2(i+g),h2(i+g+19.7));vec2 r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=h2(i+g+3.1);}else if(d<d2)d2=d;}return vec3(id,sqrt(d1),sqrt(d2));}\n";
  const JVS = `uniform float uOpen; varying float vS; varying float vK; varying vec3 vP;
float QRf(float y){ return y<=1.24?.22:(y>=1.52?.34:(y<1.36?mix(.22,.28,(y-1.24)/.12):mix(.28,.34,(y-1.36)/.16))); }
void main(){ float g=uOpen, w=.016*g, h=.035*g, s=position.x, k=position.y;
 float Ls=2.*w, Lr=2.*h-w, La=3.14159265*w, d=s*(Ls+2.*Lr+La); vec2 p;
 if(d<Ls) p=vec2(-w+d,-h); else if(d<Ls+Lr) p=vec2(w,-h+d-Ls); else if(d<Ls+Lr+La){ float a=(d-Ls-Lr)/w; p=vec2(w*cos(a),h-w+w*sin(a)); } else p=vec2(-w,h-w-(d-Ls-Lr-La));
 float y=1.335+p.y, rk=QRf(y)*mix(1.004,.916,k), an=1.5707963+p.x/rk;
 vec3 pos=vec3(rk*cos(an),y,rk*sin(an)); vS=s; vK=k; vP=pos; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(pos,1.); }`;
  const JFS = `uniform float uWarm; varying float vS; varying float vK; varying vec3 vP;
` + NZ8 + `
void main(){ float n=vn(vec3(vS*140.,vK*5.,1.))*.6+vn(vec3(vS*380.,vK*12.,2.))*.4;
 vec3 por=mix(vec3(.95,.92,.87),vec3(.92,.80,.64),uWarm);
 vec3 sto=mix(vec3(.62,.38,.28),vec3(.80,.55,.40),n);
 vec3 c=mix(por,sto,smoothstep(.08,.3,vK)*(.85+.15*n));
 c*=mix(1.03,.88,smoothstep(.0,.05,vP.y-1.335));
 gl_FragColor=vec4(c,1.); }`;
  const SW8 = `/* the sea in the bottle: four wave trains (direction, wavenumber, speed, height, phase); returns height and its two slopes */
vec3 sw3(vec2 q){ vec3 r=vec3(0.);
 vec2 D[4]; D[0]=normalize(vec2(1.,.18)); D[1]=normalize(vec2(.75,.66)); D[2]=normalize(vec2(.9,-.44)); D[3]=normalize(vec2(-.25,1.));
 vec4 K=vec4(38.,27.,61.,97.), S=vec4(1.7,1.25,2.3,3.1), A=vec4(.5,.32,.17,.09), P=vec4(0.,1.7,3.1,4.4);
 for(int i=0;i<4;i++){ float th=K[i]*dot(D[i],q)-S[i]*uT+P[i], sn=sin(th), cs=cos(th); r.x+=A[i]*sn; r.yz+=A[i]*K[i]*cs*D[i]; }
 return r; }
float sw(vec2 q){ return sw3(q).x; }
float swEnv(vec3 q,float e){ float hd=length(vec2((q.x-.5)/.31,q.z/.078)); return e*smoothstep(.95,1.5,hd); }
vec2 cell2(vec2 p){ vec2 i=floor(p),f=fract(p); float d1=9.,d2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 h=fract(sin(vec2(dot(i+g,vec2(127.1,311.7)),dot(i+g,vec2(269.5,183.3))))*43758.5453); float d=length(g+h-f); if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d; } return vec2(d1,d2); }`;
  const AVS8 = `varying vec3 vW; varying vec3 vN; varying vec3 vO; varying vec3 vNl; varying float vEnv;
uniform float uT;
#ifdef WAVE
attribute float aEnv; attribute float aMen; varying float vMen;
` + SW8 + `
#endif
void main(){ vO = position; vNl = normal; vec3 pp = position; vEnv = 0.;
 /* the sails (kind 9, above the rails) breathe in the wind: a slow swell along their normals, a quicker ripple running up the cloth */
 if (uKind > 8.5 && uKind < 9.5) { float up = smoothstep(.07, .11, position.y); pp += normal * up * (.0016 * sin(uT * 1.1 + position.y * 18. + position.z * 9.) + .0006 * sin(uT * 3.3 + position.y * 70. - position.z * 40.)); }
#ifdef WAVE
 vMen = aMen; vEnv = swEnv(position, aEnv); vec3 wv = sw3(position.xz); pp.y += .009 * vEnv * wv.x; pp.xz -= .009 * vEnv * .35 * wv.yz / 40.;
#endif
 vec4 w = modelMatrix * vec4(pp,1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
  const AFS8 = `
uniform vec3 uLd; uniform float uT,uCr,uGf,uPk,uTk; uniform vec4 uGq; uniform mat3 uFm;
varying vec3 vW; varying vec3 vN; varying vec3 vO; varying vec3 vNl; varying float vEnv;
#ifdef WAVE
varying float vMen;
#endif
` + NZ8 + SW8 + `
float g21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float gvn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(g21(i),g21(i+vec2(1,0)),f.x),mix(g21(i+vec2(0,1)),g21(i+vec2(1,1)),f.x),f.y);}
float gfb(vec2 p){return .55*gvn(p)+.3*gvn(p*2.03+7.1)+.15*gvn(p*4.1+3.7);}
vec3 c3(float r,float g,float b){return vec3(r,g,b)/255.;}
void main(){
 vec3 V=normalize(cameraPosition-vW); vec3 L=normalize(uLd); vec3 p=vO;
 vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; float ndl=dot(N,L); vec3 Hh=normalize(L+V); float nv=max(dot(N,V),0.);
 float lam=clamp(ndl*.55+.45+(vn(p*9.)-.5)*.1,0.,1.);
 if(uKind>7.5){
   if(uKind>15.5&&uKind<16.5){ float r=length(p.xy)/.625; float a=exp(-r*r*3.2)*(1.-smoothstep(.75,1.,r)); gl_FragColor=vec4(vec3(1.,.72,.34),a*.5*uCr*uGf); return; }
   if(uKind<8.5){
     /* v19e bottle glass: pale sea-green, clear face-on, dark green at the edges, ringed heavy base, long crisp highlight, sunset low on the side */
     float a=p.y, rr=length(p.xz), inner=step(8.15,uKind), fr=pow(1.-nv,2.2); vec3 tint=vec3(.58,.80,.73), deep=vec3(.17,.36,.32); vec3 R=reflect(-V,N);
     vec3 env=mix(vec3(.95,.72,.50),vec3(.60,.73,.92),smoothstep(-.05,.6,R.y)); env=mix(vec3(.60,.36,.27),env,smoothstep(-.3,.0,R.y));
     vec3 col=mix(tint*(.55+.45*lam),env,.22+.25*fr); col=mix(col,deep,smoothstep(.5,.95,fr)*.8); float al=mix(.06,.88,fr);
     float bs=1.-smoothstep(.04,.09,a), rings=.5+.5*cos(rr*64.); col=mix(col,mix(deep,tint,.3+.45*rings)*(.7+.4*lam),bs*.75); al=mix(al,.3+.22*rings+.3*smoothstep(.3,.36,rr),bs);
     float lp=smoothstep(1.57,1.62,a); col=mix(col,tint*.7,lp*.5); al+=lp*.35;
     float sp=pow(max(dot(N,Hh),0.),140.); vec3 Lk=normalize(vec3(-.8,.62,.42)); float nk=max(dot(N,normalize(Lk+V)),0.);
     float gap=smoothstep(.1,.16,a)*(1.-smoothstep(.84,.96,a))*(1.-.75*smoothstep(.5,.52,a)*(1.-smoothstep(.55,.57,a)))+smoothstep(1.38,1.42,a)*(1.-smoothstep(1.52,1.57,a));
     vec3 nc=normalize(vec3(vNl.x,0.,vNl.z)+vec3(1e-4)); float brkS=vn(vec3(a*26.,3.,1.));
     float st1=smoothstep(.990,.9975,dot(nc,normalize(vec3(-.80,0.,.60)))+(brkS-.5)*.0012)*gap*step(.5,float(gl_FrontFacing)), st2=smoothstep(.93,1.,dot(nc,normalize(vec3(-.97,0.,.24))))*.14*gap+smoothstep(.2,.9,pow(nk,12.))*.1;
     float sunR=pow(max(dot(R,normalize(vec3(L.x,.1,L.z))),0.),48.);
     float hi=clamp(sp+st1*.92+st2,0.,1.); vec3 hc=vec3(1.,.98,.94);
     if(!gl_FrontFacing){ al*=.45; col*=.9; hi*=.18; sunR*=.5; } if(inner>.5){ al*=.4; hi*=.45; sunR*=.3; }
     /* as the camera nears the glass its long highlight would fill the screen: the highlights fade out well before the glass does */
     float hk=smoothstep(.55,1.,uGf)*smoothstep(.9,2.4,length(cameraPosition-vW)); hi*=hk*hk; sunR*=hk;
     col=mix(col,hc,hi); col=mix(col,vec3(1.,.78,.46),clamp(sunR,0.,1.)*.8); al=max(al,max(hi*.92,sunR*.7));
     float rimK=pow(1.-nv,2.5)*smoothstep(-.1,.7,dot(N,normalize(vec3(L.x,.25,L.z)))); col+=vec3(1.,.6,.3)*rimK*.35;
     col+=vec3(.5,.3,.1)*uCr*.12*(1.-fr);
     float sm2=(1.-smoothstep(.0,.014,abs(dot(normalize(vNl.xz+1e-5),vec2(0.,1.)))))*step(.12,a)*(1.-step(1.6,a));
     col=mix(col,hc,sm2*.3); al=max(al,sm2*.22);
     float bub=smoothstep(.955,.99,vn(p*vec3(150.,70.,150.)+3.))*(1.-inner); col=mix(col,vec3(1.,1.,.98),bub*.55); al=max(al,bub*.45);
     gl_FragColor=vec4(col,clamp(al,0.,.96)*uGf); return; }
   vec3 col; float sh=smoothstep(.1,.9,lam);
   if(uKind<9.5){ col=vec3(.98,.94,.85)*mix(.7,1.06,sh); col*=1.-.07*smoothstep(.9,.97,fract(p.z*52.+.5)); col*=.94+.06*smoothstep(-.5,.5,p.y*20.); col+=vec3(.22,.13,.02)*uCr; }
   else if(uKind<10.5){ col=mix(vec3(.24,.13,.07),vec3(.52,.31,.17),sh); col*=.84+.16*smoothstep(.06,.22,fract(p.y*150.)); col*=.9+.2*vn(vec3(p.x*40.,p.y*200.,p.z*10.)); }
   else if(uKind<10.8){ col=mix(vec3(.30,.17,.09),vec3(.60,.38,.22),sh); col+=vec3(.9,.6,.2)*uCr*.5*step(.004,abs(p.y))*0.; }
   else if(uKind<11.3){ col=vec3(.78,.60,.40)*mix(.55,1.08,sh); col*=.84+.26*vn(p*80.); col=mix(col,vec3(.30,.19,.10),smoothstep(.7,.88,vn(p*430.+1.))*.75); col=mix(col,vec3(.95,.82,.62),smoothstep(.8,.95,vn(p*270.+7.))*.35); }
   else if(uKind<11.8){ col=vec3(.90,.70,.30)*mix(.6,1.1,sh); }
   else if(uKind<12.5){ col=vec3(.76,.12,.12)*mix(.6,1.1,sh); }
   else if(uKind<13.5){
#ifdef WAVE
     /* v21 sea in the bottle: four wave trains (the same the vertex shader moves by) plus fine capillary ripples; dark troughs, light passing green
        through the thin crests, Schlick fresnel to the sunset sky, sun glitter, cell foam on breaking crests, along the waterline, in the bow wave and the wake */
     vec3 wv=sw3(p.xz); float Aw=.009*vEnv, h=wv.x;
     vec2 rq=vec2(p.x*190.-uT*.6,p.z*210.+uT*.25); float r0=vn(vec3(rq,uT*.4)), r1=vn(vec3(rq+vec2(.35,0.),uT*.4)), r2=vn(vec3(rq+vec2(0.,.35),uT*.4));
     vec3 n=normalize(vec3(-wv.y*Aw-(r1-r0)*.09, 1., -wv.z*Aw-(r2-r0)*.09));
     float hn=clamp(h/1.08*.5+.5,0.,1.), ndv=max(dot(n,V),0.);
     vec3 deepc=vec3(.015,.11,.19), bodyc=vec3(.03,.27,.36), sss=vec3(.18,.62,.54), shalc=vec3(.34,.68,.66);
     col=mix(deepc,bodyc,hn); col+=sss*pow(hn,2.2)*(.35+.65*max(dot(normalize(-L+n*.4),V),0.))*.55*vEnv;
     col=mix(shalc,col,smoothstep(.0,.5,vEnv));
     float F=.02+.98*pow(1.-ndv,5.); vec3 R=reflect(-V,n); vec3 skyc=mix(vec3(1.,.80,.58),vec3(.58,.72,.92),smoothstep(-.02,.55,R.y)); col=mix(col,skyc,clamp(F*1.1,0.,1.));
     float sun=pow(max(dot(n,Hh),0.),420.)*5.+pow(max(dot(n,Hh),0.),60.)*.25; float glit=smoothstep(.6,.85,vn(vec3(p.x*420.,p.z*420.,uT*2.)))*pow(max(dot(n,Hh),0.),40.); col+=vec3(1.,.93,.80)*(sun+glit*.8);
     float crest=smoothstep(.86,1.,hn)*vEnv;
     float hd=length(vec2((p.x-.5)/.31,p.z/.078)), fx=(p.x-.5)/.31;
     float wl=1.-smoothstep(.0,.07,abs(hd-1.02)), bow=(1.-smoothstep(.0,.06+.16*smoothstep(.3,1.,fx),abs(hd-1.03)))*smoothstep(.15,.95,fx);
     float d=.19-p.x, kel=0.; if(d>0.){ kel=exp(-pow((abs(p.z)-d*.36)/(.003+d*.05),2.))*exp(-d*5.)+exp(-pow(p.z/(.012+d*.2),2.))*exp(-d*8.)*.9; }
     /* the lace pattern (a cell noise) only where there can be foam: most of the sea skips it, which keeps the close dive fast */
     float fq=crest*.9+wl*.6+bow+kel, foam=0.;
     if(fq>.02){ vec2 c1=cell2(vec2(p.x*95.-uT*.25,p.z*110.)); float lace=(1.-smoothstep(.0,.09,c1.y-c1.x))*smoothstep(.25,.6,vn(vec3(p.x*60.,p.z*70.,uT*.2)))+smoothstep(.62,.8,vn(vec3(p.x*150.,p.z*170.,uT*.3)))*.5;
       foam=clamp(fq*clamp(lace*1.6,0.,1.)+(bow+kel)*.25,0.,1.); col=mix(col,vec3(.95,.97,.96)*(.85+.2*max(dot(n,L),0.)),foam*.92); }
     /* meniscus: light where the surface meets the glass, along the sides, into the base and up the shoulder */
     float men=vMen; col=mix(col,vec3(.82,.94,.93),men*.55);
     col+=vec3(.5,.3,.08)*uCr*.15;
     float al=mix(.62,.9,smoothstep(.0,.5,vEnv)); al=max(al,max(F,max(foam,men*.7)));
     gl_FragColor=vec4(col,clamp(al,0.,.97)); return;
#else
     /* the body of the water seen through the glass below the surface: teal near the top, deep blue in the belly, lighter where it is thin at the glass */
     float dep=clamp((.14-p.y)/.13,0.,1.); col=mix(vec3(.12,.48,.54),vec3(.03,.18,.31),dep); col=mix(col,vec3(.40,.70,.70),(1.-smoothstep(.0,.03,p.y))*.0);
     float fz=pow(1.-max(dot(N,V),0.),2.); col=mix(col,vec3(.55,.78,.80),fz*.25); col+=vec3(.5,.3,.08)*uCr*.12;
     float al=mix(.55,.85,dep);
     gl_FragColor=vec4(col,clamp(al,0.,.96)); return;
#endif
   }
   else if(uKind<14.3){ col=mix(vec3(.20,.12,.07),vec3(.50,.33,.19),sh); }
   else if(uKind>18.5&&uKind<21.5){ vec3 Nl=normalize(vNl); float up=step(.5,Nl.y);
     if(uKind<19.5){ /* the captain's table: dark oiled oak legs and apron, grain running along each piece */
       float gr=vn(vec3(p.x*900.,p.y*90.,p.z*900.))*.6+vn(vec3(p.x*2400.,p.y*300.,p.z*2400.))*.4; col=mix(vec3(.17,.10,.06),vec3(.46,.29,.17),sh)*(.82+.3*gr); col+=vec3(.9,.7,.5)*pow(max(dot(N,Hh),0.),30.)*.12; }
     else if(uKind<20.5){ /* table top: the big board's deck planks themselves. The same formula as ground19, run in the big scene's coordinates
       (X = Xb + squares * q), the same board contact, distance haze and warm filter, so where the bottle hands over the two pictures are one. */
       if(up<.5){ col=mix(vec3(.17,.10,.06),vec3(.46,.29,.17),sh); }
       else { float X=uGq.x+p.x/.008*uGq.z, Z=uGq.y-p.z/.008*uGq.z, aX=fwidth(X)+1e-5, aZ=fwidth(Z)+1e-5, px=max(aX,aZ);
         float pw=.62, pi=floor(X/pw), pf=fract(X/pw), ph1=g21(vec2(pi,3.7)), ph2=g21(vec2(pi,9.1));
         float jl=5.2+2.*ph2, jz=(Z+ph1*9.)/jl, ji=floor(jz), jf=fract(jz)*jl;
         vec3 wd=c3(198.,160.,116.)*(.9+.2*g21(vec2(pi,ji+1.3)));
         float gr=gfb(vec2(X*34.+ph1*20.,Z*1.1+ji*3.))-.5, gr2=gvn(vec2(X*150.,Z*5.))-.5; float gk=1.-smoothstep(.01,.05,aX);
         wd*=1.+gr*.16*gk+gr2*.07*(1.-smoothstep(.003,.012,aX))+(gfb(vec2(X*.8,Z*.5))-.5)*.08;
         float seam=1.-smoothstep(.0,.022+aX,min(pf,1.-pf)*pw); wd=mix(wd,c3(84.,60.,42.),seam*.75);
         float jd=min(jf,jl-jf); float joint=1.-smoothstep(.0,.02+aZ,jd); wd=mix(wd,c3(84.,60.,42.),joint*.65);
         float pg=1.-smoothstep(.028,.04+px,length(vec2(abs(pf-.5)*pw-.16,jd-.14))); wd=mix(wd,c3(120.,88.,60.),pg*.7*(1.-smoothstep(.01,.03,px)));
         wd*=1.+.05*sin(X*.5+Z*.3);
         vec2 bh=vec2(4.45*uGq.z), dq=abs(vec2(X,Z)-uGq.xy)-bh; float sd=length(max(dq,0.))+min(max(dq.x,dq.y),0.);
         vec2 nr=normalize(sign(vec2(X,Z)-uGq.xy)*max(dq,vec2(0.))+1e-5); float lit=dot(nr,-normalize(vec2(.45,-1.35)));
         float rg=exp(-pow((sd-.05)/.032,2.))*(1.+.4*(gvn(vec2(X*20.,Z*20.))-.5));
         wd*=1.+rg*(.07*lit-.035); wd*=1.-.28*(1.-smoothstep(0.,.022,sd));
         vec2 dq2=abs(vec2(X,Z)-uGq.xy-vec2(.03,-.08))-bh; float sd2=length(max(dq2,0.))+min(max(dq2.x,dq2.y),0.); wd*=1.-.16*(1.-smoothstep(-.02,.14,sd2));
         vec3 wo=wd; float td=length(cameraPosition-vW)*uGq.w; wd=mix(wd,c3(218.,232.,236.),clamp((1.-exp(-td/48.))*.92,0.,1.));
         col=clamp(uFm*wd,0.,1.);
         /* seen from across the deck the same planks are dark oiled teak, lit like the legs, with no big-scene haze; uTk (from the camera's distance to the
            table, so a function of t) runs to exactly 0 before the hand-over, where the top is the big board's floor again */
         if(uTk>0.){ vec3 dk=wo*vec3(.50,.40,.32)*mix(.78,1.1,sh)+vec3(.9,.7,.5)*pow(max(dot(N,Hh),0.),30.)*.12; col=mix(col,dk,uTk); } } }
     else { /* the board on the table, drawn as the big board looks on screen: pink-cream sand squares with fine speckle, thin light ridges,
       sea-glass water filling each dark square with a pale caustic net, a cream border (its letters are a label plane above) */
       vec2 bq=vec2(p.x+.032,.032-p.z)/.008; vec2 bd=abs(bq-4.)-4.; float sdb=max(bd.x,bd.y);
       col=c3(228.,199.,169.)*(.97+.05*vn(vec3(bq*30.,1.))); col*=1.-.06*smoothstep(.38,.45,sdb);
       if(sdb<0.){ vec2 cq=floor(bq), fq=abs(fract(bq)-.5); float wsq=1.-mod(cq.x+cq.y,2.), e=max(fq.x,fq.y);
         vec3 cr=c3(233.,210.,181.)*(.95+.1*vn(vec3(bq*46.,2.)))*(1.+.04*(vn(vec3(bq*120.,3.))-.5));
         float cn=1.-abs(vn(vec3(bq*5.,uT*.25))-vn(vec3(bq*5.3+7.,uT*.2)))*2.2; cn=smoothstep(.55,1.,cn);
         vec3 wt=mix(c3(141.,156.,147.),c3(162.,174.,165.),vn(vec3(bq*2.2,uT*.15)))+vec3(.12,.12,.1)*cn;
         col=wsq>.5?mix(wt,c3(206.,190.,165.),smoothstep(.43,.455,e)):cr;
         col=mix(col,c3(242.,224.,200.),smoothstep(.465,.485,e)*(1.-smoothstep(.495,.5,e)));
         float pd=length(bq-vec2(4.5,1.5)-vec2(.35,-.3)*uPk)/max(uPk*.55,.02); col*=1.-.22*(1.-smoothstep(.3,.9,pd)); }
       if(up<.5) col*=mix(.6,.8,sh); }
     gl_FragColor=vec4(col,1.); return; }
   else if(uKind>21.5){
     if(uKind<22.5){ /* hull: copper below the waterline, a cream boot-top, black topsides with strakes, two wales, the ochre gun band with black port lids, an ochre line on the bulwark, the stern gallery */
       float u=(p.x+.25)/.5, dk=.03+.024*pow(abs(2.*u-1.),2.2)+.011*(1.-smoothstep(.27,.30,u))+.009*smoothstep(.84,.87,u), y=p.y-dk;
       vec3 blk=vec3(.11,.095,.085), och=vec3(.80,.60,.29), cop=vec3(.62,.42,.27), cre=vec3(.90,.84,.70), gil=vec3(.78,.60,.27);
       col=blk+vec3(.04,.035,.03)*smoothstep(.8,.95,fract(p.y/.0042));
       float fp=fract((p.x+.2)/.04), port=step(.38,fp)*step(fp,.62)*step(-.0158,y)*step(y,-.0082)*step(-.2,p.x)*step(p.x,.2);
       col=mix(col,och,step(-.0172,y)*step(y,-.0068)*(1.-port));
       col+=vec3(.06,.05,.04)*((1.-smoothstep(.0,.0011,abs(y+.019)))+(1.-smoothstep(.0,.0011,abs(y+.0052))));
       col=mix(col,och,step(.0052,y)*step(y,.0068));
       col=mix(col,cre,step(-.0128,p.y)*step(p.y,-.0092)); col=mix(col,cop*(.9+.15*vn(p*400.)),step(p.y,-.0128));
       if(p.x<-.2485&&abs(p.z)<.04){ float wz=fract(p.z/.0105+.5), win=step(.0022,y)*step(y,.0098)*step(.18,wz)*step(wz,.82)*step(abs(p.z),.031); col=mix(blk,gil,step(.0105,y)*step(y,.0128)+step(-.002,y)*step(y,.0012)); col=mix(col,vec3(.12,.16,.23)+vec3(1.,.72,.32)*uCr*.9,win); }
       col*=mix(.6,1.05,sh); col+=vec3(1.)*pow(max(dot(N,Hh),0.),24.)*.07; col+=vec3(.5,.3,.1)*uCr*.06; }
     else if(uKind<23.5){ col=mix(vec3(.06,.06,.065),vec3(.27,.26,.25),sh); col+=vec3(.8)*pow(max(dot(N,Hh),0.),40.)*.25; }
     else if(uKind<24.5){ col=mix(vec3(.45,.30,.10),vec3(.93,.75,.36),sh); col+=vec3(1.,.9,.6)*pow(max(dot(N,Hh),0.),30.)*.45; col+=vec3(1.,.7,.3)*uCr*.25; }
     else { /* sealing wax: deep red, glossy, a little light passing into the thin drips */
       col=mix(vec3(.30,.03,.04),vec3(.72,.11,.10),sh)*(.92+.12*vn(p*300.)); col+=vec3(.9,.25,.12)*pow(1.-nv,2.)*.18; col+=vec3(1.,.88,.82)*pow(max(dot(N,Hh),0.),60.)*.6; }
     gl_FragColor=vec4(col,1.); return; }
   else if(uKind>17.5){ col=mix(vec3(.557,.486,.388),vec3(.914,.867,.765),smoothstep(.05,.6,lam)); col=mix(col,vec3(.969,.945,.898),smoothstep(.6,.95,lam)); col+=vec3(.56,.69,.85)*pow(1.-nv,3.)*.25; col+=vec3(1.)*pow(max(dot(N,Hh),0.),40.)*.25; gl_FragColor=vec4(col,1.); return; }
   else if(uKind>16.5){ /* deck: teak planks running fore and aft */
     float pw=.0078, pi=floor(p.z/pw), pf=fract(p.z/pw), ph1=fract(sin(pi*12.9898)*43758.5453);
     col=vec3(.78,.63,.45)*(.9+.2*ph1); col*=.94+.1*vn(vec3(p.x*26.,pi*3.,1.))+.05*(vn(vec3(p.x*160.,p.z*900.,2.))-.5);
     col*=1.-.42*(1.-smoothstep(.0,.07,min(pf,1.-pf))); float jx=fract(p.x/.085+ph1*7.); col*=1.-.35*(1.-smoothstep(.0,.012,min(jx,1.-jx)));
     col*=mix(.93,1.02,sh); gl_FragColor=vec4(col,1.); return; }
   else { col=mix(vec3(.42,.32,.2),vec3(.82,.70,.50),sh); col*=.8+.2*step(.5,fract(atan(p.y,p.x)*9.)); }
   col+=vec3(1.,.6,.3)*pow(1.-nv,3.)*.12;
   gl_FragColor=vec4(col,1.); return; }
 if(uKind<.5){
   /* v19b skin, object units = apple height (0 floor, 1 rim): rich red, crimson shade, meridian streaks, lenticels, yellow ground colour, waxy gloss */
   float ph=atan(p.z,p.x), rr=length(p.xz), yN=p.y; vec3 Nl=normalize(vNl);
   vec3 crim=vec3(.431,.071,.086), red=vec3(.702,.078,.122), lit=vec3(.86,.21,.13);
   float wl=clamp(ndl*.5+.5,0.,1.), sky=max(N.y,0.), bnc=max(-N.y,0.);
   float fl=clamp(dot(N,normalize(vec3(-.55,.55,.62)))*.5+.5,0.,1.);
   float lev=clamp(wl*.5+fl*.36+sky*.06+.06+(vn(p*14.)-.5)*.06,0.,1.);
   vec3 col=mix(crim,red,smoothstep(.2,.56,lev)); col=mix(col,lit,smoothstep(.66,1.,lev));
   float cav=(1.-smoothstep(.15,.26,rr))*smoothstep(.72,.86,yN);
   float cal=(1.-smoothstep(.03,.13,rr))*(1.-smoothstep(.02,.08,yN));
   col=mix(col,crim*.92,(1.-smoothstep(.0,.38,yN))*.5);
   vec3 q=p*vec3(7.,3.,7.); float wv=vn(q*1.7+4.)*1.4; col*=.95+.07*vn(q+wv)+.04*(vn(p*vec3(20.,7.,20.)+wv)-.5);
   /* streaks: along the meridians from the cavity toward the base, varied width and length */
   float pw=ph+.07*vn(vec3(p.x*2.2,p.y*2.,p.z*2.2))-.06*yN*vn(vec3(ph*1.5,2.,3.)); float ft=clamp((1.-yN)/.92,0.,1.);
   float sD=vn(vec3(pw*21.,yN*2.4,2.)), sD2=vn(vec3(pw*57.+3.,yN*3.8,5.)), sD3=vn(vec3(pw*110.+7.,yN*6.,6.)), sY=vn(vec3(pw*33.+1.,yN*2.6,8.));
   float lenD=1.-smoothstep(.35,1.05,ft+(vn(vec3(pw*7.,1.,1.))-.5)*.9);
   float dS=(smoothstep(.5,.85,sD)*.6+smoothstep(.6,.9,sD2)*.4+smoothstep(.7,.95,sD3)*.18)*lenD;
   float lenY=1.-smoothstep(.1,.75,ft+(vn(vec3(pw*5.,4.,1.))-.5)*.8);
   float yS=(smoothstep(.8,.95,sY)*.7+smoothstep(.75,.95,sY*.5+sD2*.5)*.3)*lenY*(1.-cav);
   float chk=smoothstep(.15,.85,dot(Nl,normalize(vec3(.78,-.12,.6))))*smoothstep(.06,.3,yN)*(1.-smoothstep(.62,.9,yN));
   chk*=.55+.6*vn(vec3(pw*5.,yN*3.,21.)); vec3 grd=mix(vec3(.86,.66,.20),vec3(.74,.70,.26),vn(p*3.+7.))*mix(.78,1.08,lev);
   col=mix(col,grd,clamp(chk,0.,1.)*.5*(1.-clamp(dS*1.5+yS*.2,0.,1.)*.75));
   col=mix(col,crim*mix(.82,1.1,lev),clamp(dS,0.,1.)*.34*(1.-cav*.6));
   col=mix(col,vec3(.90,.50,.17)*mix(.5,1.,lev),clamp(yS,0.,1.)*.2);
   /* yellow showing through near the cavity and on the sunlit shoulder */
   vec3 Nh=normalize(vec3(N.x,0.,N.z)+vec3(1e-4)); vec3 Lh=normalize(vec3(L.x,0.,L.z)+vec3(1e-4)); float sun=smoothstep(-.1,.9,dot(Nh,Lh));
   float yg=smoothstep(.72,.97,yN)*(1.-smoothstep(.22,.42,rr))*.4+sun*smoothstep(.45,.82,yN)*.2;
   yg*=.45+.8*vn(vec3(pw*6.,yN*4.,9.)); col=mix(col,vec3(.90,.58,.17)*mix(.6,1.05,lev),clamp(yg,0.,.55)*(1.-dS*.5));
   /* cavity: darker inside, yellow-green with fine radiating streaks */
   float rad=smoothstep(.4,.85,vn(vec3(ph*44.,rr*7.,4.)))*.6+smoothstep(.5,.9,vn(vec3(ph*90.,rr*12.,7.)))*.4;
   vec3 cc=mix(vec3(.55,.50,.17),vec3(.42,.12,.08),rad*.8)*mix(.5,1.,lev);
   float cin=cav*(1.-smoothstep(.05,.2,rr)); col=mix(col,cc,cav*.75); col*=1.-.38*cin;
   float hol=(1.-smoothstep(.17,.34,rr))*smoothstep(.7,.86,yN); col=mix(col,mix(col,vec3(.55,.42,.14),.35)*.62,hol*(.55+.25*rad));
   col=mix(col,vec3(.40,.30,.12)*mix(.6,1.,lev),cal*.55);
   /* lenticels: tiny pale dots, denser near the top, faded on the shadow side (triplanar on the body so they follow the surface) */
   vec3 aw=pow(abs(Nl),vec3(4.)); aw/=dot(aw,vec3(1.)); float keep=mix(.9,.64,smoothstep(.15,.95,yN));
   vec3 e1=cell(p.zy*52.+1.3), e2=cell(p.xz*52.+5.1), e3=cell(p.xy*52.+9.7);
   float d1=(1.-smoothstep(.06+.07*e1.x,.11+.07*e1.x,e1.y))*step(keep,fract(e1.x*7.31));
   float d2=(1.-smoothstep(.06+.07*e2.x,.11+.07*e2.x,e2.y))*step(keep,fract(e2.x*7.31));
   float d3=(1.-smoothstep(.06+.07*e3.x,.11+.07*e3.x,e3.y))*step(keep,fract(e3.x*7.31));
   float lent=d1*aw.x+d2*aw.y+d3*aw.z; col=mix(col,vec3(.98,.86,.64)*mix(.7,1.,lev),lent*(.1+.22*smoothstep(.25,.85,lev))*(1.-cav));
   /* gloss: one soft key highlight on the sunward shoulder, a smaller one lower down, broad satin sheen; edges broken so it dissolves into the red */
   float brk=vn(vec3(ph*12.,yN*18.,3.))*.6+vn(p*46.)*.4;
   vec3 Lk=normalize(vec3(-.8,.62,.42)); float nk=max(dot(N,normalize(Lk+V)),0.);
   float hl=smoothstep(.3,1.,pow(nk,9.)+(brk-.5)*.3); col=mix(col,vec3(1.,.86,.80),hl*.34*(1.-cav)); float hc=smoothstep(.45,.95,pow(nk,60.)+(brk-.5)*.3); col=mix(col,vec3(1.,.96,.9),hc*.6*(1.-cav));
   float cw=smoothstep(.25,.7,dot(N,normalize(vec3(-1.,.62,.32))))*smoothstep(.2,.42,yN)*(1.-cav); float cr=smoothstep(.22,.38,nv)*(1.-smoothstep(.46,.66,nv)); col=mix(col,vec3(1.,.83,.83),cr*cw*.0);
   col+=vec3(.20,.08,.06)*pow(nk,5.)*.45*(1.-cav);
   vec3 L2=normalize(vec3(-.75,-.08,.5)); float n2=max(dot(N,normalize(L2+V)),0.);
   float h2=smoothstep(.35,.95,pow(n2,90.)+(brk-.5)*.3)*(1.-smoothstep(.35,.6,yN))*smoothstep(.08,.2,yN); col=mix(col,vec3(1.,.90,.82),h2*.32);
   /* cool sky reflection across the tops of the shoulders */
   col=mix(col,vec3(.66,.75,.91),smoothstep(.5,.95,N.y)*(.04+.1*pow(1.-nv,2.))*(1.-cav)*smoothstep(.6,.85,yN)*smoothstep(.35,.75,vn(vec3(ph*5.,yN*8.,12.))));
   /* warm rim of light along the edge facing the low sun */
   float rimK=pow(1.-nv,2.5)*smoothstep(-.1,.7,dot(N,normalize(vec3(L.x,.25,L.z)))); col+=vec3(1.,.57,.25)*rimK*.6*(.75+.25*brk);
   /* warm bounce from the cream tiles on the underside of the shadow side */
   col+=vec3(.52,.38,.24)*smoothstep(.0,.85,bnc)*(1.-wl*.8)*.32+vec3(.34,.20,.11)*(1.-smoothstep(.0,.3,yN))*(1.-wl)*.22;
   col*=mix(.8,1.,smoothstep(.0,.5,nv));
   col*=mix(.66,1.,smoothstep(.0,.16,vW.y));
   col=max(col,crim*.7);
   gl_FragColor=vec4(col,smoothstep(0.,.1,nv)); return; }
 vec3 col;
 if(uKind<2.5){
   float az=abs(p.z); float cv=1.-smoothstep(0.,.006,az); float sv=abs(fract(p.x*18.-az*13.)-.5); float vs=(1.-smoothstep(0.,.07,sv))*smoothstep(.008,.02,az)*(1.-smoothstep(.1,.14,az));
   col=mix(vec3(.2,.39,.16),vec3(.34,.58,.26),smoothstep(.15,.85,lam)); col=mix(col,vec3(.62,.74,.45),max(cv,vs*.4)*.55);
   if(!gl_FrontFacing) col=col*.6+vec3(.015,.025,.02);
   col+=vec3(.8,.5,.2)*pow(1.-nv,3.)*.18;
 } else if(uKind<3.5){ col=mix(vec3(.24,.13,.06),vec3(.52,.31,.15),smoothstep(.15,.85,lam)); col*=.85+.3*vn(vec3(p.x*90.,p.y*7.,p.z*90.)); col=mix(col,vec3(.62,.50,.34)*(.7+.4*lam),smoothstep(.34,.48,p.y)*.6); }
 else if(uKind<4.5){ col=mix(vec3(.30,.19,.10),vec3(.62,.46,.30),smoothstep(.1,.9,lam)); }
 else if(uKind<5.5){ /* each pebble its own stone, picked by where it lies: warm sandstone, cool slate or grey */ float pk=fract(sin(dot(floor(vW.xz*1.7),vec2(12.99,78.23)))*43758.5); vec3 st=pk<.34?vec3(.88,.74,.60):pk<.67?vec3(.70,.76,.82):vec3(.84,.78,.70); col=mix(st*vec3(.40,.38,.40),st,smoothstep(.12,.9,lam)); col*=.9+.2*vn(p*24.); col=mix(col,col*.6,smoothstep(.72,.86,vn(p*160.))*.6); col=mix(col,col*1.25+vec3(.05),smoothstep(.8,.9,vn(p*110.+5.))*.4); col=mix(col,vec3(.93,.91,.88)*mix(.6,1.05,lam),(1.-smoothstep(.0,.07,abs(p.y*.8+p.x*.5-.12+.04*sin(p.z*9.))))*.85); float s=pow(max(dot(N,Hh),0.),30.); col=mix(col,vec3(1.,.95,.86),smoothstep(.3,.7,s)*.35); col+=vec3(.12,.06,.03)*(1.-smoothstep(-.6,.1,N.y)); }
 else if(uKind<6.5){ /* scallop: a fan from the hinge at +z, two ears at the hinge, raised ribs lighter on their crowns, growth rings, coral to cream */
   vec2 h=vec2(p.x,p.z-.46); float an=atan(h.x,-h.y), rr=length(h);
   bool ear=abs(p.x)<.2&&p.z>.3&&rr<.15;
   float rib=pow(abs(cos(an*9.5)),.6), gro=.5+.5*sin(rr*60.+vn(p*18.)*2.);
   col=mix(vec3(.82,.42,.31),vec3(.99,.83,.69),smoothstep(.2,.95,rr)); col=mix(col,vec3(.99,.93,.85),rib*.4); col*=.88+.12*gro; if(ear) col=mix(col,vec3(.95,.82,.72),.5);
   col*=mix(.55,1.06,smoothstep(.1,.9,lam)); col*=1.-.25*(1.-rib)*smoothstep(.3,.9,rr); col=mix(col,vec3(1.,.98,.95),smoothstep(.25,.6,pow(max(dot(N,Hh),0.),40.))*.4);
 } else { /* whelk: sand ground, spiral sutures climbing the spire, brown flames, a pearly aperture along the underside of the body whorl */
   vec3 q=vO; float ax=q.x*cos(.12)+q.y*sin(.12); float an=atan(q.z,q.y), u=-ax+1.04;
   float sut=1.-smoothstep(.0,.12,abs(fract(u*7.5+an/6.2832)-.5)*2.); float spire=smoothstep(.62,.8,u);
   float fl=smoothstep(.55,.78,vn(vec3(u*12.,an*2.5,1.)));
   col=mix(vec3(.82,.68,.52),vec3(.98,.92,.82),smoothstep(.12,.9,lam)); col=mix(col,vec3(.52,.33,.22),fl*.55); col=mix(col,col*.62,sut*mix(.35,.9,spire));
   float ap=(1.-smoothstep(.15,.35,abs(an-3.1415*.5-.4)))*smoothstep(.12,.2,u)*(1.-smoothstep(.55,.66,u)); col=mix(col,mix(vec3(.98,.80,.74),vec3(.92,.88,.98),.5+.5*sin(nv*7.)),ap*.85);
   col=mix(col,vec3(1.,.98,.95),smoothstep(.25,.6,pow(max(dot(N,Hh),0.),36.))*.45);
 }
 gl_FragColor=vec4(col,1.);
}`;
  const FVS8 = `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
  const FFS8 = `#include <packing>
uniform vec3 uLd; uniform vec4 uSph[6]; uniform vec4 uLb[5]; uniform vec4 uOb[6]; uniform vec4 uOk[6]; uniform float uT; uniform sampler2D uSM; uniform mat4 uLM; uniform vec4 uSMk; varying vec3 vW;
` + NZ8 + `
/* contact + ambient occlusion per object: o=(x,z,a,b) footprint ellipse, k=(kind,rot,height,contactRadius) */
vec2 objAO(vec2 P,vec4 o,vec4 k){ vec2 d=P-o.xy; float c=cos(k.y), s=sin(k.y); vec2 lc=vec2(c*d.x+s*d.y,-s*d.x+c*d.y); float de=length(lc/o.zw);
 return vec2(exp(-pow(length(d)/k.w,2.)*1.6), 1.-smoothstep(.15,k.x<.5?1.08:1.3,de)); }
float tapB(vec2 uv,float zr){ vec2 st=uv*2048.-.5; vec2 f=fract(st); vec2 b=(floor(st)+.5)/2048.; float t=1./2048.;
 float a=step(unpackRGBAToDepth(texture2D(uSM,b)),zr), c=step(unpackRGBAToDepth(texture2D(uSM,b+vec2(t,0.))),zr), d=step(unpackRGBAToDepth(texture2D(uSM,b+vec2(0.,t))),zr), e=step(unpackRGBAToDepth(texture2D(uSM,b+vec2(t))),zr);
 return mix(mix(a,c,f.x),mix(d,e,f.x),f.y); }
/* sun shadow map, PCSS: blocker search, then a filter whose radius grows with the distance to the blocker */
float sunShadow(vec3 wp){
 vec4 lp=uLM*vec4(wp,1.); vec3 c=lp.xyz*.5+.5; if(c.x<0.||c.x>1.||c.y<0.||c.y>1.) return 0.;
 float zr=min(c.z,1.)-uSMk.w; float tx=1./2048.;
 float rot=.3;
 float bs=0., bn=0.; { float d=unpackRGBAToDepth(texture2D(uSM,c.xy)); if(d<zr){ bs+=d*2.; bn+=2.; } }
 for(int i=0;i<6;i++){ float fi=float(i); float r=sqrt((fi+.5)/6.); float an=fi*2.39996+rot; float d=unpackRGBAToDepth(texture2D(uSM,c.xy+vec2(cos(an),sin(an))*r*uSMk.y)); if(d<zr){ bs+=d; bn+=1.; } }
 if(bn<.5) return 0.;
 float dzW=(zr-bs/bn)*uSMk.z; float pr=max((.012+min(dzW,.9)*.03)/uSMk.x,2.5*tx);
 float sh=0.;
 float rp=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)*6.2832;
 for(int i=0;i<8;i++){ float fi=float(i); float r=sqrt((fi+.5)/8.); float an=fi*2.39996+rp; sh+=tapB(c.xy+vec2(cos(an),sin(an))*r*pr,zr); }
 return smoothstep(0.,1.,sh/8.)*(1.-.6*smoothstep(.5,12.,dzW)); }
void main(){
 vec3 L=normalize(uLd); vec2 P=vW.xz; vec2 g=P+.5; vec2 fw=fwidth(g)+1e-4; float fwm=max(fw.x,fw.y);
 vec2 id=floor(g); vec2 de=.5-abs(fract(g)-.5);
 vec2 sg=sign(sin(3.14159265*g)); vec2 q=sg*clamp(de/fw,0.,1.); float chk=.5+.5*q.x*q.y;
 float tv=1.-smoothstep(.16,.45,fwm); chk=mix(.5,chk,tv);
 float h=h2(id), h1=h2(id+7.1);
 vec3 A=vec3(.541,.314,.224)*(.92+.14*h); vec3 B=vec3(.867,.82,.725)*(.95+.08*h1);
 vec3 col=mix(A,B,chk);
 { vec2 mq=P*1.6+id*5.3; float tw=vn(vec3(mq*1.3,h*7.))*1.6+vn(vec3(mq*3.1,h1*5.))*.6; float vein=1.-smoothstep(.0,.035+fwm*.8,abs(sin(mq.x*1.7+mq.y*.9+tw*2.6)));
   float vein2=1.-smoothstep(.0,.02+fwm*.8,abs(sin(mq.x*.6-mq.y*2.3+tw*3.4+1.7)))*step(.55,h1);
   col=mix(col,col*vec3(.86,.84,.82),clamp(vein*.5+vein2*.35,0.,1.)*chk*tv);
   float pore=smoothstep(.78,.9,vn(vec3(P*90.,h*3.)))*(1.-chk); col=mix(col,col*.72,pore*.5*tv); col=mix(col,col*1.12,smoothstep(.82,.95,vn(vec3(P*55.,h1*4.)))*(1.-chk)*.4*tv); }
 float bt=vn(vec3(P.x*3.5+h*9.,P.y*22.,h*10.))*.55+vn(vec3(P*vec2(17.,40.),h*3.))*.45; col*=1.+(bt-.5)*.11*tv;
 col*=1.+(vn(vec3(P*1.7,h*5.))-.5)*.06*tv;
 vec3 cr=cell(P*2.6+id*3.7); float crk=(1.-smoothstep(0.,.012+fwm*2.,cr.z-cr.y))*step(.74,h1)*smoothstep(.45,.7,vn(vec3(P*3.,h*11.)));
 col=mix(col,col*.7,crk*tv*.6);
 vec3 ce=cell(P*6.); float ed=min(de.x,de.y); float chip=(1.-smoothstep(.05,.09,ce.y))*step(.82,ce.x)*(1.-smoothstep(.012,.08,ed));
 col=mix(col,col*.7+vec3(.06,.05,.04),chip*tv*.85);
 float gw=.011; float gx=1.-smoothstep(gw-fw.x*.6,gw+fw.x*.6,de.x), gz=1.-smoothstep(gw-fw.y*.6,gw+fw.y*.6,de.y); float gr=max(gx,gz);
 col=mix(col,vec3(.42,.34,.28),gr*mix(.25,.8,tv));
 float zs=vW.z; col*=1.-.38*(1.-smoothstep(0.,.18+fw.y,zs+14.9));
 float sh=sunShadow(vW), con=0., ao=1.;
 for(int i=0;i<6;i++){ vec4 o=uOb[i]; if(o.z<=0.) continue; vec2 r=objAO(P,o,uOk[i]); con=max(con,r.x); ao*=1.-.28*r.y; }
 vec3 Vd=normalize(vW-cameraPosition); vec3 Rd=reflect(Vd,vec3(0.,1.,0.));
 float fres=pow(1.-max(-Vd.y,0.),5.);
 col=mix(col,vec3(.72,.80,.92),fres*.12*tv);
 col+=vec3(1.,.82,.58)*pow(max(dot(Rd,L),0.),30.)*.2*(1.-gr*.6)*(1.-sh);
 col*=mix(vec3(1.),vec3(.47,.45,.46),clamp(sh,0.,1.)*.9); col*=ao; col*=mix(vec3(1.),vec3(.34,.30,.29),clamp(con,0.,1.)*.7);
 { float r0=length(P-uOb[0].xy); col*=1.-.22*exp(-pow(max(0.,r0-.42)/.2,2.)); col*=1.-.3*(1.-smoothstep(.3,.62,r0)); for(int i=0;i<4;i++){ vec4 b=uLb[i]; float d=length(P-b.xy); col*=1.-.62*b.z*exp(-pow(d/.07,2.)); col*=1.-.22*b.z*exp(-pow(d/.2,2.)); } }
 { vec4 cq=uLb[4]; vec2 d=P-cq.xy; float c=cos(cq.w), s=sin(cq.w); vec2 lc=vec2(c*d.x+s*d.y,-s*d.x+c*d.y);
   float k=exp(-pow(lc.x/.9,2.)*1.3-pow(lc.y/.17,2.))*cq.z, k2=exp(-pow(lc.x/1.5,2.)-pow(lc.y/.6,2.))*cq.z;
   col+=vec3(1.,.80,.50)*k*.34*(.65+.7*vn(vec3(lc.x*7.,lc.y*30.,2.)))*clamp(sh+.2,0.,1.)+vec3(.45,.60,.50)*k2*.08*sh; }
 vec3 oc=vW-uSph[0].xyz; float b=dot(oc,Rd); float cc=dot(oc,oc)-uSph[0].w*uSph[0].w; float disc=b*b-cc;
 if(disc>0.){ float th=-b-sqrt(disc); if(th>0.){ float brk=smoothstep(.25,.7,vn(vec3(vW.x*14.,vW.z*1.4,3.)))*.6+.4*vn(vec3(vW.x*38.,vW.z*3.,6.)); float sof=smoothstep(0.,uSph[0].w*uSph[0].w*.35,disc); col=mix(col,vec3(.50,.10,.09),clamp(exp(-th*1.5)*sof*(.4+.6*brk)*.75,0.,.5)); } }
 float dist=length(vW-cameraPosition); col=mix(col,vec3(.90,.79,.67),clamp(smoothstep(6.,26.,dist)*.5+(1.-tv)*.4,0.,.85));
 gl_FragColor=vec4(col,1.);
}`;
  const CVS8 = `varying vec3 vW; varying vec3 vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`;
  const CFS8 = `uniform vec3 uLd; uniform float uT; varying vec3 vW; varying vec3 vN;
` + NZ8 + `
void main(){ vec3 N=normalize(vN), L=normalize(uLd); vec2 fw=fwidth(vW.xy)+1e-4;
 float n=vn(vW*vec3(2.,9.,2.))*.5+vn(vW*vec3(9.,26.,9.))*.5;
 vec3 col=vec3(.82,.74,.64)*(.88+.18*n)*mix(.7,1.1,clamp(dot(N,L)*.5+.55,0.,1.));
 float jx=abs(fract(vW.x/1.7+.31)-.5)*1.7; col*=1.-.32*(1.-smoothstep(0.,.012+fw.x*1.2,.85-jx));
 if(N.z>.5){ float y=vW.y; float wl=smoothstep(.15+.04*vn(vec3(vW.x*3.,1.,uT*.1)),.2,y); col=mix(col,vec3(.36,.33,.32)*(.9+.2*n),wl*.75);
   col+=vec3(.55,.62,.72)*wl*pow(vn(vec3(vW.x*6.,y*40.,2.)),3.)*.4;
   col=mix(col,vec3(1.,.93,.80),(1.-smoothstep(0.,.006+fw.y*1.5,.24-y))*.75);
   col*=1.-.35*(1.-smoothstep(0.,.03+fw.y,y)); }
 else if(N.y>.5){ col=mix(col,vec3(.40,.37,.36),.55); }
 float dist=length(vW-cameraPosition); col=mix(col,vec3(.90,.79,.67),smoothstep(8.,30.,dist)*.3);
 gl_FragColor=vec4(col,1.); }`;
  const BVS8 = `varying vec3 vW; varying vec3 vN; varying vec3 vO; void main(){ vO=position; mat4 mm=modelMatrix;
#ifdef USE_INSTANCING
 mm=modelMatrix*instanceMatrix;
#endif
 vec4 w=mm*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(mm)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`;
  const BFS8 = `uniform vec3 uLd; varying vec3 vW; varying vec3 vN; varying vec3 vO;
` + NZ8 + `
void main(){ vec3 N=normalize(vN), L=normalize(uLd); float n=vn(vW*vec3(3.,7.,3.))*.5+vn(vW*vec3(14.,30.,14.))*.3+vn(vW*60.)*.2;
 float lam=clamp(dot(N,L)*.5+.55,0.,1.); vec3 col=vec3(.84,.77,.67)*(.86+.2*n)*mix(.62,1.08,lam);
 col*=1.-.25*(1.-smoothstep(.24,.36,vW.y)); col=mix(col,col*vec3(.78,.8,.78),smoothstep(.62,.8,vn(vW*vec3(5.,2.,5.)))*.35);
 col+=vec3(1.,.85,.62)*pow(max(dot(reflect(-L,N),normalize(cameraPosition-vW)),0.),12.)*.08;
 float dist=length(vW-cameraPosition); col=mix(col,vec3(.90,.79,.67),smoothstep(8.,30.,dist)*.32);
 gl_FragColor=vec4(col,1.); }`;
  const LFS8 = `uniform float uT; varying vec3 vW;
` + NZ8 + `
void main(){ float x=vW.x, y=vW.y-.24;
 float hg=.03+.04*vn(vec3(x*1.3-uT*.25,uT*.15,1.))+.025*vn(vec3(x*4.+uT*.6,2.,uT*.3));
 float a=1.-smoothstep(hg-.006,hg+.004,y); if(a<.01) discard;
 float crest=smoothstep(hg-.022,hg-.002,y)*smoothstep(.5,.78,vn(vec3(x*2.5-uT*.4,uT*.2,4.)));
 vec3 c=mix(vec3(.19,.37,.49),vec3(.30,.50,.60),clamp(y/max(hg,.001),0.,1.)); c=mix(c,vec3(.93,.95,.95),crest*.85);
 c=mix(c,vec3(.90,.79,.67),.2);
 gl_FragColor=vec4(c,a); }`;
  /* scallop: a fan surface from the hinge at +z, domed across its whole width, ribs raised; the outline and colour are in its shader (kind 6) */
  const shellGeo = T => { const P = [], I = [], NA = 96, NR = 32;
    for (let a = 0; a <= NA; a++) { const an = -1.1 + 2.2 * a / NA, rib = Math.pow(Math.abs(Math.cos(an * 9.5)), .6);
      for (let r = 0; r <= NR; r++) { const rr = .06 + .9 * r / NR, R = rr * (1 + .03 * rib); P.push(Math.sin(an) * R, .012 + .2 * Math.pow(Math.sin(Math.PI * Math.min(1, rr * .95 + .05)), .7) * (1 - .45 * Math.pow(an / 1.1, 2)) + .02 * rib * rr, .46 - Math.cos(an) * R); } }
    for (let a = 0; a < NA; a++) for (let r = 0; r < NR; r++) { const i0 = a * (NR + 1) + r, i1 = i0 + NR + 1; I.push(i0, i0 + 1, i1, i1, i0 + 1, i1 + 1); }
    const base = P.length / 3; [-1, 1].forEach((sd, k) => { const o = base + k * 4; P.push(0, .03, .46, sd * .2, .015, .44, sd * .2, .015, .32, 0, .05, .34); I.push(o, o + 1, o + 2, o, o + 2, o + 3); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const spiralGeo = T => { const pr = [[0, 0], [.05, .02], [.07, .12], [.1, .2], [.2, .28], [.32, .36], [.38, .46], [.39, .56], [.36, .66], [.3, .72], [.27, .74], [.25, .79], [.2, .84], [.18, .86], [.15, .9], [.11, .94], [.09, .96], [.06, .99], [.03, 1.02], [0, 1.04]];
    const g = new T.LatheGeometry(pr.map(([x, y]) => new T.Vector2(Math.max(x, .001), y)), 48); g.rotateZ(Math.PI / 2 - .12); g.computeBoundingBox(); g.translate(0, -g.boundingBox.min.y, 0); return g; };
  const BUILD = {
    apple8(T, scene, cam, light, K) {
      K.ground.visible = false; light.castShadow = false;
      const LD = new T.Vector3(-1, .34, -.85).normalize(), BYAW = -.42;
      const shared = { uLd: { value: LD }, uT: { value: 0 }, uCr: { value: 0 }, uTk: { value: 0 }, uGf: { value: 1 }, uPk: { value: 1 }, uGq: { value: new T.Vector4(0, 0, .5, 150) }, uFm: { value: new T.Matrix3() } };
      // the kind is a compile-time constant, so each part gets a small shader with only its own branch: one shader holding all twenty
      // took Direct3D about 8 s to compile on Windows, several times over, and stalled the first visit
      const am = (kind, o = {}) => new T.ShaderMaterial({ vertexShader: AVS8, fragmentShader: AFS8, defines: Object.assign({ uKind: kind.toFixed(3) }, o.defines || {}), side: o.side ?? T.FrontSide, transparent: !!o.tr, uniforms: Object.assign({}, shared) });
      /* v19b apple: real-apple profile in units of its own height (0 = floor, 1 = rim top): about as wide as tall (1 : .95), broad shoulders 35% from the top,
         sides curving in to ~70% at the base, five rounded lobes underneath, a deep wide stem cavity, one shoulder a touch higher and fuller */
      const PR = [[0, .03], [.1, .016], [.2, .003], [.3, .004], [.345, .03], [.36, .08], [.36, .3], [.36, .6], [.36, .93], [.352, 1.02], [.318, 1.11], [.25, 1.2], [.17, 1.275], [.122, 1.34], [.102, 1.42], [.1, 1.52], [.1, 1.6], [.124, 1.612], [.132, 1.65], [.124, 1.688], [.1, 1.7], [.086, 1.7]]; /* bottle: lathe along its own axis (y here), laid on its side below */
      const crv = new T.CatmullRomCurve3(PR.map(([x, y]) => new T.Vector3(x, y, 0)), false, 'centripetal');
      const pts = crv.getSpacedPoints(180).map(v => new T.Vector2(Math.max(v.x, .0005), v.y)); pts[0].x = .0005;
      const NP = pts.length, SEG = 192, ag = new T.LatheGeometry(pts, SEG), pa = ag.attributes.position; let minY = 0;
      const LB = [[.77, 1], [2.01, 1], [3.91, .92], [5.15, .92]], ad = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
      const lbLow = LB.map(() => ({ y: 9, x: 0, z: 0 })), PHA = -.25;
      for (let i = 0; i < pa.count; i++) { const x0 = pa.getX(i), z0 = pa.getZ(i), y0 = pa.getY(i), r0 = Math.hypot(x0, z0), ph = Math.atan2(z0, x0);
        let lf = 0; LB.forEach(([a, k]) => { lf += k * Math.exp(-Math.pow(ad(ph, a) / .5, 2)); });
        const wB = (1 - smooth(.03, .24, y0)) * smooth(.07, .2, r0), wS = 1 - smooth(.05, .42, y0), wR = 1 - smooth(.3, .85, y0);
        const sh = Math.cos(ph - PHA), up = smooth(.3, .75, y0) * (1 - .6 * smooth(.95, 1, y0)) * smooth(.12, .22, r0);
        const kk = 1;
        const y = y0;
        pa.setX(i, x0 * kk); pa.setZ(i, z0 * kk); pa.setY(i, y); minY = Math.min(minY, y);
        if (r0 > .15 && y0 < .1) LB.forEach(([a], j) => { if (Math.abs(ad(ph, a)) < .2 && y < lbLow[j].y) lbLow[j] = { y, x: x0 * kk, z: z0 * kk }; }); }
      ag.computeVertexNormals(); { const na = ag.attributes.normal; for (let j = 0; j < NP; j++) { const b = SEG * NP + j, v = new T.Vector3(na.getX(j) + na.getX(b), na.getY(j) + na.getY(b), na.getZ(j) + na.getZ(b)).normalize(); na.setXYZ(j, v.x, v.y, v.z); na.setXYZ(b, v.x, v.y, v.z); } na.needsUpdate = true; }
      const g = new T.Group(), S = 2.4; g.scale.setScalar(S); g.position.y = -.002; g.rotation.y = -.25; const bg = new T.Group(), BR = .36, BX = -.98; bg.rotation.y = BYAW; g.add(bg); let sg0 = null, glow = null, deckInfo = null, mp0 = null; const glassM = [], RB = { g: null, mats: [], B2W: { value: new T.Matrix4() }, cam: { value: new T.Vector3() }, ld: new T.Vector3(-4, 6, -5).normalize() }, SQ = .00104, SS = 1.2, SY0 = .17 + .012 * 1.2;
      { const lay = (m, k) => { m.rotation.z = -Math.PI / 2; m.position.set(BX, BR, 0); m.userData.noCast = true; m.material.depthWrite = false; if (k) { m.scale.set(.93, .972, .93); m.position.x += .024; } bg.add(m); glassM.push(m); return m; };
        lay(new T.Mesh(ag, am(8, { tr: true, side: T.BackSide }))).renderOrder = 1; lay(new T.Mesh(ag, am(8.3, { tr: true, side: T.BackSide })), 1).renderOrder = 1;
        lay(new T.Mesh(ag, am(8.3, { tr: true })), 1).renderOrder = 4; const gf = lay(new T.Mesh(ag, am(8, { tr: true }))); gf.renderOrder = 5; gf.userData.noCast = false;
        let tg = bg;
        const add = (geo, kind, x, y, z, o = {}) => { const m = new T.Mesh(geo, am(kind, { side: o.side, tr: o.tr, defines: o.defines })); if (o.tr) { m.material.depthWrite = false; m.renderOrder = 2; } m.position.set(BX + x, y, z); if (o.rz) m.rotation.z = o.rz; if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; if (o.sc) m.scale.set(o.sc[0], o.sc[1], o.sc[2]); if (tg !== bg || kind === 13) m.userData.noCast = true; tg.add(m); return m; };
        const grid = (NU, NV, fn) => { const P = [], I = []; for (let a = 0; a <= NU; a++) for (let b = 0; b <= NV; b++) { const q = fn(a / NU, b / NV * 2 - 1); P.push(q[0], q[1], q[2]); } for (let a = 0; a < NU; a++) for (let b = 0; b < NV; b++) { const i0 = a * (NV + 1) + b, i1 = i0 + NV + 1; I.push(i0, i1, i0 + 1, i1, i1 + 1, i0 + 1); } const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(P, 3)); ge.setIndex(I); ge.computeVertexNormals(); return ge; };
        /* cork and twine */
        add(new T.CylinderGeometry(.086, .097, .18, 24), 11, 1.7, BR, 0, { rz: -Math.PI / 2 });
        [1.47, 1.488, 1.506, 1.524].forEach((a, i) => add(new T.TorusGeometry(.105, .0075, 6, 28), 14.5, a, BR, 0, { ry: Math.PI / 2 + (i % 2 ? .05 : -.04) }));
        /* dipped in red sealing wax: a cap over the cork's end, drips running back down the cork, a stamped seal on the end */
        { const wg = new T.LatheGeometry([[0, 1.808], [.086, 1.808], [.103, 1.801], [.108, 1.786], [.108, 1.765], [.106, 1.75], [.103, 1.735], [.101, 1.72], [.0985, 1.712]].map(q => new T.Vector2(q[0], q[1])), 96), wp = wg.attributes.position;
          for (let i = 0; i < wp.count; i++) { const y = wp.getY(i); if (y > 1.766) continue; const th = Math.atan2(wp.getZ(i), wp.getX(i)), k = (1.766 - y) / .054;
            const run = Math.pow(Math.max(0, .55 * Math.sin(th * 3 + 1) + .35 * Math.sin(th * 7 + 2) + .2 * Math.sin(th * 13)), 1.4); wp.setY(i, 1.766 - (1.766 - y) * (.25 + .75 * Math.min(1, run))); }
          wg.computeVertexNormals(); add(wg, 25, 0, BR, 0, { rz: -Math.PI / 2, side: T.DoubleSide }); }
        add(new T.CylinderGeometry(.064, .07, .012, 30), 25, 1.812, BR, 0, { rz: -Math.PI / 2 });
        /* water lying in the belly of the bottle: level top with ripples, underside following the glass */
        /* The bottle lies on its side and only yaws, so the free surface is one flat plane at YS (the ship's waterline). Its outline is where that
           plane cuts the glass: the half width at each point along the axis comes from the glass's own lathe profile (the inner wall, held a touch
           inside the outer one), so the surface runs straight into the base and narrows into the shoulder instead of pinching to a point at both ends. */
        { const YS = .17, DY = BR - YS, STEP = .0005, NT = Math.ceil(1.75 / STEP);
          const rAt = xa => { let r = 0; for (let i = 0; i + 1 < NP; i++) { const a = pts[i], b = pts[i + 1]; if ((a.y - xa) * (b.y - xa) > 0 || a.y === b.y) continue; r = Math.max(r, a.x + (b.x - a.x) * (xa - a.y) / (b.y - a.y)); } return r; };
          const RT = new Float32Array(NT + 1); for (let i = 0; i <= NT; i++) RT[i] = rAt(i * STEP);
          const rO = xa => { if (xa < 0) return 0; const f = Math.max(0, Math.min(NT, xa / STEP)), i = Math.min(NT - 1, f | 0), k = f - i; return RT[i] + (RT[i + 1] - RT[i]) * k; };
          const rw = xa => Math.min(.975 * rO(xa), .93 * rO((xa - .024) / .972) + .017);
          let x0 = .3, x1 = .7; for (let x = .3; x > 0; x -= STEP) { if (rw(x) <= DY) break; x0 = x; } for (let x = .7; x < 1.75; x += STEP) { if (rw(x) <= DY) break; x1 = x; }
          const hw = xa => Math.sqrt(Math.max(0, rw(xa) * rw(xa) - DY * DY)), ax = u => x0 + (x1 - x0) * (.5 * u + .25 - .25 * Math.cos(Math.PI * u)), zs = v => Math.sin(Math.PI / 2 * v);
          const bot = (xa, z) => BR - Math.sqrt(Math.max(0, rw(xa) * rw(xa) - z * z));
          { const NU = 200, NV = 44, wg = grid(NU, NV, (u, v) => { const a = ax(u); return [a, YS, zs(v) * hw(a)]; }), env = new Float32Array((NU + 1) * (NV + 1)), men = new Float32Array((NU + 1) * (NV + 1));
            const ss = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
            for (let a = 0; a <= NU; a++) { const xa = ax(a / NU), r = rw(xa); for (let b = 0; b <= NV; b++) { const z = zs(b / NV * 2 - 1), rg = Math.sqrt(DY * DY + z * z * hw(xa) * hw(xa));
              env[a * (NV + 1) + b] = Math.sqrt(Math.max(0, 1 - z * z)) * ss(0, .05, xa - x0) * ss(0, .14, x1 - xa);
              men[a * (NV + 1) + b] = Math.max(1 - ss(0, .024, r - rg), 1 - ss(0, .02, xa - x0)); } }
            wg.setAttribute('aEnv', new T.BufferAttribute(env, 1)); wg.setAttribute('aMen', new T.BufferAttribute(men, 1)); add(wg, 13, 0, 0, 0, { side: T.DoubleSide, tr: true, defines: { WAVE: 1 } }); }
          /* the body below follows the glass's own curve underneath, closed by a flat end against the inner face of the base; into the shoulder the outline closes to nothing */
          add(grid(120, 22, (u, v) => { const a = ax(u), z = zs(v) * hw(a); return [a, bot(a, z), z]; }), 13, 0, 0, 0, { side: T.DoubleSide, tr: true }).renderOrder = 1.5;
          add(grid(4, 22, (u, v) => { const z = zs(v) * hw(x0), yb = bot(x0, z); return [x0, yb + (YS - yb) * u, z]; }), 13, 0, 0, 0, { side: T.DoubleSide, tr: true }).renderOrder = 1.5; }
        /* v20 ship: an 18th-century frigate built like a museum model. Ship units: stern x -.25 to bow .25, waterline y -.012.
           Every part is baked into one mesh per material (about fifteen draw calls); the rigging is one batch of lines. */
        sg0 = new T.Group(); sg0.position.set(BX + .5, SY0, 0); sg0.scale.setScalar(SS); bg.add(sg0); tg = sg0;
        const U = x => (x + .25) / .5, cl1 = v => Math.max(0, Math.min(1, v)), ss = (a, b, x) => { const t = cl1((x - a) / (b - a)); return t * t * (3 - 2 * t); };
        const WL = -.012, SX = -BX;
        /* deck edge height along the hull: sheer rising to bow and stern, a raised quarterdeck aft and forecastle forward (same formula as the hull shader) */
        const DK = x => { const u = U(x); return .03 + .024 * Math.pow(Math.abs(2 * u - 1), 2.2) + .011 * (1 - ss(.27, .30, u)) + .009 * ss(.84, .87, u); }, RAIL = x => DK(x) + .013;
        const BB = u => .058 * (1 - Math.pow(Math.max(0, (u - .58) / .42), 1.7)) * (.6 + .4 * (1 - Math.pow(Math.max(0, (.34 - u) / .34), 2)));
        const KD = u => .029 * (1 - .85 * Math.pow(Math.max(0, (u - .78) / .22), 2)) * (1 - .25 * Math.pow(Math.max(0, (.08 - u) / .08), 1));
        const FB = (u, y) => { const yb = WL - KD(u), w0 = WL + .008; if (y <= w0) { const t = cl1((y - yb) / (w0 - yb)); return Math.pow(Math.sin(t * Math.PI / 2), .5); } const a = cl1((y - w0) / (RAIL(-.25 + .5 * u) - w0)); return (1 - .1 * Math.pow(a, 1.6)) * (1 + .22 * ss(.72, 1, u) * a); };
        const HW = (x, y) => { const u = U(x); return BB(u) * FB(u, y); };
        const parts = {}, OB = new T.Object3D(), M4 = (px, py, pz, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => { OB.position.set(px, py, pz); OB.rotation.set(rx, ry, rz); OB.scale.set(sx, sy, sz); OB.updateMatrix(); return OB.matrix.clone(); };
        const RKX = (x, y) => { const h = Math.pow(cl1((y - WL + .03) / .1), 1.3); return .03 * ss(.16, .25, x) * h - .018 * ss(-.16, -.25, x) * h; };
        const bake = (kind, geo, m) => { let ge = geo.index ? geo.toNonIndexed() : geo.clone(); ge.deleteAttribute('uv'); if (!ge.attributes.normal) ge.computeVertexNormals(); if (m) ge.applyMatrix4(m); const pa = ge.attributes.position; for (let i = 0; i < pa.count; i++) pa.setX(i, pa.getX(i) + RKX(pa.getX(i), pa.getY(i))); (parts[kind] = parts[kind] || []).push(ge); };
        const Y1 = new T.Vector3(0, 1, 0), cyl = (kind, a, b, r0, r1, seg = 6) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length(); if (L < 1e-6) return; const ge = new T.CylinderGeometry(r1, r0, L, seg, 1); ge.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y1, d.normalize())); ge.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); bake(kind, ge); };
        const box = (kind, x, y, z, w, h, d, ry = 0, rz = 0) => bake(kind, new T.BoxGeometry(w, h, d), M4(x, y, z, 0, ry, rz));
        const LN = [], ln = (a, b) => LN.push(a[0], a[1], a[2], b[0], b[1], b[2]);
        { const NU = 72, NV = 26;
          [1, -1].forEach(sd => bake(22, grid(NU, NV, (u, v) => { const x = -.25 + .5 * u, yb = WL - KD(u), y = yb + (RAIL(x) - yb) * ((v + 1) / 2); return [x, y, sd * HW(x, y)]; })));
          [1, -1].forEach(sd => bake(12, grid(NU - 4, 3, (u0, v) => { const u = u0 * .965, x = -.25 + .5 * u, y = DK(x) - .001 + (RAIL(x) - DK(x)) * ((v + 1) / 2); return [x, y, sd * (HW(x, y) - .0022)]; })));
          bake(22, grid(2, NV, (a, v) => { const x = -.25, yb = WL - KD(0), y = yb + (RAIL(x) + .006 - yb) * ((v + 1) / 2); return [x, y, (2 * a - 1) * HW(x, Math.min(y, RAIL(x)))]; }));
          bake(17, grid(NU, 10, (u0, v) => { const u = u0 * .975, x = -.25 + .5 * u, y = DK(x); return [x, y + .0018 * (1 - v * v), v * (HW(x, y) - .0024)]; }));
          [1, -1].forEach(sd => { const pts = []; for (let i = 0; i <= 60; i++) { const x = -.25 + .5 * i / 60 * .985; pts.push([x, RAIL(x), sd * (HW(x, RAIL(x)) - .001)]); } pts.slice(1).forEach((q, i) => cyl(14, pts[i], q, .0016, .0016, 4)); });
          { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = -.25 + .5 * u; pts.push([x + .006 * ss(.85, 1, u), WL - KD(u) - .0015, 0]); } for (let i = 0; i <= 12; i++) { const a = i / 12; pts.push([.256 + .012 * Math.sin(a * 1.4), WL - KD(1) + (DK(.25) + .004 - WL + KD(1)) * a, 0]); } pts.slice(1).forEach((q, i) => cyl(10, pts[i], q, .0022, .0022, 5)); }
          [[.125, 5], [0, 6], [-.135, 4]].forEach(([mx, n]) => [1, -1].forEach(sd => { const xc = mx - .006 - .004 * (n - 1), y = RAIL(xc) - .006, cw = .008 * (n - 1) + .008; box(10, xc, y, sd * (HW(xc, y) + .003), cw, .0015, .006);
            for (let i = 0; i < n; i++) { const x = mx - .006 - .008 * i, z = sd * (HW(x, y) + .0055); bake(19, new T.CylinderGeometry(.0013, .0013, .0011, 8), M4(x, y + .0016, z, Math.PI / 2, 0, 0)); ln([x, y + .0004, z], [x + .002, y - .016, sd * (HW(x, y - .016) + .0004)]); } }));
          [1, -1].forEach(sd => [0, 1].forEach(r => { const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10, y0 = DK(.2) - .004 - r * .006, x = .2 + .062 * a, y = y0 + (DK(.25) - .004 - y0) * a * a - .004 * Math.sin(a * Math.PI), z = sd * HW(.2, DK(.2)) * (1 - a) * (1 - .1 * r); pts.push([x, y, z]); } pts.slice(1).forEach((q, i) => cyl(10, pts[i], q, .0008, .0008, 4)); }));
          [1, -1].forEach(sd => { for (let x = -.1; x < .17; x += .03) { const x1 = Math.min(x + .028, .168), xm = (x + x1) / 2, y = RAIL(xm) + .0016; bake(9, new T.CylinderGeometry(.0017, .0017, x1 - x, 6), M4(xm, y, sd * (HW(xm, RAIL(xm)) - .0012), 0, 0, Math.PI / 2)); } });
          for (let k = 0; k < 10; k++) { const x = -.18 + k * .04; const y = DK(x) - .012; [1, -1].forEach(sd => { const z = sd * HW(x, y); cyl(23, [x, y, z], [x, y + .0004, z + sd * .006], .0012, .001, 6); }); }
          [[-.1075, DK(-.11)], [.175, DK(.18)]].forEach(([x, y]) => { const w = HW(x, y) * 2 - .006; box(19, x, y + .006, 0, .0018, .0012, w); for (let i = -4; i <= 4; i++) cyl(19, [x, y - .004, i * w / 9], [x, y + .006, i * w / 9], .0006, .0006, 4); });
          cyl(24, [-.252, RAIL(-.25) + .006, 0], [-.252, RAIL(-.25) + .014, 0], .0022, .0016, 8); bake(24, new T.SphereGeometry(.0014, 8, 6), M4(-.252, RAIL(-.25) + .0155, 0));
          [1, -1].forEach(sd => bake(24, new T.SphereGeometry(1, 10, 8), M4(-.238, DK(-.24) + .002, sd * (HW(-.238, DK(-.24)) + .001), 0, 0, 0, .009, .007, .002)));
          bake(24, new T.SphereGeometry(1, 10, 8), M4(.262, DK(.25) - .004, 0, 0, 0, -.6, .009, .004, .0035));
          [1, -1].forEach(sd => { const x = .205, y = RAIL(x), z = sd * HW(x, y); box(19, x, y, z + sd * .006, .003, .003, .014); cyl(23, [x + .002, y - .002, z + sd * .011], [x + .002, y - .028, z + sd * .009], .0008, .0008, 5); const ay = y - .028; [-1, 1].forEach(s2 => cyl(23, [x + .002, ay, z + sd * .009], [x + .002 + s2 * .006, ay + .006, z + sd * .009], .0007, .0007, 4)); box(23, x + .002, y - .004, z + sd * .011, .012, .0008, .0008); }); }
        /* masts: lower mast, topmast and topgallant, raked aft, with tops, crosstrees and caps; yards with slings; sails bent to them */
        const RK = .035, MX = (mx, h) => mx - RK * h;
        const MASTS = [
          { x: .125, seg: [[0, .165, .0056, .0046], [.15, .27, .0038, .003], [.258, .35, .0024, .0016]], top: .165, xt: .27, yd: [[.14, .076], [.245, .058], [.327, .04]], sh: 5, ts: 4 },
          { x: 0, seg: [[0, .185, .006, .005], [.17, .3, .0041, .0032], [.288, .39, .0026, .0017]], top: .185, xt: .3, yd: [[.16, .086], [.272, .066], [.367, .045]], sh: 6, ts: 4 },
          { x: -.135, seg: [[0, .14, .0048, .004], [.128, .225, .0032, .0025], [.215, .27, .002, .0014]], top: .14, xt: .225, yd: [[.12, .056], [.205, .045], [.258, .03]], sh: 4, ts: 3 },
        ];
        const sail = (x0, yT, yB, hT, hB, bil, foot) => grid(14, 10, (a, v) => { const b = (v + 1) / 2, y = yT + (yB - yT) * b, hw = hT + (hB - hT) * b, z = (2 * a - 1) * hw * .97, r = 1 - Math.pow(2 * a - 1, 2);
          return [x0 - RK * (y - yT) + bil * r * Math.pow(Math.sin(Math.PI * Math.min(1, b * 1.1)), .8) + .002, y + foot * r * b * b, z]; });
        MASTS.forEach((M, mi) => { const fy = DK(M.x), P = h => [MX(M.x, h), fy + h, 0];
          M.seg.forEach(([h0, h1, r0, r1]) => cyl(14, P(h0), P(h1), r0, r1, 8));
          cyl(14, P(M.seg[2][1]), P(M.seg[2][1] + .012), .0013, .0009, 5); bake(24, new T.SphereGeometry(.0018, 8, 6), M4(...P(M.seg[2][1] + .013)));
          box(19, MX(M.x, M.top) + .002, fy + M.top, 0, .016, .0022, .032); box(19, MX(M.x, M.top) + .006, fy + M.top + .007, 0, .003, .007, .0015);
          box(14, MX(M.x, M.xt), fy + M.xt, 0, .0016, .0014, .022); box(14, MX(M.x, M.xt) - .002, fy + M.xt, 0, .01, .0014, .0016);
          box(19, M.x, fy + .007, 0, .016, .0015, .016); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => cyl(19, [M.x + a * .007, fy, b * .007], [M.x + a * .007, fy + .007, b * .007], .0007, .0007, 4));
          for (let i = 0; i < 8; i++) { const x = M.x - .0055 + .0037 * (i % 4), z = (i < 4 ? 1 : -1) * .0072; cyl(24, [x, fy + .0066, z], [x, fy + .0098, z], .00035, .00045, 4); }
          const ys = M.yd.map(([h, hs]) => { const p = P(h); cyl(14, [p[0] + .004, p[1], -hs], [p[0] + .004, p[1] - .0015, 0], .0009, .0018, 6); cyl(14, [p[0] + .004, p[1] - .0015, 0], [p[0] + .004, p[1], hs], .0018, .0009, 6); return [h, hs]; });
          /* square sails: the course clewed up a little so the deck stays open, topsail and topgallant sheeted to the yard below */
          ys.forEach(([h, hs], k) => { if (mi === 2 && k === 0) return; const below = k === 0 ? [h - (mi === 2 ? .06 : .085), hs * 1.02] : ys[k - 1]; const x0 = P(h)[0] + .004;
            bake(9, sail(x0, fy + h, fy + below[0] + (k === 0 ? 0 : .002), hs, k === 0 ? hs * 1.04 : below[1] * .96, (hs + below[1]) * .22, k === 0 ? .012 : .004));
            [1, -1].forEach(sd => { ln([x0, fy + h, sd * hs], [M.x - .07, RAIL(M.x - .07), sd * (HW(M.x - .07, RAIL(M.x - .07)))]); if (k === 0) { const cy = fy + below[0], xs = M.x - .035; ln([x0 - RK * (h - below[0]), cy, sd * hs * 1.02], [xs, RAIL(xs), sd * HW(xs, RAIL(xs))]); } }); });
          [1, -1].forEach(sd => { const head = P(M.top - .004), sh = Array.from({ length: M.sh }, (_, i) => i).map(i => { const x = M.x - .006 - .008 * i, y = RAIL(x) - .005; return [head, [x, y, sd * (HW(x, y) + .004)]]; });
            sh.forEach(([a, b]) => ln([a[0], a[1], sd * .004], b));
            for (let f = .1; f < .93; f += .045) for (let i = 0; i < M.sh - 1; i++) { const L0 = sh[i], L1 = sh[i + 1], q0 = L0[1].map((c, j) => c + ([L0[0][0], L0[0][1], sd * .004][j] - c) * f), q1 = L1[1].map((c, j) => c + ([L1[0][0], L1[0][1], sd * .004][j] - c) * f); ln(q0, q1); }
            const th = P(M.xt - .004), tb = [MX(M.x, M.top) - .002, fy + M.top, sd * .015]; Array.from({ length: M.ts }, (_, i) => i).forEach(i => { const e = [tb[0] - .004 * i, tb[1], tb[2]]; ln([th[0], th[1], sd * .003], e); ln(e, [MX(M.x, M.top - .02), fy + M.top - .02, sd * .004]); });
            for (let f = .12; f < .9; f += .07) ln([th[0] + (tb[0] - th[0]) * f, th[1] + (tb[1] - th[1]) * f, sd * (.003 + .012 * f)], [th[0] + (tb[0] - .01 - th[0]) * f, th[1] + (tb[1] - th[1]) * f, sd * (.003 + .012 * f)]);
            [[M.xt, .05], [M.xt, .062], [M.seg[2][1], .074], [M.seg[2][1], .086]].forEach(([h, dx]) => { const x = M.x - dx, y = RAIL(x); ln([...P(h - .003)].map((c, j) => j === 2 ? sd * .002 : c), [x, y, sd * HW(x, y)]); }); }); });
        const BS0 = [.236, DK(.236) + .004, 0], BSD = [Math.cos(.33), Math.sin(.33), 0], BSP = l => [BS0[0] + BSD[0] * l, BS0[1] + BSD[1] * l, 0];
        cyl(14, BS0, BSP(.135), .0042, .003, 8); cyl(14, BSP(.12), BSP(.2), .0022, .0014, 6); box(19, ...BSP(.13), .006, .006, .006, 0, .33);
        ln(BSP(.13), [.25, WL + .004, 0]); { const sp = BSP(.085); cyl(14, [sp[0], sp[1] - .004, -.034], [sp[0], sp[1] - .004, .034], .001, .001, 5); const ds = [BSP(.13)[0] - .003, BSP(.13)[1] - .02, 0]; cyl(14, BSP(.13), ds, .0008, .0008, 4); ln(BSP(.2), ds); ln(ds, [.25, WL + .006, 0]); }
        const MP = (mi, h) => { const M = MASTS[mi]; return [MX(M.x, h), DK(M.x) + h, 0]; };
        ln(MP(0, .16), BSP(.13)); ln(MP(0, .265), BSP(.19)); ln(MP(0, .345), BSP(.2)); ln(MP(1, .18), MP(0, .02)); ln(MP(1, .295), MP(0, .17)); ln(MP(1, .385), MP(0, .27)); ln(MP(2, .135), MP(1, .05)); ln(MP(2, .22), MP(1, .19));
        [[MP(0, .16), BSP(.13), .5], [MP(0, .265), BSP(.19), .42], [MP(0, .345), BSP(.2), .34]].forEach(([a, b, f], i) => { const hd = a.map((c, j) => b[j] + (c - b[j]) * f), ck = [b[0] - (b[0] - a[0]) * (.38 - i * .06), b[1] + .004 + i * .006, 0];
          bake(9, grid(8, 6, (s, v) => { const t = (v + 1) / 2, p = [b[0] + (hd[0] - b[0]) * t, b[1] + (hd[1] - b[1]) * t], q = [ck[0], ck[1]], w = s * (1 - t * .0); const x = p[0] + (q[0] - p[0]) * w * (1 - t), y = p[1] + (q[1] - p[1]) * w * (1 - t); return [x, y, .006 * Math.sin(Math.PI * w) * (1 - t) * Math.sin(Math.PI * Math.min(1, t * 1.3 + .1))]; })); });
        { const m = MASTS[2], fy = DK(m.x), g0 = [MX(m.x, .118), fy + .118, 0], g1 = [-.238, fy + .148, 0], b0 = [MX(m.x, .02), fy + .02, 0], b1 = [-.272, fy + .03, 0];
          cyl(14, g0, g1, .0016, .0011, 6); cyl(14, b0, b1, .0018, .0013, 6);
          bake(9, grid(10, 8, (a, v) => { const t = (v + 1) / 2, top = [g0[0] + (g1[0] - g0[0]) * a, g0[1] + (g1[1] - g0[1]) * a], bot = [b0[0] + (b1[0] - b0[0]) * a, b0[1] + (b1[1] - b0[1]) * a]; return [top[0] + (bot[0] - top[0]) * t, top[1] + (bot[1] - top[1]) * t - .002, .007 * Math.sin(Math.PI * a) * Math.sin(Math.PI * t)]; }));
          bake(12, grid(8, 4, (a, v) => [g1[0] - .002 - a * .024, g1[1] - .001 - (v + 1) / 2 * .016 - a * .002, .003 * Math.sin(a * 5)]));
          ln(g1, [-.25, RAIL(-.25), 0]); ln(b1, [-.25, RAIL(-.25) + .002, .02]); ln(b1, [-.25, RAIL(-.25) + .002, -.02]); }
        MASTS.forEach((M, mi) => { const t = MP(mi, M.seg[2][1] + .01); bake(12, grid(10, 1, (a, v) => [t[0] - .002 - a * (.05 - mi * .01), t[1] - .001 + v * .0018 * (1 - a) - a * .008, .004 * Math.sin(a * 7 + mi)])); });
        /* deck. quarterdeck: double wheel (10 spokes each) and binnacle, skylight grating, 4 carronades a side on slides */
        const grate = (gx, gw, gd) => { const gy = DK(gx); box(19, gx, gy + .0015, 0, gw, .003, gd); for (let i = -4; i <= 4; i++) { box(10, gx + i * gw / 10, gy + .0032, 0, .0006, .0006, gd - .003); box(10, gx, gy + .0032, i * gd / 10, gw - .002, .0006, .0006); } };
        { const wx = -.19, wy = DK(wx); box(19, wx, wy + .0045, 0, .0022, .009, .0024);
          [-.0022, .0022].forEach(dx => { bake(19, new T.TorusGeometry(.0058, .0006, 5, 22), M4(wx + dx, wy + .0098, 0, 0, Math.PI / 2, 0)); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; cyl(19, [wx + dx, wy + .0098, 0], [wx + dx, wy + .0098 + Math.sin(a) * .0074, Math.cos(a) * .0074], .00035, .00035, 3); } });
          cyl(14, [wx - .003, wy + .0098, 0], [wx + .003, wy + .0098, 0], .0005, .0005, 4);
          box(19, -.174, DK(-.174) + .0045, 0, .005, .009, .005); bake(24, new T.SphereGeometry(.0026, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), M4(-.174, DK(-.174) + .009, 0)); }
        grate(-.215, .012, .016);
        [-.235, -.205, -.165, -.125].forEach(x => [1, -1].forEach(sd => { const y = DK(x), z = sd * (HW(x, y) - .008); box(19, x, y + .0012, z, .004, .0024, .009); cyl(23, [x, y + .0035, z - sd * .002], [x, y + .0037, z + sd * .005], .0016, .0014, 8); }));
        /* waist: capstan with 10 bars, main hatch grating, 6 long guns a side on four-wheel carriages (the captain's table stands between the main and fore masts) */
        { const cx = -.075, cy = DK(cx); bake(19, new T.LatheGeometry([[0, 0], [.0055, 0], [.004, .002], [.0035, .007], [.0048, .0085], [.005, .01], [0, .01]].map(q => new T.Vector2(Math.max(q[0], .0002), q[1])), 12), M4(cx, cy, 0));
          for (let i = 0; i < 5; i++) { const a = i * Math.PI / 5; cyl(14, [cx - Math.cos(a) * .014, cy + .009, Math.sin(a) * .014], [cx + Math.cos(a) * .014, cy + .009, -Math.sin(a) * .014], .0005, .0005, 4); } }
        grate(-.04, .02, .022);
        [-.088, -.043, .005, .05, .095, .14].forEach(x => [1, -1].forEach(sd => { const y = DK(x), z = sd * (HW(x, y) - .009); box(19, x, y + .0022, z, .0055, .0026, .0065);
          [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b2]) => bake(19, new T.CylinderGeometry(.0011, .0011, .0008, 8), M4(x + a * .0029, y + .0011, z + b2 * .0026, Math.PI / 2, 0, 0)));
          cyl(23, [x, y + .0042, z - sd * .0035], [x, y + .0047, z + sd * .0085], .0014, .001, 8); bake(23, new T.SphereGeometry(.0011, 6, 5), M4(x, y + .0042, z - sd * .0038)); }));
        /* forecastle: belfry with a gilt bell, 2 guns, fore hatch grating, 3 casks; coiled lines at the masts */
        { const bx = .179, by = DK(.18); [1, -1].forEach(sd => cyl(19, [bx, by, sd * .004], [bx, by + .012, sd * .004], .0006, .0006, 4)); box(19, bx, by + .0125, 0, .0035, .0012, .011); bake(24, new T.CylinderGeometry(.0012, .0022, .0028, 10, 1, true), M4(bx, by + .009, 0)); }
        grate(.2, .012, .014);
        [1, -1].forEach(sd => { const x = .222, y = DK(x), z = sd * (HW(x, y) - .007); box(19, x, y + .0022, z, .005, .0026, .006); cyl(23, [x, y + .0042, z - sd * .003], [x, y + .0047, z + sd * .007], .0013, .001, 8); });
        [[.19, .02], [.196, .014], [.19, -.019]].forEach(([x, z]) => bake(10, new T.LatheGeometry([[0, 0], [.0026, 0], [.0032, .002], [.0034, .0035], [.0032, .005], [.0026, .007], [0, .007]].map(q => new T.Vector2(Math.max(q[0], .0002), q[1])), 10), M4(x, DK(x), z)));
        [[0, .012], [.125, -.012], [-.135, .011]].forEach(([x, z]) => bake(14.5, new T.TorusGeometry(.0028, .0009, 5, 14), M4(x + .009, DK(x) + .0009, z, Math.PI / 2, 0, 0)));
        { const x = -.285, y = RAIL(-.25) - .006; bake(10, new T.SphereGeometry(1, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M4(x, y, 0, 0, 0, 0, .022, .007, .0075)); box(14, x, y + .0002, 0, .03, .0008, .0012); [-.006, 0, .006].forEach(dx => box(19, x + dx, y - .0005, 0, .0012, .0006, .012));
          [-1, 1].forEach(s2 => { const ax = x + s2 * .014; cyl(23, [-.25, RAIL(-.25) - .002, s2 * .012], [ax, RAIL(-.25) + .008, s2 * .004], .0007, .0007, 4); ln([ax, RAIL(-.25) + .008, s2 * .004], [ax, y + .001, 0]); }); }
        for (const [k, list] of Object.entries(parts)) { const n = list.reduce((a, g2) => a + g2.attributes.position.count, 0), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0; list.forEach(g2 => { pos.set(g2.attributes.position.array, o * 3); nor.set(g2.attributes.normal.array, o * 3); o += g2.attributes.position.count; });
          const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(pos, 3)); ge.setAttribute('normal', new T.BufferAttribute(nor, 3)); ge.computeBoundingSphere();
          const m = new T.Mesh(ge, am(+k, { side: T.DoubleSide })); m.userData.noCast = true; sg0.add(m); }
        { for (let i = 0; i < LN.length; i += 3) LN[i] += RKX(LN[i], LN[i + 1]); const lg2 = new T.BufferGeometry(); lg2.setAttribute('position', new T.Float32BufferAttribute(LN, 3)); const ls = new T.LineSegments(lg2, new T.LineBasicMaterial({ color: 0x2c1c12, transparent: true, opacity: .75 })); ls.userData.noCast = true; sg0.add(ls); }
        /* the captain's table between the main and fore masts, at the ship's own scale (hull about 60 boards long): a sea table built to stay put. A thick
           plank top with a raised fiddle rail and brass corner caps, a deep apron, four stout square tapered legs on brass shoes, an H stretcher, and lines from
           the legs to ring bolts in the deck. A standard board lies on it, the pawn on e2. Built in board units where one square is .008 (the shaders' units),
           then scaled to SQ. The top surface stays at TH2 + TT = .104 so the board sits exactly where the dive lands. Everything the camera can see at the
           hand-over and through the fade after it (about |x| < .16 on a wide screen, |z| < .13 on a tall phone) is plain plank top; the rail, caps and
           the compass stand outside that. */
        { const tx = .0625, ty = DK(tx) + .0017, f = SQ / .008, TT = .018, TH2 = .104 - TT, TW = .38, TD = .31, BW = .0712;
          const tbl = new T.Group(); tbl.position.set(tx, ty, 0); tbl.scale.setScalar(f); sg0.add(tbl); tg = tbl;
          add(new T.BoxGeometry(TW, TT, TD), 20, SX, TH2 + TT / 2, 0);
          /* the rest of the table is merged into one mesh per material (oak 19, brass 24, iron 23), built straight in table units */
          const tp = {}, tb = (kind, geo, m) => { const ge = geo.index ? geo.toNonIndexed() : geo.clone(); ge.deleteAttribute('uv'); ge.applyMatrix4(m); (tp[kind] = tp[kind] || []).push(ge); };
          const tbox = (kind, x, y, z, w, h, d) => tb(kind, new T.BoxGeometry(w, h, d), M4(x, y, z));
          const LX = TW / 2 - .035, LZ = TD / 2 - .035, YT = TH2 + TT, RW = .011, RH = .009;
          /* fiddle rail: four rails standing on the top's edge, a little rounded on top by a second, narrower strip; brass caps over the corners */
          [[TW, 0, TD / 2 - RW / 2, 0], [TW, 0, -TD / 2 + RW / 2, 0], [TD - 2 * RW, TW / 2 - RW / 2, 0, 1], [TD - 2 * RW, -TW / 2 + RW / 2, 0, 1]].forEach(([L, x, z, r]) => {
            tbox(19, x, YT + RH / 2, z, r ? RW : L, RH, r ? L : RW); tbox(19, x, YT + RH + .0012, z, r ? RW * .6 : L - RW * .4, .0024, r ? L - RW * .4 : RW * .6); });
          [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const x = a * (TW / 2 - RW / 2), z = b * (TD / 2 - RW / 2);
            tbox(24, x, YT + RH / 2 + .0006, z, RW + .003, RH + .0012, RW + .003); tb(24, new T.SphereGeometry(.0042, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M4(x, YT + RH + .0012, z));
            /* brass strap round the top's corner edge */ tbox(24, a * (TW / 2 + .0008), TH2 + TT / 2, b * (TD / 2 - .012), .0016, TT + .001, .022); tbox(24, a * (TW / 2 - .012), TH2 + TT / 2, b * (TD / 2 + .0008), .022, TT + .001, .0016); });
          /* deep apron, set back from the top's edge */
          [[2 * LX, .03, .011, 0, LZ], [2 * LX, .03, .011, 0, -LZ], [.011, .03, 2 * LZ, LX, 0], [.011, .03, 2 * LZ, -LX, 0]].forEach(([a, b, c, x, z]) => tbox(19, x, TH2 - .015, z, a, b, c));
          /* legs: square, tapering from .024 under the apron to .017 at the shoe, on brass shoes; an H stretcher low between them */
          const legG = new T.CylinderGeometry(.012 * Math.SQRT2, .0085 * Math.SQRT2, TH2 - .006, 4, 1); legG.rotateY(Math.PI / 4); legG.translate(0, (TH2 - .006) / 2 + .006, 0);
          const shoe = new T.CylinderGeometry(.0098 * Math.SQRT2, .0104 * Math.SQRT2, .0065, 4, 1); shoe.rotateY(Math.PI / 4); shoe.translate(0, .00325, 0);
          [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { tb(19, legG, M4(a * LX, 0, b * LZ)); tb(24, shoe, M4(a * LX, 0, b * LZ));
            /* ring bolt in the deck beside each leg, the lashing runs to it */ tb(23, new T.TorusGeometry(.0055, .0013, 5, 14), M4(a * LX, .0012, b * (LZ + .05), Math.PI / 2, 0, 0)); tb(23, new T.CylinderGeometry(.003, .0035, .0022, 8), M4(a * LX, .0011, b * (LZ + .05) - b * .0055)); });
          [1, -1].forEach(b => tbox(19, 0, .024, b * LZ, 2 * LX, .012, .01)); tbox(19, 0, .024, 0, .01, .012, 2 * LZ);
          /* a brass boat compass in one corner, well outside what the hand-over sees */
          { const cx = .14, cz = .112; tb(24, new T.CylinderGeometry(.0135, .0145, .006, 28), M4(cx, YT + .003, cz)); tb(18, new T.CylinderGeometry(.0112, .0112, .0008, 28), M4(cx, YT + .0062, cz));
            const nd = new T.CylinderGeometry(.0016, .0016, .0006, 4, 1); nd.scale(1, 1, 5.5);
            tb(23, nd, M4(cx, YT + .0068, cz, 0, .5, 0)); tb(12, new T.SphereGeometry(.0011, 8, 4), M4(cx - Math.sin(.5) * .0078, YT + .0069, cz - Math.cos(.5) * .0078, 0, 0, 0, 1, .3, 1)); }
          for (const [k, list] of Object.entries(tp)) { const n = list.reduce((a, g2) => a + g2.attributes.position.count, 0), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
            list.forEach(g2 => { pos.set(g2.attributes.position.array, o * 3); nor.set(g2.attributes.normal.array, o * 3); o += g2.attributes.position.count; });
            const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(pos, 3)); ge.setAttribute('normal', new T.BufferAttribute(nor, 3)); ge.computeBoundingSphere();
            const m = new T.Mesh(ge, am(+k, { side: T.DoubleSide })); m.userData.noCast = true; tbl.add(m); }
          /* lashings: two lines from each leg, under the apron, down to its ring bolt */
          { const L2 = []; [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => [-.004, .004].forEach(d => L2.push(a * LX + d, .05, b * (LZ + .006), a * LX + d * .4, .003, b * (LZ + .045))));
            const lg3 = new T.BufferGeometry(); lg3.setAttribute('position', new T.Float32BufferAttribute(L2, 3)); const ls3 = new T.LineSegments(lg3, new T.LineBasicMaterial({ color: 0x3a2716, transparent: true, opacity: .8 })); ls3.userData.noCast = true; tbl.add(ls3); }
          /* the big board itself, built from the same parts and materials as the sandboard scene, one square = .008 table units */
          { const rb = new T.Group(); rb.position.set(0, TH2 + TT + .26 * .008, 0); rb.scale.setScalar(.008); tbl.add(rb); RB.g = rb;
            const mk = (k, o) => { const m = K.mat(k, o); m.vertexShader = VSB; m.fragmentShader = FSB; m.uniforms.uB2W = RB.B2W; m.uniforms.uCamB = RB.cam; m.uniforms.uFm = shared.uFm; RB.mats.push(m); return m; };
            const wm = new T.ShaderMaterial({ vertexShader: WVSB, fragmentShader: WFSB, transparent: true, depthWrite: false, uniforms: { uT: shared.uT, uSky: { value: new T.Color('#8CC0E4') }, uSkyB: { value: new T.Color('#4F8FC8') }, uCloud: { value: new T.Color('#F6F3EC') }, uPw: { value: new T.Vector3() }, uB2W: RB.B2W, uCamB: RB.cam, uFm: shared.uFm } });
            const sand = mk('drysand', { ns: 1.4 }), rid = mk('ridge', { ns: 2 }), bedM = mk('print'), D = new T.Object3D(), put = (im, i) => { D.updateMatrix(); im.setMatrixAt(i, D.matrix); };
            const wI = new T.InstancedMesh(new T.PlaneGeometry(1, 1), wm, 32), bI = new T.InstancedMesh(new T.BoxGeometry(1, .04, 1), bedM, 32), tI = new T.InstancedMesh(new T.BoxGeometry(.93, .16, .93), sand, 32); let nw = 0, nt = 0;
            for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = i - 3.5, z = 3.5 - j; D.scale.set(1, 1, 1);
              if ((i + j) % 2 === 0) { D.rotation.set(-Math.PI / 2, 0, 0); D.position.set(x, -.03, z); put(wI, nw); D.rotation.set(0, 0, 0); D.position.set(x, -.26, z); put(bI, nw); nw++; }
              else { D.rotation.set(0, 0, 0); D.position.set(x, -.04, z); put(tI, nt++); } }
            wI.renderOrder = 6; [wI, bI, tI].forEach(m => { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); m.userData.noCast = true; rb.add(m); });
            const rI = new T.InstancedMesh(new T.CylinderGeometry(.05, .06, 1, 8), rid, 18);
            for (let k = 0; k <= 8; k++) { D.scale.set(1, 8.05, 1); D.rotation.set(Math.PI / 2, 0, 0); D.position.set(k - 4, .035, 0); put(rI, k * 2); D.rotation.set(0, 0, Math.PI / 2); D.position.set(0, .035, k - 4); put(rI, k * 2 + 1); }
            rI.instanceMatrix.needsUpdate = true; rI.computeBoundingSphere(); rI.userData.noCast = true; rb.add(rI);
            const bdm = mk('border', { ns: 1.6 }); [[8.9, .45, 0, 4.225], [8.9, .45, 0, -4.225], [.45, 8, -4.225, 0], [.45, 8, 4.225, 0]].forEach(([bw, bd, bx, bz]) => { const bm2 = new T.Mesh(new T.BoxGeometry(bw, .14, bd), bdm); bm2.position.set(bx, -.035, bz); bm2.userData.noCast = true; rb.add(bm2); });
            { const bl = new T.Mesh(new T.BoxGeometry(8.9, .2, 8.9), bdm); bl.position.y = -.17; bl.userData.noCast = true; rb.add(bl); }
            { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const x = cv.getContext('2d'), sc = 1024 / 8.9, P = (X, Z) => [(X + 4.45) * sc, (Z + 4.45) * sc];
              const fnt = 'italic 400 ' + Math.round(sc * .36) + 'px ' + ((window.Painter && window.Painter._serif) || "'Instrument Serif', serif");
              const lab = (t, X, Z) => { const [a2, b2] = P(X, Z); x.fillStyle = 'rgba(255,244,222,.45)'; x.fillText(t, a2, b2 + 1.5); x.fillStyle = 'rgba(92,66,42,.6)'; x.fillText(t, a2, b2); };
              const draw = () => { x.clearRect(0, 0, 1024, 1024); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = fnt; 'abcdefgh'.split('').forEach((c, i) => lab(c, i - 3.5, 4.225)); for (let r = 1; r <= 8; r++) lab(String(r), -4.225, 4.5 - r); }; draw();
              const ltex = new T.CanvasTexture(cv); if (document.fonts && document.fonts.load) document.fonts.load(fnt).then(() => { draw(); ltex.needsUpdate = true; }, () => {});
              const lp = new T.Mesh(new T.PlaneGeometry(8.9, 8.9), new T.MeshBasicMaterial({ map: ltex, transparent: true, depthWrite: false })); lp.rotation.x = -Math.PI / 2; lp.position.y = .05; lp.renderOrder = 7; lp.userData.noCast = true; rb.add(lp); }
            const pw = K.pawn(mk('ivory')); pw.position.set(.5, .04, 2.5); pw.scale.setScalar(.95); pw.traverse(o => { o.userData.noCast = true; }); rb.add(pw); RB.pawn = pw;
            const mm2 = mk('ivory', { alpha: .5, double: true, tint: '#4F8FC8', tintK: .35 }), mp = K.pawn(mm2); mp.position.set(.5, 2 * -.03 - .04, 2.5); mp.scale.set(.95, -.95, .95); mp.renderOrder = 5; mp.traverse(o => { o.renderOrder = 5; o.userData.noCast = true; }); rb.add(mp); RB.mirror = mp;
            { const sc2 = document.createElement('canvas'); sc2.width = sc2.height = 128; const c2 = sc2.getContext('2d'), gr = c2.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(60,40,30,.42)'); gr.addColorStop(.55, 'rgba(60,40,30,.18)'); gr.addColorStop(1, 'rgba(60,40,30,0)'); c2.fillStyle = gr; c2.fillRect(0, 0, 128, 128);
              const sh = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc2), transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.set(.5 + .55, .046, 2.5 + .7); sh.scale.set(.75, 1.25, 1); sh.rotation.z = -.6; sh.renderOrder = 8; sh.userData.noCast = true; rb.add(sh); RB.shadow = sh; } }
          const btop = ty + (TH2 + TT + .26 * .008) * f;
          g.updateMatrixWorld(true); const bc = new T.Vector3(tx, btop, 0); sg0.localToWorld(bc); deckInfo = { P: [bc.x, bc.y, bc.z], yaw: -.25 + BYAW, size: SQ * SS * S };
          tg = sg0; }
        tg = bg;
        /* warm light inside the bottle when the second line lands */
        glow = new T.Mesh(new T.PlaneGeometry(1.25, 1.25), am(16, { tr: true })); glow.material.depthWrite = false; glow.material.depthTest = false; glow.material.blending = T.AdditiveBlending; glow.renderOrder = 3; glow.userData.noCast = true; glow.position.set(BX + .5, .3, 0); bg.add(glow); }
      /* stem: from the bottom of the cavity, exactly centred, gently curved, a quarter of the height above the rim (built in the old units, scaled .514) */
      const SL = .6, SK = .514, sg = new T.CylinderGeometry(.022, .032, SL, 14, 14), spp = sg.attributes.position;
      for (let i = 0; i < spp.count; i++) { const u = (spp.getY(i) + SL / 2) / SL; spp.setX(i, spp.getX(i) - .1 * u * u); spp.setZ(i, spp.getZ(i) + .025 * u * u); } sg.computeVertexNormals();
      const stem = new T.Mesh(sg, [am(3), am(4), am(3)]); stem.scale.setScalar(SK); stem.position.set(0, .755 + SL * SK / 2, 0);
      { const tip = new T.Mesh(new T.SphereGeometry(.023, 12, 8), am(4)); tip.position.set(-.1, SL / 2, .025); tip.userData.tip = 1; stem.add(tip); }
      /* leaf: on the stem at the cavity rim, angled out to the side, centre and side veins, soft curl at the tip */
      const lp = [], li = [], NU = 24, NV = 10, LL = .5;
      for (let a = 0; a <= NU; a++) { const u = a / NU, hw = .16 * Math.pow(Math.sin(Math.PI * Math.min(1, u)), .72) * (1 - u * .28); for (let b = 0; b <= NV; b++) { const v = b / NV * 2 - 1; lp.push(u * LL, -.05 * u * u + .035 * (1 - v * v) + .05 * u * u * v * v + .025 * Math.sin(u * 7) * v, v * hw); } }
      for (let a = 0; a < NU; a++) for (let b = 0; b < NV; b++) { const i0 = a * (NV + 1) + b, i1 = i0 + NV + 1; li.push(i0, i1, i0 + 1, i1, i1 + 1, i0 + 1); }
      const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); lg.setIndex(li); lg.computeVertexNormals();
      const leaf = new T.Mesh(lg, am(2, { side: T.DoubleSide })); leaf.scale.setScalar(SK * 1.4);
      g.updateMatrixWorld(); const gi = g.quaternion.clone().invert(), toL = v => new T.Vector3(v[0], v[1], v[2]).normalize().applyQuaternion(gi);
      { const dir = toL([.84, .48, .26]), cam = toL([-.07, .3, 1]), q0 = new T.Quaternion().setFromUnitVectors(new T.Vector3(1, 0, 0), dir), n0 = new T.Vector3(0, 1, 0).applyQuaternion(q0), nt = cam.clone().addScaledVector(dir, -cam.dot(dir)).normalize();
        leaf.quaternion.copy(new T.Quaternion().setFromUnitVectors(n0, nt).multiply(q0)); }
      { const yA = .755 + SL * SK / 3, xA = -.1 * SK / 9, sd = toL([.55, .8, .22]), stl = .1, st = new T.Mesh(new T.CylinderGeometry(.006, .008, stl, 8, 1), am(3)); st.position.set(xA + sd.x * stl / 2, yA + sd.y * stl / 2, sd.z * stl / 2); st.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), sd); leaf.position.set(xA + sd.x * stl * .97, yA + sd.y * stl * .97, sd.z * stl * .97); }
      scene.add(g);
      const fm = new T.ShaderMaterial({ vertexShader: FVS8, fragmentShader: FFS8, extensions: { derivatives: true }, uniforms: { uLd: { value: LD }, uT: shared.uT, uSph: { value: Array.from({ length: 6 }, () => new T.Vector4()) }, uLb: { value: Array.from({ length: 5 }, () => new T.Vector4()) }, uOb: { value: Array.from({ length: 6 }, () => new T.Vector4()) }, uOk: { value: Array.from({ length: 6 }, () => new T.Vector4()) }, uSM: { value: null }, uLM: { value: new T.Matrix4() }, uSMk: { value: new T.Vector4(1, .01, 1, .0004) } } });
      const smRT = new T.WebGLRenderTarget(2048, 2048, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false }); fm.uniforms.uSM.value = smRT.texture;
      const smMat = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: '#include <packing>\nvoid main(){ gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }' });
      const lcam = new T.OrthographicCamera(-1, 1, 1, -1, .1, 100), casters = new Set(), smLd = new T.Vector3(); let smFit = false;
      const fitSun = () => { const bx = new T.Box3(); casters.forEach(o => bx.expandByObject(o)); const ctr = bx.getCenter(new T.Vector3()), rad = bx.getBoundingSphere(new T.Sphere()).radius;
        lcam.position.copy(ctr).addScaledVector(LD, rad + 2); lcam.up.set(0, 1, 0); lcam.lookAt(ctr); lcam.updateMatrixWorld(); const inv = lcam.matrixWorldInverse, lo = new T.Vector3(1e9, 1e9, 1e9), hi = new T.Vector3(-1e9, -1e9, -1e9), v = new T.Vector3();
        casters.forEach(o => { const b = new T.Box3().setFromObject(o); for (let i = 0; i < 8; i++) { v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(inv); lo.min(v); hi.max(v); } });
        const m = .08; lcam.left = lo.x - m; lcam.right = hi.x + m; lcam.bottom = lo.y - m; lcam.top = hi.y + m; lcam.near = -hi.z - .3; lcam.far = -lo.z + .3; lcam.updateProjectionMatrix();
        const ww = Math.max(lcam.right - lcam.left, lcam.top - lcam.bottom); fm.uniforms.uSMk.value.set(ww, .3 / ww, lcam.far - lcam.near, .0004);
        fm.uniforms.uLM.value.multiplyMatrices(lcam.projectionMatrix, lcam.matrixWorldInverse); smLd.copy(LD); smFit = true; };
      const sunPass = () => { const Rr = K.R, vis = []; scene.traverse(o => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) { vis.push([o, o.visible]); let c = casters.has(o); for (let p = o.parent; !c && p; p = p.parent) c = casters.has(p) && !o.userData.noCast; o.visible = (c && !o.userData.noCast) || !!o.userData.shadowOnly; } });
        const bg = scene.background, ov = scene.overrideMaterial, prt = Rr.getRenderTarget(), cc = Rr.getClearColor(new T.Color()), ca = Rr.getClearAlpha(), sct = Rr.getScissorTest();
        scene.background = null; scene.overrideMaterial = smMat; Rr.setScissorTest(false); Rr.setRenderTarget(smRT); Rr.setClearColor(0xffffff, 1); Rr.clear(); Rr.render(scene, lcam);
        Rr.setRenderTarget(prt); Rr.setClearColor(cc, ca); Rr.setScissorTest(sct); scene.background = bg; scene.overrideMaterial = ov; vis.forEach(([o, v]) => o.visible = v); };
      /* runs from the parapet (z -16) to well behind the camera: the phone camera stands further back to fit the whole bottle */
      const floor = new T.Mesh(new T.PlaneGeometry(90, 40), fm); floor.rotation.x = -Math.PI / 2; floor.position.z = 4; scene.add(floor);
      fm.uniforms.uSph.value[0].set(0, -50, 0, 0); casters.add(g);
      const lobeAt = () => { const c = Math.cos(g.rotation.y), sn = Math.sin(g.rotation.y); lbLow.forEach((l, j) => { const k = 1 - smooth(.0, .014, l.y - minY); fm.uniforms.uLb.value[j].set((l.x * c + l.z * sn) * S * .985, (-l.x * sn + l.z * c) * S * .985, k, 0); }); }; lobeAt();
      fm.uniforms.uOb.value[0].set(-.12 * S, .05 * S, .86 * S, .34 * S); fm.uniforms.uOk.value[0].set(0, -.25 + BYAW, .72 * S, .5);
      { const bm = new T.ShaderMaterial({ vertexShader: BVS8, fragmentShader: BFS8, uniforms: { uLd: { value: LD } } }), zc = -15.125, X0 = -26, X1 = 26, PIT = 3.4;
        const bal = new T.LatheGeometry([[0, 0], [.07, 0], [.07, .03], [.05, .05], [.045, .07], [.075, .2], [.08, .25], [.05, .34], [.035, .38], [.045, .41], [.045, .43], [.06, .45], [.06, .48], [0, .48]].map(q => new T.Vector2(Math.max(q[0], .001), q[1])), 12);
        const xs = []; for (let x = X0; x <= X1; x += .3) { const k = (x + 1.7 * .31 * 0) / PIT, f = Math.abs(((x - 1.7 * .69) / PIT) % 1); if (Math.min(f, 1 - f) * PIT < .3) continue; xs.push(x); }
        const bi = new T.InstancedMesh(bal, bm, xs.length), D = new T.Object3D(); xs.forEach((x, i) => { D.position.set(x, .24, zc); D.updateMatrix(); bi.setMatrixAt(i, D.matrix); }); bi.instanceMatrix.needsUpdate = true; bi.computeBoundingSphere(); scene.add(bi);
        const piers = []; for (let x = Math.ceil((X0 - 1.7 * .69) / PIT) * PIT + 1.7 * .69; x <= X1; x += PIT) piers.push(x);
        const pg = new T.BoxGeometry(.3, .5, .32), pi = new T.InstancedMesh(pg, bm, piers.length); piers.forEach((x, i) => { D.position.set(x, .49, zc); D.updateMatrix(); pi.setMatrixAt(i, D.matrix); }); pi.instanceMatrix.needsUpdate = true; pi.computeBoundingSphere(); scene.add(pi);
        const pc = new T.BoxGeometry(.36, .05, .38), pci = new T.InstancedMesh(pc, bm, piers.length); piers.forEach((x, i) => { D.position.set(x, .765, zc); D.updateMatrix(); pci.setMatrixAt(i, D.matrix); }); pci.instanceMatrix.needsUpdate = true; pci.computeBoundingSphere(); scene.add(pci);
        const rail = new T.Mesh(new T.BoxGeometry(X1 - X0, .06, .26), bm); rail.position.set(0, .75, zc); scene.add(rail);
        const roll = new T.Mesh(new T.CylinderGeometry(.03, .03, X1 - X0, 8), bm); roll.rotation.z = Math.PI / 2; roll.position.set(0, .78, zc + .1); scene.add(roll);
        const plinth = new T.Mesh(new T.BoxGeometry(X1 - X0, .03, .22), bm); plinth.position.set(0, .255, zc); scene.add(plinth); }
      const curb = new T.Mesh(new T.BoxGeometry(90, .24, .45), new T.ShaderMaterial({ vertexShader: CVS8, fragmentShader: CFS8, extensions: { derivatives: true }, uniforms: { uLd: { value: LD }, uT: shared.uT } })); curb.position.set(0, .12, -15.125); scene.add(curb);
      const lap = new T.Mesh(new T.PlaneGeometry(90, .2), new T.ShaderMaterial({ vertexShader: FVS8, fragmentShader: LFS8, transparent: true, depthWrite: false, uniforms: { uT: shared.uT } })); lap.position.set(0, .29, -15.42); scene.add(lap);
      let w = 1, h = 1, built = false;
      const C1 = new T.Vector3(), eu = new T.Euler();
      return {
        resize(W, H) { w = W; h = H; },
        update(t, st) {
          shared.uT.value = t; shared.uCr.value = st.lit || 0; shared.uGf.value = st.gfade == null ? 1 : st.gfade; if (deckInfo) st.deck = deckInfo; { const gv = shared.uGf.value > .01, gi = shared.uGf.value > .75; /* the inner wall of the glass is only drawn until the camera reaches the glass: up close four full-screen glass layers stall the frame */ for (const m of glassM) m.visible = m.material.defines.uKind === '8.300' ? gi : gv; if (glow) glow.visible = gv && shared.uCr.value > .01; } const c = st.cam; if (!c) return; if (c.ld) LD.set(c.ld[0], c.ld[1], c.ld[2]).normalize();
          if (!built && st.peb) { built = true; let si = 1; st.peb.forEach(p => { const k = p.kind || 'peb', m = new T.Mesh(k === 'scallop' ? shellGeo(T) : k === 'spiral' ? spiralGeo(T) : new T.SphereGeometry(1, 24, 16), am(k === 'scallop' ? 6 : k === 'spiral' ? 7 : 5, { side: k === 'peb' ? T.FrontSide : T.DoubleSide }));
            if (k === 'scallop') { m.scale.setScalar(p.r); m.rotation.set(0, p.rot || 0, .05); m.position.set(p.x, .002, p.z); m.material.side = T.DoubleSide; }
            else if (k === 'spiral') { m.scale.setScalar(p.r); m.rotation.set(0, p.rot || 0, 0); m.position.set(p.x, -.004, p.z); }
            else { m.scale.set(p.r, p.r * .58, p.r * .82); m.position.set(p.x, p.r * .5, p.z); m.rotation.y = p.rot || 0; }
            scene.add(m); casters.add(m); smFit = false; if (si < 6 && !p.noShadow) { m.updateMatrixWorld(); const bb = new T.Box3().setFromObject(m), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, ht = bb.max.y, r = p.r;
              const [a, b, ro, kd, ct] = k === 'peb' ? [r * .97, r * .8, -(p.rot || 0), 1, r * .45] : k === 'spiral' ? [Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) * .48, r * .3, -(p.rot || 0), 2, r * .22] : [(bb.max.x - bb.min.x) * .46, (bb.max.z - bb.min.z) * .46, 0, 3, r * .3];
              fm.uniforms.uOb.value[si].set(cx, cz, a, b); fm.uniforms.uOk.value[si].set(kd, ro, ht, ct); fm.uniforms.uSph.value[si++].set(p.x, k === 'peb' ? p.r * .45 : p.r * .18, p.z, p.r * (k === 'peb' ? .8 : .75)); } });
            /* the pebbles and shells arrive after the warm-up: compile their shaders now, in parallel, not on the frame the camera first tilts down to them */
            try { if (K.R.compileAsync) K.R.compileAsync(scene, cam).catch(() => {}); } catch (e) {} }
          C1.set(c.C[0], c.C[1], c.C[2]);
          if (!smFit || !smLd.equals(LD)) { g.updateMatrixWorld(); fitSun(); } g.updateMatrixWorld(); sunPass();
          lobeAt();
          shared.uPk.value = st.pk == null ? 1 : st.pk; if (st.gq) shared.uGq.value.set(st.gq[0], st.gq[1], st.gq[2], st.gq[2] / (SQ * SS * S)); if (st.fm) shared.uFm.value.set(...st.fm); if (RB.pawn) { const pk = st.pk == null ? 1 : st.pk; RB.pawn.scale.setScalar(.95 * pk); RB.mirror.scale.set(.95 * pk, -.95 * pk, .95 * pk); RB.shadow.visible = pk > .05; } if (sg0) { const kb = 1 - (st.calm || 0); sg0.position.y = SY0 + .0035 * kb * Math.sin(t * 1.1); sg0.rotation.z = .018 * kb * Math.sin(t * .8); sg0.rotation.x = .028 * kb * Math.sin(t * .63 + 1); }
          /* the warm streak of sun focused through the glass: kept close under the bottle, a third of the way along its shadow, not out at the shadow's far end */ { const wc = new T.Vector3(BX + .5, BR, 0); bg.localToWorld(wc); const ax = new T.Vector3(1, 0, 0).transformDirection(bg.matrixWorld), k = .35 * wc.y / Math.max(LD.y, .05); fm.uniforms.uLb.value[4].set(wc.x - LD.x * k, wc.z - LD.z * k, 1, Math.atan2(ax.z, ax.x)); }
          /* one camera: explicit position + pitch/yaw (the tilt down to the floor and the dive into the tile are driven from the page) */
          cam.fov = c.fov; cam.near = c.near || (c.P ? .04 : .1); cam.far = 200; cam.aspect = w / h; cam.setViewOffset(w, h, -c.shift, 0, w, h); cam.updateProjectionMatrix();
          if (c.P) cam.position.set(c.P[0], c.P[1], c.P[2]); else cam.position.copy(C1);
          cam.quaternion.setFromEuler(eu.set(c.pitch, c.yaw || 0, 0, 'YXZ')); cam.updateMatrixWorld();
          if (RB.g) { RB.g.updateMatrixWorld(true); RB.B2W.value.copy(RB.g.matrixWorld).invert(); RB.cam.value.copy(cam.position).applyMatrix4(RB.B2W.value); RB.mats.forEach(m => m.uniforms.uLd.value.copy(RB.ld));
            /* the table top darkens with the camera's distance to it (table units): 1 from .75 out, 0 inside .36. At the hand-over the camera is .22 away on a
               desktop and .29 on a 390x844 phone, so the top is the big board's floor there exactly */
            { const k = Math.max(0, Math.min(1, (RB.cam.value.length() * .008 - .36) / .39)); shared.uTk.value = k * k * (3 - 2 * k); } }
          if (glow) { const pq = new T.Quaternion(); bg.getWorldQuaternion(pq); glow.quaternion.copy(pq.invert().multiply(cam.quaternion)); }
          st.ready = true;
        },
      };
    },
    sandboard(T, scene, cam, light, K) {
      const sand = K.mat('drysand', { ns: 1.4 }), rid = K.mat('ridge', { ns: 2 }), pm = K.mat('print');
      const wm = new T.ShaderMaterial({ vertexShader: WVS, fragmentShader: WFS, transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uSky: { value: new T.Color('#8CC0E4') }, uSkyB: { value: new T.Color('#4F8FC8') }, uCloud: { value: new T.Color('#F6F3EC') }, uPw: { value: new T.Vector3() } } });
      const sb = new T.BoxGeometry(.93, .16, .93), wp = new T.PlaneGeometry(1, 1), bedM = K.mat('print');
      /* instanced: 32 water squares, 32 beds, 32 sand tiles, 18 ridges -> 4 draw calls (were 114) */
      const D = new T.Object3D(), put = (im, i) => { D.updateMatrix(); im.setMatrixAt(i, D.matrix); };
      const wI = new T.InstancedMesh(wp, wm, 32), bI = new T.InstancedMesh(new T.BoxGeometry(1, .04, 1), bedM, 32), tI = new T.InstancedMesh(sb, sand, 32); let nw = 0, nt = 0;
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = i - 3.5, z = 3.5 - j; D.scale.set(1, 1, 1);
        if ((i + j) % 2 === 0) { D.rotation.set(-Math.PI / 2, 0, 0); D.position.set(x, -.03, z); put(wI, nw); D.rotation.set(0, 0, 0); D.position.set(x, -.26, z); put(bI, nw); nw++; }
        else { D.rotation.set(0, 0, 0); D.position.set(x, -.04, z); put(tI, nt++); } }
      wI.renderOrder = 1; [wI, bI, tI].forEach(m => { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); scene.add(m); });
      const cy = new T.CylinderGeometry(.05, .06, 1, 8), rI = new T.InstancedMesh(cy, rid, 18);
      for (let k = 0; k <= 8; k++) { D.scale.set(1, 8.05, 1); D.rotation.set(Math.PI / 2, 0, 0); D.position.set(k - 4, .035, 0); put(rI, k * 2); D.rotation.set(0, 0, Math.PI / 2); D.position.set(0, .035, k - 4); put(rI, k * 2 + 1); }
      rI.castShadow = true; rI.instanceMatrix.needsUpdate = true; rI.computeBoundingSphere(); scene.add(rI);
      const bdm = K.mat('border', { ns: 1.6 }); [[8.9, .45, 0, 4.225], [8.9, .45, 0, -4.225], [.45, 8, -4.225, 0], [.45, 8, 4.225, 0]].forEach(([bw, bd, bx, bz]) => { const b = new T.Mesh(new T.BoxGeometry(bw, .14, bd), bdm); b.position.set(bx, -.035, bz); b.receiveShadow = true; scene.add(b); });
      { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const x = cv.getContext('2d'), s = 1024 / 8.9, P = (X, Z) => [(X + 4.45) * s, (Z + 4.45) * s];
        const fnt = 'italic 400 ' + Math.round(s * .36) + 'px ' + ((window.Painter && window.Painter._serif) || "'Instrument Serif', serif");
        const put = (t, X, Z) => { const [a, b] = P(X, Z); x.fillStyle = 'rgba(255,244,222,.45)'; x.fillText(t, a, b + 1.5); x.fillStyle = 'rgba(92,66,42,.6)'; x.fillText(t, a, b); };
        const drawL = () => { x.clearRect(0, 0, 1024, 1024); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = fnt; 'abcdefgh'.split('').forEach((c, i) => put(c, i - 3.5, 4.225)); for (let r = 1; r <= 8; r++) put(String(r), -4.225, 4.5 - r); }; drawL();
        const ltex = new T.CanvasTexture(cv); if (document.fonts && document.fonts.load) document.fonts.load(fnt).then(() => { drawL(); ltex.needsUpdate = true; }, () => {});
        const lab = new T.Mesh(new T.PlaneGeometry(8.9, 8.9), new T.MeshBasicMaterial({ map: ltex, transparent: true, depthWrite: false })); lab.rotation.x = -Math.PI / 2; lab.position.y = .05; lab.renderOrder = 2; scene.add(lab); }
      const S = .95, pawn = K.pawn(), n0 = K.qm.length, queen = K.queen(), qm = K.qm.slice(n0); pawn.scale.setScalar(S); queen.scale.setScalar(0); scene.add(pawn, queen);
      const proxy = K.queen(new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); proxy.traverse(o => { if (o.isMesh) o.castShadow = true; }); proxy.visible = false; scene.add(proxy);
      let R2 = null, r2d = false, curL = 0, def = null, sz = null, lst = null; const rs = new T.Vector2();
      const mm = K.mat('ivory', { alpha: .5, double: true, tint: '#4F8FC8', tintK: .35 }); const mp = K.pawn(mm), mq = K.queen(mm); [mp, mq].forEach(o => { o.renderOrder = 2; o.traverse(c => c.renderOrder = 2); scene.add(o); });
      const RK = [2, 4, 5, 6, 7, 8], prints = [2.5, .5, -1.5].flatMap(z => [-1, 1].map(sd => { const m = new T.Mesh(new T.SphereGeometry(1, 10, 6), pm); m.scale.set(.07, .007, .11); m.position.set(.5 + sd * .1, .042, z + sd * .08); m.userData.z = z; m.visible = false; scene.add(m); return m; }));
      K.ground.position.y = .045; K.ground.material.depthWrite = false; K.ground.renderOrder = 3; K.ground.material.opacity = .32; K.ground.material.color.set('#5C5866'); light.shadow.camera.layers.enableAll();
      light.position.set(-4, 6, -5); const v = new T.Vector3(), W0 = -.03;
      const mir = (src, dst, sy) => { dst.position.set(src.position.x, 2 * W0 - src.position.y, src.position.z); dst.scale.set(src.scale.x, -src.scale.y, src.scale.z); dst.rotation.y = src.rotation.y; dst.visible = src.visible && src.scale.y > .01; };
      let warmed = false;
      const api = {
        resize(w, h) { const a = w / h; cam.fov = a < 1 ? 44 : 30; cam.position.set(0, a < 1 ? 26 : 18.5, a < 1 ? 8.5 : 9.4); cam.lookAt(0, 0, a < 1 ? .3 : 0); cam.updateProjectionMatrix(); def = { p: cam.position.clone(), l: new T.Vector3(0, 0, a < 1 ? .3 : 0), fov: cam.fov }; sz = [w, h]; if (R2) R2.setSize(w, h, false); },
        update(t, st) {
          /* the moment the pawn becomes the queen needs one more shadow shader than the warm-up builds: once the page is idle, draw that moment once (every frame is drawn fresh from the state, so the next one puts it back) */
          if (!warmed && st.p != null && st.p < .8) { warmed = true;
            /* only while the page is still (an idle gap between scroll frames is not enough: the draw blocks for a few hundred ms), and with the main shaders compiled in parallel first so the draw has less left to wait on */
            const draw = () => { const keep = lst; try { api.update(t, Object.assign({}, keep, { p: .975, q: null, pc: null })); api.render(); if (R2) { queen.traverse(o => o.layers.set(1)); proxy.visible = true; cam.layers.set(1); R2.render(scene, cam); cam.layers.set(0); K.R.render(scene, cam); queen.traverse(o => o.layers.set(curL)); proxy.visible = curL === 1; } } catch (e) {} lst = keep; };
            const go = () => { if (performance.now() - (window.__lastScroll || 0) < 900) { setTimeout(go, 400); return; } const keep = lst, warmSt = Object.assign({}, keep, { p: .975, q: null, pc: null }); try { api.update(t, warmSt); } catch (e) {} lst = keep;
              Promise.resolve(K.R.compileAsync ? K.R.compileAsync(scene, cam) : 0).catch(() => {}).then(() => { if (performance.now() - (window.__lastScroll || 0) < 900) { setTimeout(go, 400); return; } (window.requestIdleCallback || setTimeout)(draw, { timeout: 3000 }); }); };
            setTimeout(go, 400); }
          lst = st; wm.uniforms.uT.value = t;
          const p = st.p || 0, f = Math.min(1, p / .86) * 5, s = Math.min(4, Math.floor(f)), fr = f >= 5 ? 1 : f - s, e = smooth(.25, .75, fr), z0 = 4.5 - RK[s], z1 = 4.5 - RK[s + 1];
          pawn.position.set(.5, .04 + Math.sin(e * Math.PI) * (s ? .45 : .62), z0 + (z1 - z0) * e);
          prints.forEach(m => m.visible = pawn.position.z < m.userData.z - .55);
          wm.uniforms.uPw.value.set(pawn.position.x, pawn.position.z, pawn.visible ? 1 : 0);
          const m = smooth(.9, .97, p);
          const pk = st.pk ?? 1; pawn.scale.set(S * (1 - m * .4) * pk, S * (1 - m) * pk, S * (1 - m * .4) * pk); pawn.visible = m < .99 && pk > .01;
          queen.position.set(.5, .04, -3.5); queen.scale.setScalar(S * m); queen.rotation.y = st.qrot ?? ((1 - m) * 2.4 + t * .1);
          const q = st.q;
          if (st.pc) { const c = st.pc; cam.position.set(c.C[0], c.C[1], c.C[2]); cam.lookAt(c.L[0], c.L[1], c.L[2]); cam.near = .02; cam.fov = c.fov; if (sz && c.ox) cam.setViewOffset(sz[0], sz[1], -c.ox * sz[0], 0, sz[0], sz[1]); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }
          else if (q && q.cam) { cam.position.set(q.cam.C[0], q.cam.C[1], q.cam.C[2]); cam.lookAt(q.cam.L[0], q.cam.L[1], q.cam.L[2]); cam.near = q.near; cam.fov = q.fov; if (sz) cam.setViewOffset(sz[0], sz[1], 0, -q.oy * sz[1], sz[0], sz[1]); cam.updateProjectionMatrix(); }
          else if (def) { cam.position.copy(def.p); cam.lookAt(def.l); if (cam.near !== .1 || cam.fov !== def.fov || (cam.view && cam.view.enabled)) { cam.near = .1; cam.fov = def.fov; cam.clearViewOffset(); cam.updateProjectionMatrix(); } }
          { const qd = queen.userData; qd.deco.forEach(o => o.visible = !(q && q.pass)); qd.jm.uniforms.uOpen.value = q ? q.open : 1; qd.jm.uniforms.uWarm.value = q ? q.warm : 0; }
          K.R.getDrawingBufferSize(rs);
          qm.forEach(mt => { const U = mt.uniforms; U.uWarm.value = q ? q.warm : 0; U.uOpen.value = q ? q.open : 1; U.uOpenP.value = q ? q.openP : 0; U.uThru.value = q ? 1 : 0; U.uSlide.value = q ? q.slide : 0; U.uRes.value.copy(rs); U.uQc.value.set(queen.position.x, 0, queen.position.z); U.uQn.value.set(Math.sin(queen.rotation.y), 0, Math.cos(queen.rotation.y)); if (q && q.hole) U.uHole.value.set(q.hole[0], q.hole[1], q.hole[2], q.hole[3]); });
          const LY = q && q.split ? 1 : 0; if (LY !== curL) { curL = LY; queen.traverse(o => o.layers.set(LY)); }
          proxy.visible = LY === 1 && queen.visible; proxy.position.copy(queen.position); proxy.rotation.copy(queen.rotation); proxy.scale.copy(queen.scale);
          if (st.qel && !R2) { R2 = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: !!window.__dbg3d }); K.R2 = R2; R2.debug.checkShaderErrors = !!window.__dbg3d; R2.outputColorSpace = T.LinearSRGBColorSpace; R2.setPixelRatio(K.R.getPixelRatio()); Object.assign(R2.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' }); st.qel.appendChild(R2.domElement); if (sz) R2.setSize(sz[0], sz[1], false);
            /* compile the queen layer's programs in the background now, not on the first frame that draws it (that froze the page for most of a second) */
            if (R2.compileAsync) { const mask = cam.layers.mask, hid = []; cam.layers.set(1); scene.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } }); try { R2.compileAsync(scene, cam).catch(() => {}); } catch (e) {} hid.forEach(o => { o.visible = false; }); cam.layers.mask = mask; } }
          mir(pawn, mp); mir(queen, mq);
          cam.updateMatrixWorld(); v.set(pawn.position.x, .5, pawn.position.z).project(cam); st.sx = (v.x + 1) / 2; st.sy = (1 - v.y) / 2;
        },
        render() { cam.layers.set(0); K.R.render(scene, cam);
          if (lst && lst.probe) { lst.probe = false; const gl = K.R.getContext(), sz2 = K.R.getDrawingBufferSize(new T.Vector2()), n = 9, px = new Uint8Array(n * n * 4); gl.readPixels(Math.floor(sz2.x * .72), Math.floor((sz2.y - n) / 2), n, n, gl.RGBA, gl.UNSIGNED_BYTE, px); const a = [0, 0, 0]; for (let i = 0; i < n * n; i++) for (let k = 0; k < 3; k++) a[k] += px[i * 4 + k] / (n * n); lst.e2px = a; }
          if (R2) { if (curL === 1) { cam.layers.set(1); R2.render(scene, cam); cam.layers.set(0); r2d = true; } else if (r2d) { R2.clear(); r2d = false; } } },
        dispose() { K.R2 = null; if (R2) { R2.dispose(); try { R2.forceContextLoss(); } catch (e) {} R2.domElement.remove(); R2 = null; } },
      };
      return api;
    },
    arcade8(T, scene, cam, light, K) {
      K.ground.visible = false; light.castShadow = false;
      const s0 = (K.gs && K.gs()) || {}, XW = s0.xw || 2.6, ZE = s0.ze ?? -3.05, TH = .5, WH = 2.5, SPR = 1.45, BAY = 2.1, PIL = .55, ZB = ZE - .25, DZ = s0.dz ?? 27;
      let zl = ZB; const sh = new T.Shape(); sh.moveTo(ZB, 0);
      for (let z0 = ZB; z0 + BAY + PIL <= DZ; z0 += BAY) { const a = z0 + PIL, b = z0 + BAY, mz = (a + b) / 2, r = (b - a) / 2; sh.lineTo(a, 0); sh.lineTo(a, SPR); for (let i = 1; i < 18; i++) { const th = Math.PI - Math.PI * i / 18; sh.lineTo(mz + Math.cos(th) * r, SPR + Math.sin(th) * r * 1.05); } sh.lineTo(b, SPR); sh.lineTo(b, 0); zl = b; }
      const ZEND = DZ; sh.lineTo(ZEND, 0); sh.lineTo(ZEND, WH); sh.lineTo(ZB, WH); sh.closePath();
      const GL = NZ8 + `const float XW=${XW.toFixed(3)},WH=2.5,SPR=1.45,BAY=2.1,PIL=.55,ZB=${ZB.toFixed(3)},ZEND=${ZEND.toFixed(3)},DZ=${DZ.toFixed(3)},TH=${TH.toFixed(3)},BT=.25,HW=.47,HH=1.92,FD=.15,FW=.22,FT=.3;
vec3 LS(){ return normalize(vec3(1.,.62,.34)); }
float openSD(float z,float Y){ float l=mod(z-ZB,BAY); float m=(PIL+BAY)*.5, r=(BAY-PIL)*.5; if(Y<SPR) return abs(l-m)-r; return length(vec2(l-m,(Y-SPR)/1.05))-r; }
float backVis(vec3 p){ float dz=DZ-p.z; if(dz<=0.) return 1.; float Y=p.y+dz*1.8235, X=p.x+dz*2.941; float pen=.04+.02*dz; return max(smoothstep(WH+.14-pen,WH+.14+pen,Y), smoothstep(XW+TH-pen,XW+TH+pen,abs(X))); }
float sideVis(vec3 p){ if(p.x>XW-.01) return 1.; float t=XW-p.x; float Y=p.y+.62*t, zw=p.z+.34*t; if(zw<ZB||zw>ZEND) return 1.; float pen=.02+.012*t; float o=1.-smoothstep(-pen,pen,openSD(zw,Y)); return max(o,smoothstep(WH+.1,WH+.2,Y)); }
float sunVis(vec3 p){ return min(sideVis(p),backVis(p)); }
uniform vec4 uDo;
const float ZL=DZ+BT+.02, FF=DZ-FD-.035, ZF=DZ+BT;
vec3 LB(){ return normalize(vec3(1.,.62,-.34)); }
float doorLit(vec3 P){ if(uDo.y<=0.) return 0.; vec3 S=vec3(0.,uDo.z,DZ+2.6), D=S-P;
 vec3 A=P+D*((FF-P.z)/D.z), B=P+D*((ZF-P.z)/D.z);
 float m=min(min(HW-abs(A.x),HH-A.y),min(HW-abs(B.x),HH-B.y)); m=min(m,A.y-.07);
 float lit=smoothstep(-.09,.09,m);
 float c=cos(uDo.x), s=sin(uDo.x); vec3 Hn=vec3(HW,0.,ZL), d=vec3(-c,0.,s), n=vec3(-s,0.,-c);
 float dn=dot(D,n); if(abs(dn)>1e-5){ float sl=dot(Hn-P,n)/dn; if(sl>0.&&sl<1.){ vec3 Q=P+D*sl; float u=dot(Q-Hn,d); float lm=min(min(u,2.*HW-u),min(Q.y-.07,HH-Q.y)); lit*=1.-smoothstep(-.02,.02,lm); } }
 return lit*uDo.y; }
float bSide(vec3 p){ vec3 L=LB(); if(p.x>=XW) return 1.; float s=(XW-p.x)/L.x; float Y=p.y+L.y*s, zw=p.z+L.z*s; float pen=.012+.03*s;
 float o=zw<ZB?1.:1.-smoothstep(-pen,pen,openSD(zw,Y)); return max(o,smoothstep(WH+.14-pen,WH+.14+pen,Y)); }
float sRect(vec2 q,vec4 r,float D){ vec2 k=vec2(1.,.62)/.34; vec2 lo=(r.xy-q)/k, hi=(r.zw-q)/k; float a=max(max(lo.x,lo.y),0.), b=min(min(hi.x,hi.y),D); float e=.002+.03*a; return smoothstep(-e,e,b-a); }
float fShadow(vec3 p){ vec2 q=p.xy; float B2=XW+TH; float s=sRect(q,vec4(HW,0.,HW+FW,HH+FT),FD+.035);
 s=max(s,sRect(q,vec4(-HW-FW,0.,-HW,HH+FT),FD+.035)); s=max(s,sRect(q,vec4(-HW-FW,HH,HW+FW,HH+FT),FD));
 s=max(s,sRect(q,vec4(-HW-FW-.06,HH+FT,HW+FW+.06,HH+FT+.07),FD+.05));
 s=max(s,sRect(q,vec4(-B2-.06,WH,B2+.06,WH+.14),.14)); s=max(s,sRect(q,vec4(-B2,WH-.13,B2,WH-.07),.08)); return s; }
float tunnelVis(vec3 p){ vec3 L=LB(); float sf=(FF-p.z)/L.z; float xf=p.x+L.x*sf, yf=p.y+L.y*sf; float e=.004+.02*sf; float v=smoothstep(-e,e,min(HW-xf,HH-yf)); if(p.z>ZL) v*=uDo.w; return v; }
`;
      const FLF = `uniform float uT; uniform vec3 uEye; uniform vec4 uF[4]; uniform sampler2D uTile; varying vec3 vW;
` + GL + `
void main(){
 vec2 P=vW.xz; float ax=abs(P.x); vec2 fw=fwidth(P)+1e-4; float tz=max(fw.x,fw.y); float fa=1.-smoothstep(.015,.1,tz); float an=1.-smoothstep(.004,.012,tz);
 vec2 g=P+.5; vec2 id=floor(g); vec2 de=.5-abs(fract(g)-.5); vec2 sg=sign(sin(3.14159265*g)); vec2 q=sg*clamp(de/fw,0.,1.); vec4 tt=texture2D(uTile,g*.5); float chk=mix(tt.r,.5+.5*q.x*q.y,an);
 float h=mix(.5,h2(id),fa);
 vec3 A=vec3(.620,.322,.227)*(.96+.08*h), B=vec3(.827,.749,.608)*(.97+.06*fract(h*7.3));
 vec3 col=mix(A,B,chk);
 float bt=vn(vec3(P*vec2(7.,3.),h*10.))*.5+vn(vec3(P*vec2(19.,27.),h*3.))*.5; col*=1.+(bt-.5)*.09*fa;
 vec3 ce=cell(P*5.); float ed=min(de.x,de.y); col=mix(col,col*.74+vec3(.06,.04,.03),(1.-smoothstep(.05,.09,ce.y))*step(.86,ce.x)*(1.-smoothstep(0.,.12,ed))*fa*.8);
 col*=1.-.2*mix(tt.g,1.-smoothstep(0.,.02+fw.x+fw.y,ed),an);
 float outA=smoothstep(XW+.45,XW+.7,ax);
 float rp=sin(P.y*3.1+P.x*1.3+vn(vec3(P*.6,3.))*4.); vec3 sand=mix(vec3(.85,.64,.43),vec3(.91,.73,.52),smoothstep(-.4,.9,rp))*(.95+.08*vn(vec3(P*.25,7.)));
 col=mix(col,sand,outA);
 float dr=(1.-smoothstep(.05,.4+.12*sin(P.y*1.7),XW-ax))*(1.-outA); col=mix(col,vec3(.87,.68,.47),dr*.6);
 float v=sunVis(vec3(P.x,0.,P.y)); col*=mix(vec3(.74,.62,.62),vec3(1.04,1.,.95),v);
 vec2 sd=normalize(vec2(-1.,-.34)), sn=vec2(-sd.y,sd.x);
 for(int i=0;i<4;i++){ vec4 f=uF[i]; if(f.w<=0.) continue; vec2 d=P-f.xz; float a=dot(d,sd), b=dot(d,sn);
   float cst=smoothstep(-.05,.2,a)*(1.-smoothstep(f.w*.45,f.w,a))*(1.-smoothstep(.16+a*.04,.34+a*.1,abs(b)));
   float cont=exp(-dot(d,d)/.09);
   col=mix(col,col*vec3(.58,.48,.56),clamp(cst*.75+cont*.5,0.,.85)); }
 col*=1.-.24*exp(-max(XW-ax,0.)*4.)*(1.-outA);
 { vec3 P3=vec3(P.x,0.,P.y); float s0=DZ-FD-.32; if(uDo.y>0.&&P3.z<s0){ float dl=doorLit(P3), dd=s0-P3.z, fall=.55*exp(-dd*1.7);
   col*=mix(vec3(1.),vec3(1.5,1.36,1.16),clamp(dl*fall,0.,1.)); } }
 float dist=length(vW-uEye); col=mix(col,vec3(.914,.706,.486),clamp(smoothstep(8.,75.,dist)*.8+smoothstep(.04,.3,tz)*.55,0.,.88));
 gl_FragColor=vec4(col,1.);
}`;
      const WAF = `uniform float uT; uniform vec3 uEye; varying vec3 vW; varying vec3 vN; varying vec3 vO;
` + GL + `
void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; float lam=max(dot(N,LS()),0.); float v=sunVis(vW+N*.03); float lt=lam*v;
#ifdef BACK
 { vec3 L2=LB(); float lb=max(dot(N,L2),0.); vec3 p=vW+N*.003; float vis=bSide(p);
   if(N.z<-.6 && p.z>DZ-.03) vis*=1.-fShadow(p);
   if(abs(p.x)<HW+.004 && p.z>FF-.004 && p.y<HH+.004) vis*=tunnelVis(p);
   lt=clamp(vis*(.16+1.25*lb)+.05+.04*vW.x/(XW+TH),0.,1.15);
   if(abs(p.x)<HW+.006&&p.y<HH+.006&&p.z>FF-.006&&p.y>.071&&abs(N.z)<.5&&N.y<.5) lt=max(lt,.52+.3*uDo.y); }
#endif
 vec3 sh=vec3(.478,.243,.212), li=vec3(.906,.635,.416);
 float b1=vn(vec3(vW.z*2.2,vW.y*9.,vW.x*2.))*.6+vn(vec3(vW.z*6.,vW.y*22.,vW.x*5.))*.4;
 vec3 col=mix(sh,li,smoothstep(.05,.75,lt+(b1-.5)*.12));
 col+=vec3(.16,.08,.04)*(1.-lt)*clamp(.6-N.y*.6,0.,1.)*.7;
 col=mix(col,col*vec3(1.05,.92,.86),smoothstep(.6,1.,-N.y));
#ifdef BACK
 bool TUN=abs(vW.x)<HW+.01&&vW.y<HH+.01;
#else
 bool TUN=false;
#endif
 if(abs(N.x)>.6&&!TUN){ vec2 fw2=fwidth(vW.yz)+1e-4; float yy=vW.y/.32; float row=floor(yy); float zz=vW.z/1.1+mod(row,2.)*.5;
   float my=min(fract(yy),1.-fract(yy))*.32, mz=min(fract(zz),1.-fract(zz))*1.1; float fa=1.-smoothstep(.01,.06,max(fw2.x,fw2.y));
   col*=1.-.16*fa*(1.-smoothstep(0.,.012+fw2.x,min(my,mz))); }
#ifdef BACK
 else if(N.z<-.6 && vW.z>DZ-.02){ vec2 fw3=fwidth(vW.xy)+1e-4; float fa=1.-smoothstep(.01,.06,max(fw3.x,fw3.y));
   float yy=vW.y/.32, row=floor(yy), fy=fract(yy); float len=.78+.5*h2(vec2(row,3.7)); float xs=vW.x/len+h2(vec2(row,9.1))*5.; float k=floor(xs), f=fract(xs);
   float j0=(h2(vec2(row,k))-.5)*.36, j1=(h2(vec2(row,k+1.))-.5)*.36; float id=k, l=f-j0, r=1.+j1-f;
   if(l<0.){ id=k-1.; r=-l; l=1.; } else if(r<0.){ id=k+1.; l=-r; r=1.; }
   float jd=min(min(l,r)*len,min(fy,1.-fy)*.32), bh=h2(vec2(row*7.1,id+.5));
   col*=.89+.19*bh; col=mix(col,col*vec3(1.05,.96,.88),step(.72,fract(bh*13.))*.6);
   col*=.93+.12*vn(vec3(vW.xy*vec2(4.,6.),bh*9.));
   vec3 ce=cell(vW.xy*8.+bh*20.); float chip=(1.-smoothstep(.07,.13,ce.y))*step(.72,ce.x)*(1.-smoothstep(0.,.045,jd));
   col=mix(col,col*.68+vec3(.03,.02,.01),chip*fa*.85);
   col*=1.-.26*fa*(1.-smoothstep(0.,.008+fw3.x,jd)); }
 else if(N.z<-.6 && vW.y>.075){ float e=max(abs(vW.x)-HW,vW.y-HH); vec2 fw3=fwidth(vW.xy)+1e-4; float aw=.003+fw3.x;
   if(e>0. && e<FW+.01 && vW.y<HH+FT+.005){ float gr=max(max(1.-smoothstep(0.,aw,abs(e-.022)),1.-smoothstep(0.,aw,abs(e-.058))),1.-smoothstep(0.,aw,abs(e-.098)));
     float fl=1.-smoothstep(0.,aw*2.,abs(e-.04)); col*=1.-.32*gr; col=mix(col,col*1.12+.03,fl*.6*clamp(lt,0.,1.));
     if(abs(vW.x)>HW+.09){ float fj=fract(vW.y/.64); col*=1.-.18*(1.-smoothstep(0.,aw,min(fj,1.-fj)*.64)); } } }
#endif
 col*=.93+.14*b1;
#ifdef BACK
 if(N.y<.6) col*=mix(.7,1.,smoothstep(0.,.65,vW.y+(vn(vec3(vW.x*3.,2.,vW.z))-.5)*.3));
 if(N.y>.6 && vW.y<.08 && vW.z<FF){ float wr=exp(-vW.x*vW.x/.09); col=mix(col,col*1.1+.02,wr*.5); col*=1.-.22*(1.-smoothstep(0.,.03,vW.z-(DZ-FD-.32)))*vn(vec3(vW.x*30.,1.,1.)); { float dd=max(0.,FF-vW.z); col*=mix(vec3(1.),vec3(1.5,1.36,1.16),clamp(doorLit(vW)*(.75*exp(-dd*2.2)),0.,1.)); } }
 { float inT=step(abs(vW.x),HW+.006)*step(vW.y,HH+.006)*step(FF-.006,vW.z); vec3 rl=vec3(.66,.53,.36);
   
   if(N.z<-.6 && vW.z<DZ-.05){ float e=max(abs(vW.x)-HW,vW.y-HH); if(e>0.&&vW.y<HH+FT) col+=rl*uDo.y*.2*exp(-e/.1); } }
#endif
 float dist=length(vW-uEye); col=mix(col,vec3(.890,.643,.447),clamp(smoothstep(6.,60.,dist)*.75,0.,.8));
 gl_FragColor=vec4(col,1.); }`;
      const SKF = `uniform float uT; varying vec3 vW;
` + NZ8 + `
void main(){ vec3 d=normalize(vW-cameraPosition); float e=d.y, u=max(e,0.);
 vec3 col=mix(vec3(.945,.757,.533),vec3(.890,.604,.384),smoothstep(0.,.12,u)); col=mix(col,vec3(.788,.455,.306),smoothstep(.1,.38,u)); col=mix(col,vec3(.612,.329,.275),smoothstep(.32,.85,u));
 float sg=max(dot(d,normalize(vec3(.9,.1,.42))),0.); col+=vec3(.5,.42,.3)*(pow(sg,5.)*.35+pow(sg,48.)*.6);
 vec2 cp=d.xz/(u+.1)*.9+vec2(uT*.004,uT*.0015);
 float cn=vn(vec3(cp*1.2,1.))*.55+vn(vec3(cp*2.7,2.))*.3+vn(vec3(cp*6.,3.))*.15; float cl=smoothstep(.56,.74,cn)*smoothstep(.01,.1,u);
 float cs=vn(vec3(cp*2.4+vec2(.25,0.),4.)); vec3 cc=mix(vec3(.698,.416,.345),vec3(.973,.867,.706),smoothstep(.3,.75,cs));
 float dn=1.-smoothstep(-.002,.004,e-.014*vn(vec3(atan(d.z,d.x)*7.,1.,1.))); col=mix(col,vec3(.86,.62,.43),dn*.7);
 col=mix(col,vec3(.914,.706,.486),1.-smoothstep(-.004,.003,e));
 col*=.975+.05*vn(d*60.+6.);
 gl_FragColor=vec4(col,1.); }`;
      const tcv = document.createElement('canvas'); tcv.width = tcv.height = 512;
      { const x = tcv.getContext('2d'), id = x.createImageData(512, 512), D = id.data;
        for (let y = 0; y < 512; y++) for (let X = 0; X < 512; X++) { const ty = y & 255, tx = X & 255, b = ((X >> 8) ^ (y >> 8)) === 0, ed = Math.min(tx + .5, 256 - tx - .5, ty + .5, 256 - ty - .5) / 256, g0 = 1 - Math.min(1, ed / .02), i = (y * 512 + X) * 4;
          D[i] = b ? 255 : 0; D[i + 1] = Math.round(g0 * g0 * (3 - 2 * g0) * 255); D[i + 2] = 0; D[i + 3] = 255; }
        x.putImageData(id, 0, 0); }
      const tileT = new T.CanvasTexture(tcv); tileT.flipY = false; tileT.wrapS = tileT.wrapT = T.RepeatWrapping; tileT.minFilter = T.LinearMipmapLinearFilter; tileT.magFilter = T.LinearFilter; tileT.generateMipmaps = true; tileT.anisotropy = K.R.capabilities.getMaxAnisotropy();
      const U = { uTile: { value: tileT }, uRm: { value: null }, uRk: { value: new T.Vector4() }, uDo: { value: new T.Vector4() }, uT: { value: 0 }, uEye: { value: new T.Vector3(0, 1, ZE) }, uF: { value: Array.from({ length: 4 }, () => new T.Vector4()) } };
      const sky = new T.Mesh(new T.SphereGeometry(1500, 48, 24), new T.ShaderMaterial({ vertexShader: WVS, fragmentShader: SKF, side: T.BackSide, depthWrite: false, uniforms: U })); sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);
      /* the site's one cloud, as camera-facing cards in three depths outside the arches */
      const CL = [], red3 = matchMedia('(prefers-reduced-motion: reduce)').matches;
      try { const Pn = window.Painter; if (Pn && Pn.cloud10) { const R0 = Pn.rng(57), tex = [];
        for (let i = 0; i < 4; i++) { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d'); Pn.cloud10(x, 256, 150, 90 + i * 7, R0, Pn.cloudPal10.warm); Pn.grain10(x, 512, 256, R0, 1.2); const tx = new T.CanvasTexture(cv); tx.minFilter = T.LinearFilter; tx.generateMipmaps = false; tex.push(tx); }
        [[0, 1000, 6, 150, 18, 2], [1, 440, 4, 120, 80, 3.5], [2, 190, 2, 72, 52, 5]].forEach(([li, d, n, sc, yy, sp]) => { for (let i = 0; i < n; i++) {
          const s = new T.Sprite(new T.SpriteMaterial({ map: tex[(i + li) % 4], transparent: true, depthWrite: false, fog: false, alphaTest: .02 })), a = (i / Math.max(1, n - 1) - .5) * (li === 2 ? 1.1 : .95) + (R0() - .5) * .12, dd = d * (.9 + R0() * .2), k = .8 + R0() * .4;
          s.position.set(Math.sin(a) * dd, yy * (.8 + R0() * .5), ZE + Math.cos(a) * dd); s.scale.set(sc * k, sc * k * .5, 1); scene.add(s); CL.push({ s, x0: s.position.x, A: 36 * dd / 1000, sp: sp * dd / 1000, ph: R0() * 6.28 }); } }); } } catch (e) { console.warn('clouds3d: ' + e.message); }
      /* 10m quads, not two 2.4km triangles: the floor's world position (vW) is interpolated from nearby vertices, so it stays precise under the camera and the tiles and shadow edges no longer crawl while walking */
      const floor = new T.Mesh(new T.PlaneGeometry(2400, 2400, 240, 240), new T.ShaderMaterial({ vertexShader: FVS8, fragmentShader: FLF, extensions: { derivatives: true }, uniforms: U })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
      const wm = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: WAF, extensions: { derivatives: true }, side: T.DoubleSide, uniforms: U });
      const wg = new T.ExtrudeGeometry(sh, { depth: TH, bevelEnabled: false, curveSegments: 1 });
      [[XW + TH, 1], [-XW, -1]].forEach(([x, sd]) => { const m = new T.Mesh(wg, wm); m.rotation.y = -Math.PI / 2; m.position.x = x; scene.add(m);
        const c = new T.Mesh(new T.BoxGeometry(TH + .12, .14, ZEND - ZB + .1), wm); c.position.set(sd * (XW + TH / 2), WH + .07, (ZB + ZEND) / 2); scene.add(c); });
      /* back wall in the arches' stone, with a doorway: 40cm jambs (frame + wall), step and threshold */
      const wmB = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: '#define BACK\n' + WAF, extensions: { derivatives: true }, side: T.DoubleSide, uniforms: U });
      const BW = 2 * (XW + TH), BT = .25, HW = .47, HH = 1.92, FD = .15, FW = .22, FT = .3;
      const box = (x0, x1, y0, y1, z0, z1, m = wmB) => { const b = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); scene.add(b); return b; };
      box(-BW / 2, -HW, 0, WH, DZ, DZ + BT); box(HW, BW / 2, 0, WH, DZ, DZ + BT); box(-HW, HW, HH, WH, DZ, DZ + BT);
      box(-HW - FW, -HW, 0, HH, DZ - FD, DZ); box(HW, HW + FW, 0, HH, DZ - FD, DZ); box(-HW - FW, HW + FW, HH, HH + FT, DZ - FD, DZ);
      const SW = HW + FW + .06; box(-SW, SW, 0, .07, DZ - FD - .32, DZ - FD); box(-HW, HW, 0, .07, DZ - FD, DZ + .1);
      box(-BW / 2 - .06, BW / 2 + .06, WH, WH + .14, DZ - .14, DZ + BT);
      box(-BW / 2, BW / 2, WH - .13, WH - .07, DZ - .08, DZ);
      const MO = .09; box(HW, HW + MO, 0, HH + MO, DZ - FD - .035, DZ - FD); box(-HW - MO, -HW, 0, HH + MO, DZ - FD - .035, DZ - FD); box(-HW - MO, HW + MO, HH, HH + MO, DZ - FD - .035, DZ - FD);
      box(-HW - FW - .06, HW + FW + .06, HH + FT, HH + FT + .07, DZ - FD - .05, DZ);
      { const GW = Math.min(1.7, BW / 2 - .35), GH = .55, GY = WH + .14, gs = new T.Shape(); gs.moveTo(-GW, GY); gs.lineTo(GW, GY); gs.lineTo(0, GY + GH); gs.closePath();
        const gm = new T.Mesh(new T.ExtrudeGeometry(gs, { depth: BT, bevelEnabled: false }), wmB); gm.position.z = DZ; scene.add(gm);
        const a = Math.atan2(GH, GW), Lr = Math.hypot(GW, GH) + .12; [-1, 1].forEach(sd => { const rc = new T.Mesh(new T.BoxGeometry(Lr, .1, .2), wmB); rc.position.set(sd * GW / 2, GY + GH / 2 + .03, DZ + .02); rc.rotation.z = -sd * a; scene.add(rc); }); }
      /* the room behind the doorway: a real box from the leaf line to the painted back wall, the room painting projected onto it from the hand-off camera */
      const RVS = 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }';
      /* the room's wood floor, line for line with Painter.planks (paint17.js), which paints the same boards into the room plate: p = (x, depth from the
         hand-off camera) in metres, fw = the floor's size of one pixel, rb = side walls' x and back wall's depth */
      const PLK = `float hP1(float n){ n=fract(n*.1031); n*=n+33.33; n*=n+n; return fract(n); }
float hP2(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float nP(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=hP2(i),b=hP2(i+vec2(1.,0.)),c=hP2(i+vec2(0.,1.)),d=hP2(i+vec2(1.,1.)); return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y; }
vec3 planks(vec2 p, vec2 fw, vec3 rb){ float u=p.x/.15, i=floor(u), fu=u-i, L=1.2+1.4*hP1(i+3.), v=(p.y+hP1(i+17.)*L)/L, j=floor(v), fv=v-j, hb=hP2(vec2(i,j));
 float m=(hP2(vec2(j+.5,i+.5))<.18?.86:1.)*(1.+(1.-smoothstep(.004,.012,fw.x))*(.1*nP(vec2(p.x*40.,p.y*1.6+i*7.))-.05))*(.97+.06*fv);
 float ex=min(fu,1.-fu)*.15, ez=min(fv,1.-fv)*L, gx=(1.-smoothstep(.0015,.0015+max(fw.x,.001),ex))*min(1.,.004/max(fw.x,.004)), gz=(1.-smoothstep(.0015,.0015+max(fw.y,.001),ez))*min(1.,.004/max(fw.y,.004));
 m*=1.-.5*max(gx,gz); m*=(.78+.22*smoothstep(0.,.6,min(p.x-rb.x,rb.y-p.x)))*(.85+.15*smoothstep(0.,.5,rb.z-p.y));
 return vec3(.306+.125*hb,.204+.09*hb,.141+.063*hb)*m; }
`;
      const RFS = PLK + `uniform sampler2D uRm; uniform vec4 uRk; uniform vec4 uRb; uniform vec3 uEye; varying vec3 vW;
uniform vec2 uOp;
void main(){ /* past the wall's back face the room is seen through the opening; inside the wall's thickness (the room starts 10 cm into it) it must lie within
   the opening itself (tested through the opening there, the floor's corners by the jambs were cut away and showed the stone) */
 if(vW.z>uOp.y){ vec3 d=vW-cameraPosition; float k=(uOp.y-cameraPosition.z)/d.z; vec3 q=cameraPosition+d*k; if(d.z<=0.||abs(q.x)>uOp.x||q.y>1.92||(q.y<.06&&vW.y>.09)) discard; }
 else if(abs(vW.x)>uOp.x||vW.y>1.92) discard;
 float z=max(vW.z-uRk.w,.05); vec2 u0=vec2(.5-vW.x/z*uRk.x, uRk.z-(vW.y-1.)/z*uRk.y); vec2 ov=max(abs(u0-.5)-.5,0.);
 float inP=1.-smoothstep(0.,.025,max(ov.x,ov.y));
 vec3 col=texture2D(uRm,clamp(u0,.004,.996)).rgb;
 /* past the plate (the walls, ceiling and floor near the door, which the hand-off camera never sees): the floor's own boards, and each wall in
    the colour the plate gives it at the edge (the plate's average there was a cold blue grey: its night window) */
 vec3 out_=vW.y<.09 ? planks(vec2(vW.x,vW.z-uRk.w),vec2(fwidth(vW.x),fwidth(vW.z)),uRb.xyz) : vW.y>uRb.w-.01 ? vec3(.812,.757,.667) : vW.x>0. ? vec3(.804,.749,.659) : vec3(.733,.667,.573);
 col=mix(out_,col,inP);
 col=mix(col,vec3(.890,.643,.447),clamp(smoothstep(6.,60.,length(vW-uEye))*.75,0.,.8)); gl_FragColor=vec4(col,1.); }`;
      let room = null, rKey = '', roomT = null, rV = -1;
      U.uOp = { value: new T.Vector2(.475, DZ + .25) }; U.uRb = { value: new T.Vector4() };
      const roomMat = new T.ShaderMaterial({ vertexShader: RVS, fragmentShader: RFS, side: T.BackSide, extensions: { derivatives: true }, uniforms: U });
      const buildRoom = RM => { const k = RM.rk, b = RM.b, De = .93 * k[1] / Math.max(.02, b[3] - k[2]), zb = k[3] + De, xL = -(b[2] - .5) / k[0] * De, xR = -(b[0] - .5) / k[0] * De, yT = 1 + (k[2] - b[1]) / k[1] * De, z0 = DZ + .1;
        if (room) { scene.remove(room); room.geometry.dispose(); }
        room = new T.Mesh(new T.BoxGeometry(xR - xL, yT - .07, zb - z0), roomMat); room.position.set((xL + xR) / 2, (yT + .07) / 2, (z0 + zb) / 2); room.visible = false; scene.add(room); U.uRk.value.set(k[0], k[1], k[2], k[3]); U.uRb.value.set(xL, xR, De, yT); };
      /* the door leaf: hinged on the inside of the screen-left jamb (world +x), behind the wall's back face so it swings into the room; 3mm gap all round */
      const LW = 2 * HW + .009, LY0 = .073, LH = HH - .003 - LY0, leafG = new T.Group(), edgeM = new T.MeshBasicMaterial({ color: 0x1c110a }), faceM = new T.MeshBasicMaterial({ color: 0xffffff }), backM = new T.MeshBasicMaterial({ color: new T.Color(2.3, 1.85, 1.45) });
      const leafM = new T.Mesh(new T.BoxGeometry(LW, LH, .04), [edgeM, edgeM, edgeM, edgeM, backM, faceM]); leafM.position.set(-LW / 2, LY0 + LH / 2, 0); leafG.add(leafM); leafG.position.set(HW + .012, 0, DZ + BT + .02); leafG.visible = false; scene.add(leafG);
      /* the opening's inner faces read as the door's thickness once it opens (a shade under the room's walls, with a dark line where they meet the room, so the jamb is never read as the room's corner sliding over the window): wood floor over the sill to the frame's front edge, off-white walls on the jambs, an off-white ceiling under the lintel (no stone, sky or sill showing at any edge) */
      const RVF = PLK + `uniform vec3 uA,uB; uniform float uK,uFl; uniform vec4 uRk,uRb; varying vec3 vW;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
void main(){ float d=clamp((vW.z-${(DZ - FD).toFixed(3)})/${(FD + BT + .02).toFixed(3)},0.,1.); vec3 c=mix(uA,uB,d);
 if(uFl>.5){ float e=smoothstep(0.,1.,clamp((vW.z-${(DZ - FD).toFixed(3)})/.25,0.,1.)); c=planks(vec2(vW.x,vW.z-uRk.w),vec2(fwidth(vW.x),fwidth(vW.z)),uRb.xyz)*mix(.9,1.,e)*mix(.8+.2*smoothstep(0.,.12,.47-abs(vW.x)),1.,e); } /* the room's boards carried over the sill: a shade darker under the lintel and along the jambs, easing to the room floor's own tone where they meet it, so there is no seam */
 else { c*=.975+.04*n2(vec2(vW.x+vW.z,vW.y)*36.); c*=1.-.32*smoothstep(.955,.99,d); }
 gl_FragColor=vec4(c,uK); }`;
      const revK = { value: 0 }, revM = (a, b, fl) => new T.ShaderMaterial({ vertexShader: RVS, fragmentShader: RVF, side: T.DoubleSide, transparent: true, depthWrite: false, extensions: { derivatives: true }, uniforms: { uA: { value: new T.Color(a) }, uB: { value: new T.Color(b) }, uK: revK, uFl: { value: fl }, uRk: U.uRk, uRb: U.uRb } });
      const revG = new T.Group(), RZ0 = DZ - FD - .037, RZ1 = DZ + BT + .02, RL = RZ1 - RZ0, e = .002;
      { const fl = new T.Mesh(new T.PlaneGeometry(2 * HW, DZ + .1 - (DZ - FD)), revM('#6A4831', '#5E402C', 1)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, .07 + e, (DZ - FD + DZ + .1) / 2); revG.add(fl);
        [[HW - e, '#8C7A64', '#968570'], [-HW + e, '#7F6E5B', '#8A7965']].forEach(([x, a, b]) => { const w = new T.Mesh(new T.PlaneGeometry(RL, HH - .07), revM(a, b, 0)); w.rotation.y = Math.PI / 2; w.position.set(x, (HH + .07) / 2, (RZ0 + RZ1) / 2); revG.add(w); });
        const ce = new T.Mesh(new T.PlaneGeometry(2 * HW, RL), revM('#887763', '#93826E', 0)); ce.rotation.x = Math.PI / 2; ce.position.set(0, HH - e, (RZ0 + RZ1) / 2); revG.add(ce); }
      revG.visible = false; scene.add(revG);
      /* the standing founders' plinths: pale travertine boxes lit by the hall's sun (same LS and arch shadows as the walls), with banded stone, pores,
         soft arrises and a contact shadow under the feet on the top; the founder's painted figure stands on the middle of the top face */
      const PLF = `uniform vec3 uEye; uniform vec3 uHs; varying vec3 vW; varying vec3 vN; varying vec3 vO;
` + GL + `
void main(){ vec3 N=normalize(vN); float lam=max(dot(N,LS()),0.); float v=sunVis(vW+N*.02); float lt=lam*v;
 vec3 q=vO/uHs; vec3 fw=fwidth(vO)+1e-5;
 float bd=vn(vec3(vW.y*70.+vn(vW*9.)*2.5,vW.x*3.,vW.z*3.)), pn=vn(vW*vec3(40.,90.,40.));
 vec3 sh=vec3(.60,.42,.34), li=vec3(.99,.88,.71);
 vec3 col=mix(sh,li,smoothstep(0.,.85,lt*.95+.1+(pn-.5)*.06));
 col*=.95+.08*bd; col=mix(col,col*vec3(1.03,.96,.9),smoothstep(.6,.8,bd)*.5);
 vec2 fc=abs(N.y)>.5?vO.xz:(abs(N.x)>.5?vO.zy:vO.xy); vec3 ce=cell(fc*70.); col*=1.-.22*(1.-smoothstep(.03,.09,ce.y))*step(.78,ce.x);
 vec3 e=1.-abs(q); float ed=1e3; if(abs(N.x)<.5) ed=min(ed,e.x*uHs.x); if(abs(N.y)<.5) ed=min(ed,e.y*uHs.y); if(abs(N.z)<.5) ed=min(ed,e.z*uHs.z);
 float arr=1.-smoothstep(0.,.006+fw.x*1.5,ed); col=mix(col,col*1.12+vec3(.04,.03,.02),arr*clamp(.35+lt,0.,1.)*.7);
 col*=mix(.7,1.,smoothstep(0.,.06,vW.y));
 col+=vec3(.10,.05,.02)*(1.-lt)*step(N.y,.5)*.6;
 if(N.y>.5){ vec2 d=vO.xz; float cont=exp(-dot(d,d)/(.0045*uHs.x*uHs.x/.0576)); vec2 sd=normalize(vec2(-1.,-.34)); float a=dot(d,sd), b=dot(d,vec2(-sd.y,sd.x));
   float cst=smoothstep(-.02,.05,a)*(1.-smoothstep(.12,.3,a))*(1.-smoothstep(.04,.09,abs(b)));
   col*=1.-clamp(cont*.55+cst*.35*v,0.,.7); }
 float dist=length(vW-uEye); col=mix(col,vec3(.890,.643,.447),clamp(smoothstep(6.,60.,dist)*.75,0.,.8));
 gl_FragColor=vec4(col,1.); }`;
      const PU = { uEye: U.uEye, uHs: { value: new T.Vector3(.24, .1, .24) } };
      const plM = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: PLF, extensions: { derivatives: true }, uniforms: PU });
      let plKey = '', plG = null;
      const buildPl = pl => { if (plG) { scene.remove(plG); plG.children.forEach(m => m.geometry.dispose()); } plG = new T.Group();
        pl.forEach(f => { if (!f) return; const k = f[2] || 1, w = .48 * k, h = .2 * k; PU.uHs.value.set(w / 2, h / 2, w / 2); const b = new T.Mesh(new T.BoxGeometry(w, h, w), plM); b.position.set(f[0], h / 2, f[1]); plG.add(b); });
        scene.add(plG); };
      let leafT = null; const mx3 = (a, b, t) => a + (b - a) * t;
      let w = 1, h = 1;
      return {
        resize(W, H) { w = W; h = H; },
        /* portal: while the hall is only seen through the crown arch, draw just the arch's screen rect (the CSS clip hides the rest) */
        render() { const sc = (K.gs && K.gs() || {}).sc; if (sc && sc[2] > sc[0] && sc[3] > sc[1]) { K.R.setScissorTest(true); K.R.setScissor(sc[0], h - sc[3], sc[2] - sc[0], sc[3] - sc[1]); K.R.render(scene, cam); K.R.setScissorTest(false); } else K.R.render(scene, cam); },
        update(t, st) {
          U.uT.value = t; const c = st.cam; if (!c) return;
          cam.position.set(c.C[0], c.C[1], c.C[2]); cam.lookAt(c.L[0], c.L[1], c.L[2]); cam.fov = c.fov; cam.aspect = w / h; cam.near = .03; cam.far = 4000; cam.setViewOffset(w, h, 0, -c.oy * h, w, h); cam.updateProjectionMatrix();
          sky.position.copy(cam.position); U.uEye.value.set(0, 1, Math.max(c.C[2], ZE - 1));
          if (!red3) { const now = performance.now() / 1000; CL.forEach(q => { q.s.position.x = q.x0 + q.A * Math.sin(now * q.sp / q.A + q.ph); }); }
          { const dr = st.door || [0, 0, 0]; U.uDo.value.set(dr[0], dr[1], 3.6 - .75 * dr[1], dr[2]); }
          { const RM = st.room; if (RM && RM.cv && RM.v && RM.cv.width > 2) { const key = RM.rk.map(v => v.toFixed(4)).join() + RM.b.join(); if (key !== rKey) { rKey = key; buildRoom(RM); }
              if (!roomT || roomT.image !== RM.cv) { roomT && roomT.dispose(); roomT = new T.CanvasTexture(RM.cv); roomT.flipY = false; roomT.minFilter = T.LinearMipmapLinearFilter; roomT.magFilter = T.LinearFilter; roomT.generateMipmaps = true; roomT.anisotropy = K.R.capabilities.getMaxAnisotropy(); U.uRm.value = roomT; rV = -1; }
              if (RM.v !== rV) { rV = RM.v; roomT.needsUpdate = true; /* upload it now, not on the frame the door first opens */ if (K.R.initTexture) K.R.initTexture(roomT); } room.visible = true; st.roomOK = true; if (window.__dbg3d) window.__room = { room, roomT, U, cam, leafG }; } else st.roomOK = false; }
          if (st.leafCv) { if (!leafT) { leafT = new T.CanvasTexture(st.leafCv); leafT.anisotropy = K.R.capabilities.getMaxAnisotropy(); faceM.map = leafT; backM.map = leafT; faceM.needsUpdate = backM.needsUpdate = true; }
            const dr = st.door || [0, 0, 0], sw = dr[2], ks = (1 - (.06 + .3 * smooth(0, .6, sw))) * (.72 + .28 * smooth(0, .35, sw)); faceM.color.setScalar(ks); { const lo = smooth(.6, 1, sw); edgeM.color.setRGB(mx3(.27, .66, lo), mx3(.18, .46, lo), mx3(.12, .30, lo)); backM.color.setRGB(mx3(1, 2.3, lo), mx3(1, 1.85, lo), mx3(1, 1.45, lo)); } leafG.rotation.y = dr[0]; leafG.visible = st.leafOn !== false; }
          { const dr = st.door || [0, 0, 0]; revK.value = smooth(0, .2, dr[2]); revG.visible = revK.value > .001; }
          (st.fs || []).forEach((f, i) => { if (i < 4) U.uF.value[i].set(f[0], 0, f[1], f[2]); });
          { const pl = st.pl || [], key = JSON.stringify(pl); if (key !== plKey) { plKey = key; buildPl(pl); } }
          st.ready = true;
        },
      };
    },
    pawn(T, scene, cam, light, K) {
      const p = K.pawn(); p.scale.setScalar(1.3); scene.add(p);
      light.position.set(-6, 2, 2);
      return {
        resize(w, h) { cam.fov = 26; cam.position.set(0, 1.5, 7.2); cam.lookAt(.9, .75, 0); cam.updateProjectionMatrix(); },
        update(t) { p.rotation.y = Math.sin(t * .3) * .3; },
      };
    },
    board(T, scene, cam, light, K) {
      const cream = K.mat('cream', { ns: 2 }), brick = K.mat('brick', { ns: 2 });
      const base = new T.Mesh(new T.BoxGeometry(5.5, .16, 5.5), K.mat('base')); base.position.y = -.08; base.receiveShadow = true; base.castShadow = true; scene.add(base);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const t = new T.Mesh(new T.BoxGeometry(1, .1, 1), (i + j) % 2 ? brick : cream); t.position.set(i - 2, .05, j - 2); t.castShadow = true; scene.add(t); }
      const pawn = K.pawn(), queen = K.queen(); pawn.scale.setScalar(.72); queen.scale.setScalar(0); scene.add(pawn, queen);
      light.position.set(-5, 6, 3);
      return {
        resize(w, h) { const a = w / h; cam.fov = 30; cam.position.set(0, a < 1 ? 13 : 9, a < 1 ? 8 : 6); cam.lookAt(0, 0, -.2); cam.updateProjectionMatrix(); },
        update(t, st) {
          const p = st.p || 0, f = Math.min(1, p / .86) * 4, s = Math.min(3, Math.floor(f)), fr = f >= 4 ? 1 : f - s, e = smooth(.25, .75, fr);
          pawn.position.set(0, .1 + Math.sin(e * Math.PI) * .45, 2 - s - e);
          const m = smooth(.88, .97, p);
          pawn.scale.set(.72 * (1 - m * .4), .72 * (1 - m), .72 * (1 - m * .4)); pawn.visible = m < .99;
          queen.position.set(0, .1, -2); queen.scale.setScalar(.72 * m); queen.rotation.y = (1 - m) * 2.4 + t * .1;
        },
      };
    },
    beach(T, scene, cam, light, K) {
      const sand = K.mat('wetsand', { ns: 1.5 }), tide = K.mat('tide', { ns: 1.5 }), pm = K.mat('print');
      for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const dk = (i + j) % 2; const t = new T.Mesh(new T.BoxGeometry(.97, dk ? .02 : .05, .97), dk ? tide : sand); t.position.set(i - 3, dk ? -.01 : 0, 2 - j); t.receiveShadow = true; scene.add(t); }
      const pawn = K.pawn(), queen = K.queen(); pawn.scale.setScalar(.6); queen.scale.setScalar(0); scene.add(pawn, queen);
      const prints = Array.from({ length: 8 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(1, 10, 6), pm); m.scale.set(.07, .012, .11); m.position.set(k % 2 ? .16 : -.16, .03, 2 - .5 - k * .5); m.visible = false; scene.add(m); return m; });
      light.position.set(-4, 7, 4); const v = new T.Vector3();
      return {
        resize(w, h) { const a = w / h; cam.fov = a < 1 ? 44 : 30; cam.position.set(0, a < 1 ? 13 : 10.5, a < 1 ? 4.4 : 3.8); cam.lookAt(0, 0, a < 1 ? .2 : -.1); cam.updateProjectionMatrix(); },
        update(t, st) {
          const p = st.p || 0, f = Math.min(1, p / .86) * 4, s = Math.min(3, Math.floor(f)), fr = f >= 4 ? 1 : f - s, e = smooth(.25, .75, fr);
          pawn.position.set(0, .03 + Math.sin(e * Math.PI) * .4, 2 - s - e);
          prints.forEach(m => m.visible = pawn.position.z < m.position.z - .2);
          const m = smooth(.9, .97, p);
          pawn.scale.set(.6 * (1 - m * .4), .6 * (1 - m), .6 * (1 - m * .4)); pawn.visible = m < .99;
          queen.position.set(0, .03, -2); queen.scale.setScalar(.6 * m); queen.rotation.y = (1 - m) * 2.4 + t * .1;
          cam.updateMatrixWorld(); v.set(0, .45, pawn.position.z).project(cam); st.sx = (v.x + 1) / 2; st.sy = (1 - v.y) / 2;
        },
      };
    },
    roomqueen(T, scene, cam, light, K) {
      const q = K.queen(); q.scale.setScalar(1.5); scene.add(q); light.position.set(4, 3.4, 3); K.ground.visible = false;
      return {
        resize(w, h) { const a = w / h; cam.fov = a < 1 ? 38 : 30; cam.position.set(0, 1.4, a < 1 ? 6.8 : 6.2); cam.lookAt(0, 1.32, 0); cam.updateProjectionMatrix(); },
        update(t) { q.rotation.y = t * .12; },
      };
    },
    queen(T, scene, cam, light, K) {
      const plinth = new T.Mesh(new T.BoxGeometry(1.5, 1.7, 1.5), K.mat('stone', { ns: .6 })); plinth.position.y = .85; plinth.castShadow = true; plinth.receiveShadow = true; scene.add(plinth);
      const cap = new T.Mesh(new T.BoxGeometry(1.7, .12, 1.7), K.mat('stone', { ns: .6 })); cap.position.y = 1.76; cap.castShadow = true; scene.add(cap);
      const q = K.queen(); q.position.y = 1.82; q.scale.setScalar(1.05); scene.add(q);
      light.position.set(-5, 3.2, 3);
      return {
        resize(w, h) { const a = w / h; cam.fov = a < 1 ? 34 : 28; cam.position.set(0, 2.6, 8.6); cam.lookAt(0, 1.75, 0); cam.updateProjectionMatrix(); },
        update(t) { q.rotation.y = t * .25; },
      };
    },
  };

  async function mount(el, kind, getState) {
    const T = await load(); T.ColorManagement.enabled = false;
    const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: !!window.__dbg3d });
    const PR0 = Math.min(devicePixelRatio || 1, 1.25); let qk = Q.k;
    R.outputColorSpace = T.LinearSRGBColorSpace; R.setPixelRatio(PR0 * qk);
    // Do not read compile logs back: each read waits for the GPU to finish compiling and freezes the page for up to half a second.
    R.debug.checkShaderErrors = !!window.__dbg3d;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 100), mats = [];
    const light = new T.DirectionalLight(0xffffff, 1); light.castShadow = true; light.shadow.mapSize.set(512, 512);
    Object.assign(light.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: .5, far: 40 }); light.shadow.bias = -.0015; scene.add(light);
    const ground = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .34, color: 0x1B1D24 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    const K = kit(T, mats); K.R = R; K.ground = ground; K.gs = getState; const b = BUILD[kind](T, scene, cam, light, K);
    const ld = light.position.clone().normalize(); mats.forEach(m => m.uniforms.uLd.value.copy(ld));
    // Compile every shader up front without blocking the page (parallel compile where the GPU driver allows).
    // three only compiles what is visible, so show everything for the compile and one warm-up render (which also builds
    // the shadow shaders); otherwise pieces that appear later compile mid-scroll and stall the frame.
    // Size once first, so the warm-up render does not reallocate the buffers a second time.
    /* a world that is set display:none reports 0x0: keep the buffer as it is (a resize to 1x1 and back reallocates it and stalls the frame) */
    let lw = 0, lh = 0; const size = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h || (w === lw && h === lh && !size.force)) return; lw = w; lh = h; size.force = false; R.setSize(w, h, false); cam.aspect = w / h; b.resize && b.resize(w, h); cam.updateProjectionMatrix(); };
    size();
    /* objects that start at zero scale (the queen before she grows) are skipped by the warm-up, so their shadow shaders would compile mid-scroll: give them a size until it is done */
    const hid = [], zs = []; scene.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } if (!o.scale.x || !o.scale.y || !o.scale.z) { zs.push([o, o.scale.clone()]); o.scale.set(o.scale.x || 1, o.scale.y || 1, o.scale.z || 1); } });
    if (R.getContext().getExtension('KHR_parallel_shader_compile')) {
      // Last resort only: if the GPU never reports a program ready, stop waiting after 10 s so the scene still appears.
      // (A short limit forced a blocking render while slow shaders were still compiling and froze the whole page.)
      if (R.compileAsync) { try { await Promise.race([R.compileAsync(scene, cam), new Promise(r => setTimeout(r, 10000))]); } catch (e) {} }
    } else {
      // Without parallel compiling (Firefox) every shader finishes in one blocking moment on first draw, which froze the page
      // for about 2 s: draw one object at a time instead, giving the page a frame between each.
      const objs = []; scene.traverse(o => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) objs.push(o); });
      for (const o of objs) { objs.forEach(x => { x.visible = x === o; }); try { R.render(scene, cam); } catch (e) {} await new Promise(r => { requestAnimationFrame(r); setTimeout(r, 50); }); }
      objs.forEach(x => { x.visible = true; });
    }
    try { R.render(scene, cam); } catch (e) {}
    zs.forEach(([o, sc]) => o.scale.copy(sc));
    hid.forEach(o => { o.visible = false; });
    const cv = R.domElement; Object.assign(cv.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' }); el.appendChild(cv);
    const ro = new ResizeObserver(size); ro.observe(el);
    let alive = true; const t0 = performance.now();
    const frame = () => { const t = (performance.now() - t0) / 1000; const st = getState() || {}; if (st.active === false) return;
      // the frame rate is measured while the page moves; the resolution follows at the next still moment (Q.hold off)
      /* a change reallocates the drawing buffers (a 100-200 ms frame), so up or down it waits for stillness */ if (qk !== Q.k && !Q.hold) { qk = Q.k; R.setPixelRatio(PR0 * qk); if (K.R2) K.R2.setPixelRatio(PR0 * qk); size.force = true; size(); }
      const tt = st.frozen ? 0 : t; mats.forEach(m => m.uniforms.uT.value = tt); b.update(tt, st); b.render ? b.render() : R.render(scene, cam); };
    const loop = () => { if (!alive) return; const s = getState() || {}; if (!s.ext) frame(); requestAnimationFrame(loop); };
    el.__frame = frame; el.__size = size; loop();
    return { dispose() { alive = false; el.__frame = null; el.__size = null; ro.disconnect(); b.dispose && b.dispose(); R.dispose(); try { R.forceContextLoss(); } catch (e) {} cv.remove(); } };
  }
  /* adaptive resolution: 100% -> 90% -> 80% of the capped pixel ratio when frames stay over budget ~1s; back up with headroom */
  if (typeof window !== 'undefined' && !window.__lastScrollHook) { window.__lastScrollHook = 1; addEventListener('scroll', () => { window.__lastScroll = performance.now(); }, { passive: true }); }
  const Q = { k: 1, acc: 0, n: 0, hi: 0, lo: 0, steps: [1, .9, .8],
    report(dt, budget) { if (!(dt > 0) || dt > 250) return; Q.acc += dt; Q.n++; if (Q.acc < 1000) return; const avg = Q.acc / Q.n; Q.acc = 0; Q.n = 0; const i = Q.steps.indexOf(Q.k);
      if (avg > budget * 1.15) { Q.lo = 0; if (++Q.hi >= 1 && i < Q.steps.length - 1) { Q.k = Q.steps[i + 1]; Q.hi = 0; } }
      else if (avg < budget * .8) { Q.hi = 0; if (++Q.lo >= 3 && i > 0) { Q.k = Q.steps[i - 1]; Q.lo = 0; } } else { Q.hi = 0; Q.lo = 0; } } };
  window.Scene3D = { mount, load, quality: Q };
})();

export {};
