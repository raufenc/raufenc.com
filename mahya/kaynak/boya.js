// Gölgelendiriciler: gök, yapı, pencere, su, kandil.
export const ORTAK = /* glsl */`
uniform float uT, uGece, uYan; uniform vec3 uCam; uniform vec2 uAy;
float h11(float p){ return fract(sin(p*127.1)*43758.5453); }
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p=p*2.03+vec2(17.3,9.1); a*=.5; } return s; }
vec3 gokRengi(float y){ // y: ufuktan yükseklik (tanjant)
  vec3 a0=vec3(.62,.27,.17), a1=vec3(.30,.17,.23), a2=vec3(.075,.105,.20), a3=vec3(.022,.045,.105);
  vec3 b0=vec3(.070,.088,.135), b1=vec3(.030,.052,.100), b2=vec3(.010,.024,.060), b3=vec3(.003,.009,.027);
  float t1=smoothstep(-.02,.13,y), t2=smoothstep(.07,.33,y), t3=smoothstep(.25,.75,y);
  vec3 a=mix(mix(mix(a0,a1,t1),a2,t2),a3,t3), b=mix(mix(mix(b0,b1,t1),b2,t2),b3,t3);
  return mix(a,b,uGece);
}
vec3 son(vec3 c){ c*=1.06; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.), vec3(1./2.2)); }
`;
// tam ekran gök: yön tanjantla verilir
export const gokV = `varying vec2 vD; uniform vec4 uKad; void main(){ vD=vec2(mix(uKad.x,uKad.y,uv.x), mix(uKad.z,uKad.w,uv.y)); gl_Position=vec4(position.xy*2.,1.,1.); }`;
export const gokF = ORTAK + /* glsl */`
varying vec2 vD; uniform float uSon; uniform float uPx;
void main(){
  vec2 d=vD; vec3 c=gokRengi(d.y);
  // ince bulutlar: alttan ufkun, üstten ayın ışığını alır
  vec2 q=vec2(d.x*2.2, d.y*9.)/(.35+d.y*1.1); float b=fbm(q+vec2(uT*.006,0.)); b=smoothstep(.5,.86,b)*smoothstep(.02,.12,d.y)*smoothstep(.75,.3,d.y);
  c=mix(c, gokRengi(max(d.y-.16,0.))*1.25+vec3(.01,.012,.02), b*.55);
  // yıldızlar
  float yi=mix(.25,1.,uGece)*smoothstep(.08,.35,d.y)*(1.-b);
  for(int k=0;k<2;k++){ float s=k==0?58.:118.; vec2 g=d*s, i=floor(g), f=fract(g)-.5; float r=h21(i+float(k)*37.); if(r>.9){ vec2 o=(vec2(h21(i+3.1),h21(i+7.7))-.5)*.6; float m=pow(h21(i+9.3),5.)*1.5+.14; float w=max(uPx*s*.85,.02); float t=.75+.25*sin(uT*(1.+3.*h21(i+1.))+r*90.); c+=yi*m*t*smoothstep(w,0.,length(f-o))*mix(vec3(.75,.85,1.),vec3(1.,.85,.68),h21(i+5.)); } }
  // hilâl
  vec2 a=d-uAy; float R=.0200, l=length(a), px=uPx*1.2; float disk=smoothstep(R,R-px,l); vec2 is=normalize(vec2(.62,-.78)); float ic=length(a+is*R*.34)-R*.965; float hl=disk*smoothstep(-px*.6,px*.9,ic);
  c=mix(c, c*.8+vec3(.018,.024,.034), disk); c+=hl*vec3(1.5,1.32,1.02)*1.25; c+=vec3(.95,.78,.55)*(.018/(1.+pow(l/R,2.)*.55)+.05*exp(-l*16.)*.5);
  // mahyanın göğe vuran ışığı
  vec2 m=(d-vec2(0.,.30))*vec2(1.,1.25); c+=uYan*vec3(1.,.46,.16)*.050*exp(-dot(m,m)*22.);
  c+=(h21(gl_FragCoord.xy)-.5)*.006;
  gl_FragColor=vec4(uSon>.5?son(c):c,1.);
}`;
export const yapiV = /* glsl */`attribute vec3 aM; attribute vec2 aL; varying vec2 vLv; varying vec3 vP,vN,vM; varying vec3 vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vL=position; vN=normalize(mat3(modelMatrix)*normal); vM=aM; vLv=aL; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const yapiF = ORTAK + /* glsl */`
varying vec3 vP,vN,vM,vL; varying vec2 vLv; uniform float uSon, uOlcek;
vec3 kabart(vec3 N, float h, float g){ vec3 dx=dFdx(vP), dy=dFdy(vP); vec3 r1=cross(dy,N), r2=cross(N,dx); float det=dot(dx,r1); vec3 gr=sign(det)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(det)*N-g*gr); } uniform vec3 uFener[3];
float derz(float v,float w){ float f=abs(fract(v)-.5), d=fwidth(v); return smoothstep(.5-w-d*1.2,.5-w*.3,f)*clamp(1.-d*2.2,0.,1.); }
void main(){
  vec3 N=normalize(vN), V=normalize(uCam-vP); if(!gl_FrontFacing) N=-N; float mat=floor(vM.x+.5);
  vec3 alb=vec3(.54,.51,.47); float par=0.;
  vec2 q=abs(N.x)>abs(N.z)?vec2(vL.z,vL.y):vec2(vL.x,vL.y);
  float leke=fbm(q*.35)*.7+n2(q*2.4)*.3;
  if(mat<.5){ float sr=floor(q.y/.48); float ton=h21(vec2(sr,floor(q.x/1.05+h11(sr)))); alb*=.86+.16*ton+.42*(leke-.45); alb*=1.-.20*max(derz(q.y/.48,.05),derz(q.x/1.05+h11(sr),.03)*.8)*step(abs(N.y),.6); float ak=fbm(vec2(q.x*1.5,q.y*.10+sr*.01)); alb*=mix(.70,1.06,smoothstep(.22,.62,ak)); alb=mix(alb,alb*vec3(.80,.86,.88),smoothstep(.55,.8,fbm(q*.16+4.)));
    float uz=length(uCam-vP), yk=clamp(1.6-uz/190.,0.,1.); float hh=-max(derz(q.y/.48,.06),derz(q.x/1.05+h11(sr),.03)*.8)*.05+ton*.05+n2(q*5.)*.03; if(abs(N.y)<.6) N=kabart(N,hh,yk*.9); }
  else if(mat<1.5){ float dz=0.; float ky=vLv.y; if(ky<.999){ float d1=derz(vLv.x,.055); float sr=floor(ky*9.); float d2=derz(ky*9.,.03)*.5; dz=max(d1,d2); float lt=h21(vec2(floor(vLv.x),sr)); alb=vec3(.205,.235,.255)*(.72+.5*lt*.6); float akinti=fbm(vec2(vLv.x*1.7,ky*2.2)); alb=mix(alb,vec3(.36,.39,.38),smoothstep(.5,.78,akinti)*.55); alb*=mix(.55,1.,smoothstep(.10,.34,ky)); N=kabart(N,d1*.11+lt*.03+n2(vL.xz*1.6)*.05,.85); } else alb=vec3(.20,.23,.25)*(.7+.5*leke); alb*=1.-.30*dz; par=.16; }
  else if(mat<2.5){ alb=vec3(1.,.66,.25); par=1.; }
  else if(mat<3.5){ float ek=vM.z; vec3 r=ek<.25?vec3(.24,.10,.07):ek<.5?vec3(.30,.20,.11):ek<.7?vec3(.25,.24,.23):ek<.9?vec3(.14,.17,.19):vec3(.11,.085,.07); alb=r*(.75+.5*leke); if(vM.y<-98.5&&ek<.95) alb*=1.-.28*derz(q.y/.26,.12); }
  else if(mat<4.5){ alb=vec3(.17,.10,.085)*(.6+.8*n2(q*vec2(3.,6.))); }
  else { alb=vec3(.03,.045,.045)*(.5+n2(vL.xy*2.)); }
  vec3 ufuk=gokRengi(.03), tepe=gokRengi(.5);
  // gök ışığı
  vec3 c=alb*(mix(ufuk*.34,tepe*2.1,clamp(N.y*.5+.5,0.,1.))+vec3(.006,.009,.017));
  // arkadan gelen gün batımı ve ay: kenar ışığı
  float fr=pow(1.-clamp(dot(N,V),0.,1.),3.);
  vec3 ayY=normalize(vec3(-.55,.62,-.35)); c+=alb*vec3(.34,.40,.55)*max(dot(N,ayY),0.)*mix(.35,.62,uGece);
  c+=fr*(ufuk*.55+tepe*.5)*(mat<1.5?1.:.35)*smoothstep(-.3,.5,N.y+.4);
  if(par>0.){ vec3 H=normalize(ayY+V); c+=par*vec3(.5,.58,.75)*pow(max(dot(N,H),0.),14.)*.6; }
  // eteklerden vuran kandil ışığı: cami uyandıkça güçlenir
  if(vM.y>-50.){ float y=vL.y-vM.y; float f=exp(-max(y,0.)*.20)*.9+exp(-max(y,0.)*.055)*.22; f*=smoothstep(-1.,.8,y)*(.38+.62*max(dot(N,normalize(vec3(0.,-.25,1.))),0.))*(.8+.2*max(-N.y,0.)); float guc=.05+.50*uYan; f*=.72+.56*fbm(vec2(vL.x*.16+vL.z*.1,vL.y*.03+2.)); c+=alb*vec3(1.,.47,.17)*f*guc*(mat>.5&&mat<1.5?.62:1.2); }
  // mahyanın ışığı (ön düzlemden kubbeye)
  vec3 Lm=vec3(clamp(vP.x,-20.,20.),48.,-4.)-vP; float dm=length(Lm); Lm/=dm; c+=alb*vec3(1.,.55,.20)*uYan*max(dot(N,Lm)*.8+.2,0.)*150./(140.+dm*dm)*step(-90.,vP.z)*1.25;
  // kayık fenerleri
  for(int i=0;i<3;i++){ vec3 F=uFener[i]-vP; float r2=dot(F,F); c+=alb*vec3(1.,.5,.18)*max(dot(N,F)/sqrt(r2)*.7+.3,0.)*3.2/(.6+r2); }
  // pus
  float z=length(uCam-vP), s=1.-exp(-max(z-120.,0.)*.0042); s*=mix(1.,.45,smoothstep(0.,70.,vP.y)); s=max(s,smoothstep(7.,-1.,vP.y)*.20*smoothstep(110.,170.,z)); c=mix(c,gokRengi(.035)*.82+uYan*vec3(.02,.011,.004),s);
  gl_FragColor=vec4(uSon>.5?son(c):c,1.);
}`;
export const penV = /* glsl */`attribute vec4 aP,aS; varying vec2 vU; varying vec4 vS; varying vec3 vP; uniform vec3 uKay; uniform float uOlcek; void main(){ vU=uv; vS=aS; vec2 k=position.xy*aS.xy; float c=cos(aP.w),s=sin(aP.w); vec3 p=vec3(aP.x+k.x*c, aP.y+k.y, aP.z-k.x*s); p=p*uOlcek+uKay; vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const penF = ORTAK + /* glsl */`
varying vec2 vU; varying vec4 vS; varying vec3 vP; uniform float uSon;
void main(){ vec2 m=vS.xy, p=(vU-.5)*m; float tur=vS.z, r=m.x*.5;
  if(tur<2.5){ float ky=m.y*.5-r*1.12; if(p.y>ky){ vec2 q=vec2(abs(p.x)+r*.14,(p.y-ky)*.98); if(length(q)>r*1.14) discard; } }
  float cer=0.; if(tur>2.5){ vec2 e=abs(p)/(m*.5); cer=max(smoothstep(.70,.76,e.x),smoothstep(.82,.86,e.y)); }
  vec2 g=p/(tur>2.5?vec2(.34,.42):vec2(.2)); float px=fwidth(p.x)/.2; float izg=mix(.62, smoothstep(.16,.16+.1+px,abs(fract(g.x)-.5))*smoothstep(.16,.16+.1+px,abs(fract(g.y)-.5)), clamp(1.2-px*2.,0.,1.));
  if(tur>1.5&&tur<2.5) izg=mix(.55,1.,smoothstep(.02,.06,abs(p.x)))*(.8+.2*n2(p*6.));
  float acik = tur>2.5 ? smoothstep(vS.w*1.7+.02,vS.w*1.7+.12,uYan*.95+.16) : smoothstep(vS.w*.55,vS.w*.55+.3,uYan+.06);
  float tit=.92+.08*sin(uT*(1.5+vS.w*2.)+vS.w*40.); vec3 sic=mix(vec3(1.,.46,.13),vec3(1.,.66,.30),h11(vS.w+2.)); if(tur>2.5) sic=mix(vec3(1.,.42,.12),vec3(1.,.72,.40),h11(vS.w));
  vec3 c=vec3(.012,.016,.026)+gokRengi(.2)*.12; c=mix(c, sic*(tur>2.5?.80:.92)*(.42+.85*(1.-vU.y)*(.75+.5*n2(vec2(vS.w*50.,p.y*2.))))*izg*tit, acik);
  if(cer>0.) c=mix(c, vec3(.34,.31,.28)*(gokRengi(.03)*.5+gokRengi(.4)*1.4+vec3(.008))+acik*vec3(.10,.045,.014), cer);
  float z=length(uCam-vP), s=1.-exp(-max(z-120.,0.)*.0034); c=mix(c,gokRengi(.035)*.82,s);
  gl_FragColor=vec4(uSon>.5?son(c):c,1.); }`;
export const suV = `varying vec3 vP; varying vec4 vC; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vC=projectionMatrix*viewMatrix*w; gl_Position=vC; }`;
export const suF = ORTAK + /* glsl */`
varying vec3 vP; varying vec4 vC; uniform sampler2D tYan; uniform vec4 uKad, uKadY; uniform float uSon; uniform vec4 uHalka[6];
vec2 dalga(vec2 p){ float t=uT; vec2 g=vec2(0.); 
  g+=vec2(.5,.9)*cos(dot(p,vec2(.10,.19))+t*.55)*.30; g+=vec2(-.6,.8)*cos(dot(p,vec2(-.17,.28))+t*.8)*.26; g+=vec2(.3,1.)*cos(dot(p,vec2(.13,.52))-t*1.05)*.22;
  float e=.35; vec2 q=p*vec2(.38,.85)+vec2(t*.16,-t*.22); float a=n2(q); g+=vec2(n2(q+vec2(e,0))-a,n2(q+vec2(0,e))-a)*1.5; q=p*vec2(1.1,2.3)+vec2(-t*.3,t*.4); a=n2(q); g+=vec2(n2(q+vec2(e,0))-a,n2(q+vec2(0,e))-a)*1.0; return g; }
void main(){
  vec3 D=vP-uCam; float z=-D.z; vec2 tn=vec2(D.x/z, -D.y/z); // yansıma yönü: aynı x, aynı açıyla yukarı
  vec2 g=dalga(vP.xz); for(int i=0;i<6;i++){ vec4 h=uHalka[i]; float yas=uT-h.z; if(h.w>0.&&yas<5.){ vec2 r=vP.xz-h.xy; float l=length(r*vec2(1.,1.)); g+=normalize(r+1e-3)*sin(l*2.2-yas*7.)*exp(-pow(l-yas*3.2,2.)*.35)*exp(-yas*.9)*1.6*h.w; } }
  float yak=clamp(40./z,.25,1.8); vec3 c=vec3(0.); float tw=0.;
  for(int i=0;i<7;i++){ float k=(float(i)-3.)/3.; vec2 o=tn+vec2(g.x*.010*yak, g.y*.040*yak+k*.030*yak*(.6+abs(g.y))); o.y=max(o.y,.004); vec2 uv=vec2((o.x-uKadY.x)/(uKadY.y-uKadY.x),(o.y-uKadY.z)/(uKadY.w-uKadY.z)); float w=1.-abs(k)*.55; c+=texture2D(tYan,clamp(uv,.002,.998)).rgb*w; tw+=w; } c/=tw;
  float bak=clamp(tn.y+g.y*.03,0.,1.); float F=.24+.76*pow(1.-clamp(bak*1.15,0.,1.),4.2); vec3 derin=mix(vec3(.020,.050,.070),vec3(.006,.018,.034),uGece);
  c=c*F*.92+derin*(1.-F)*.9;
  c=mix(gokRengi(.02)*.5,c,smoothstep(0.,.02,tn.y)*.25+.75);
  float vg=smoothstep(.0,.9,tn.y/max(-uKad.z,.1)); c*=mix(1.,.62,vg*vg);
  gl_FragColor=vec4(uSon>.5?son(c):c,1.);
}`;
export const kanV = /* glsl */`
attribute vec4 aK; attribute vec3 aY; attribute float aI; varying vec2 vU; varying float vI,vS,vG; uniform float uT,uPiks,uGel,uBoy; uniform vec3 uRuz; uniform float uMX;
void main(){ vU=position.xy; vI=aI; vS=aK.w; float s=clamp((uGel*1.55-aY.y*.55),0.,1.); s=s*s*(3.-2.*s);
  vec3 p=aK.xyz; float L=aY.x-p.y; float sal=(sin(uT*.9+p.x*.13)*.6+sin(uT*1.7+p.x*.21)*.25)*uRuz.x + exp(-pow((p.x-uRuz.y)*.22,2.))*uRuz.z*sin(uT*5.); p.x+=sal*L*.012; p.x=mix(uMX,p.x,s); p.y=mix(aY.x-.4+p.y*0.,p.y,smoothstep(.55,1.,s)); p.y+=(1.-s)*0.; vG=smoothstep(.0,.08,s);
  vec4 v=viewMatrix*vec4(p,1.); float piks=uPiks*-v.z; float b=max(uBoy*(.55+.45*min(aI,1.15)), piks*7.); v.xy+=position.xy*b; gl_Position=projectionMatrix*v; }`;
export const kanF = /* glsl */`
varying vec2 vU; varying float vI,vS,vG; uniform float uT,uSon,uPiks; 
void main(){ float l=length(vU); if(l>1.) discard; float t=.86+.14*sin(uT*(6.+vS*5.)+vS*60.)*sin(uT*(2.3+vS)+vS*17.);
  vec2 a=vU*vec2(1.25,1.)+vec2(0.,.02); a.y*=a.y>0.?.72:1.15; float al=smoothstep(.19,.05,length(a)); float ic=smoothstep(.12,.02,length(a+vec2(0.,.02)));
  float hale=pow(1.-l,3.2)*.26+pow(1.-l,1.6)*.045; float y=min(vI,1.)*t, pat=max(vI-1.,0.);
  vec3 c=y*(al*vec3(1.5,.78,.24)+ic*vec3(1.2,1.0,.72)+hale*vec3(1.,.47,.13)); c+=pat*(pow(1.-l,2.)*vec3(1.,.6,.25)*.30);
  float cam=smoothstep(.15,.07,length(vU+vec2(.0,.03)))*.05+smoothstep(.06,.02,length(vU+vec2(.04,-.03)))*.27; c+=(1.-min(vI,1.))*cam*vec3(.50,.66,.88);
  gl_FragColor=vec4(c*vG,1.); }`;
