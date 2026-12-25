import{Razdel as e,SHAPKA as t}from"./nede-gl.js";import{a,u}from"./obshchee.js";var i={snizhana:[.3019,.2042,.7,.7972],anastasiia:[.2796,.2083,.7296,.7701],kira:[.2898,.2201,.7204,.7847],aleksandra:[.5222,.1931,.7148,.3493]},n={snizhana:{hod:[.05,.03],gl:1},anastasiia:{hod:[.055,.026],gl:1},kira:{hod:[.05,.03],pol:1},aleksandra:{hod:[.016,.01],lic:1}},o=t+`in vec2 v;out vec4 o;
uniform sampler2D uF,uN,uM;uniform vec4 uKu,uVi;uniform vec2 uL,uHod;uniform float uT,uAk,uKa,uPo,uLi,uGl;
float karta(vec2 u,float n){return texture(uM,vec2((clamp(u.x,.004,.996)+n)/3.,u.y)).r;}
void main(){vec2 s=vec2(v.x,1.-v.y),u=uVi.xy+s*uVi.zw;
 float m=karta(u,0.)*uKa,nog=smoothstep(.62,.95,m),pal=smoothstep(.10,.45,m);if(uLi>.5)pal=1.;
 // стена дальше пальца: при взгляде сбоку она отстаёт
 vec2 d=uL*vec2(.0075,.004);vec3 f=texture(uF,u+d*(1.-pal)-d*.35*pal).rgb;
 float te=smoothstep(.10,.9,f.r-f.b*1.15)*(1.-pal);f*=1.+te*(.10*sin(uT*.83+u.x*9.)+.07*sin(uT*1.9+u.x*21.));
 vec3 c=f;
 if(nog>0.){
  // лак: вглубь видно комнату, она поворачивается навстречу взгляду
  vec2 w=u-d*.35-uL*vec2(.012,.007)*uGl*smoothstep(.80,1.,m);vec3 n=texture(uN,clamp((w-uKu.xy)/(uKu.zw-uKu.xy),.004,.996)).rgb;
  vec2 h=uL*uHod;float b=karta(u-h,1.),b2=karta(u-h*.45+vec2(.004,0.),1.);
  // к краю ногтя блик сжимается и гаснет, как на выпуклом
  vec2 nq=(u-(uKu.xy+uKu.zw)*.5)/(uKu.zw-uKu.xy)*2.;float kraj=1.-smoothstep(.72,1.06,abs(nq.x)*(.92+.2*nq.y*nq.y));
  n+=vec3(1.,.965,.935)*(b*.62+b2*.05)*kraj;
  // мягкое окно ходит навстречу
  float ok=exp(-pow((nq.x+uL.x*.85-.10+nq.y*.12)/.20,2.))*smoothstep(1.,.2,abs(nq.y+uL.y*.2));n+=vec3(1.,.86,.70)*ok*.055;
  if(uPo>.5){float p=karta(u-uL*vec2(.105,.03),2.),q=karta(u-uL*vec2(.075,.02)-vec2(.012,.018),2.);n+=vec3(1.,.50,.38)*(p*.95+q*.28)*(.85+.15*sin(uT*1.3))*kraj;}
  c=mix(c,n,nog);}
 // свет ложится на кожу там, куда ведёт палец
 vec2 z=u-vec2(.5+uL.x*.34,.46+uL.y*.26);c*=1.+vec3(1.,.82,.60)*exp(-dot(z,z)*9.)*(.10+.04*uLi)*(1.-nog);
 if(uLi>.5){float x=u.x+u.y*.30-uL.x*.42-.02*sin(uT*.31),a=0.;for(int i=0;i<3;i++){float y=x-.22-float(i)*.27;a+=smoothstep(.0,.05,y)*smoothstep(.12,.055,y);}float l=dot(c,vec3(.35,.5,.15));c+=c*(1.05-c)*vec3(1.,.84,.58)*a*.34*smoothstep(.04,.30,l)*smoothstep(.98,.6,u.y);}
 // кадр не под рукой тише
 c*=mix(.46,1.,uAk);c=mix(vec3(dot(c,vec3(.35,.5,.15))),c,mix(.82,1.,uAk));
 c+=(hc(ivec2(gl_FragCoord.xy)+int(uT*24.)*17)-.5)*.022*(.4+dot(c,vec3(.2)));o=vec4(sat(c),1.);}`,s={x:0,y:0,est:!1,x0:null,y0:null},c=e=>e.progA(o);async function l(t,c,l={}){let r=await t.progA(o),d=t.tekst(new ImageData(1,1)),f=[...c.querySelectorAll(`.mester`)];l.rolig||s.on||typeof DeviceOrientationEvent>`u`||DeviceOrientationEvent.requestPermission||(s.on=!0,addEventListener(`deviceorientation`,e=>{if(e.gamma==null)return;let t=a(e.gamma,-45,45),u=a(e.beta,-20,100);s.x0??=t,s.y0??=u,s.x0+=(t-s.x0)*.004,s.y0+=(u-s.y0)*.004,s.x=a((t-s.x0)/16,-1,1),s.y=a((u-s.y0)/18,-1,1),s.est=!0},{passive:!0}));let p=matchMedia(`(hover: hover)`).matches,m={karty:[],gotov:!0,set nado(e){m.karty.forEach(t=>{t.nado=e})}},h=null;if(p)for(let e of f)e.addEventListener(`pointerenter`,()=>{h=e}),e.addEventListener(`pointerleave`,()=>{h===e&&(h=null)});c.addEventListener(`focusin`,e=>{!document.documentElement.classList.contains(`palec`)&&e.target.matches(`:focus-visible`)&&(h=e.target.closest(`.mester`),p||h?.scrollIntoView({inline:`center`,block:`nearest`,behavior:l.rolig?`instant`:`smooth`}))}),c.addEventListener(`focusout`,()=>{h=null});let g=async(o,c)=>{let f=o.querySelector(`canvas`),g=o.querySelector(`img`),_=o.dataset.id,v=o.dataset.foto,y=v?{hod:[0,0],lic:1}:n[_],b=v?[0,0,1,1]:i[_],x=o.dataset.fx/100,S=new e(o,f,{tochek:7e5,plot:2,rolig:l.rolig}),C=u(0,34,.9),w=u(0,34,.9),T=u(1,40,1);g.complete&&g.naturalWidth||(g.loading=`eager`,await g.decode().catch(()=>new Promise(e=>{g.onload=e})));let[E,D,O]=await Promise.all([t.kart(g.currentSrc||g.src),v?d:t.kart(`/miu-beauty/a/razdely/kort-${_}-ren.webp`),v?d:t.kart(`/miu-beauty/a/razdely/kort-${_}-kart.webp`)]),k=!0;S.risuj=(e,u)=>{let i=f.getBoundingClientRect(),n=(i.left+i.width/2)/innerWidth*2-1;if(i.right<-4||i.left>innerWidth+4)return;let d=S.p.est&&(!p||h===o),m=d?a(S.p.x,-1,1):h?a(S.p.x,-1.4,1.4)*.4:Math.sin(e*.42+c*1.9)*.42,g=d?a(S.p.y,-1,1):Math.sin(e*.31+c)*.25;C.tik(a(m*(p?1:.7)+(p?0:-n*.9)+(s.est?s.x*1.1:0),-1.25,1.25),u),w.tik(a(g+(s.est?s.y:0),-1.1,1.1),u),T.tik(p?h?h===o?1:.18:.86:a(1.35-Math.abs(n)*.8,.45,1),u),l.rolig&&(C.x=w.x=0,T.x=1);let _=E.w/E.h,A=i.width/i.height,j=Math.min(1,A/_),M=Math.min(1,_/A);t.kadr(S.W,S.H),t.list(r,{uF:E,uN:D,uM:O,uKu:b,uVi:[(1-j)*x,(1-M)*.4,j,M],uL:[C.x,w.x],uHod:y.hod,uT:e%600,uAk:a(T.x),uKa:+!v,uPo:+!!y.pol,uLi:+!!y.lic,uGl:+!!y.gl}),t.na(S.cx),k&&(k=!1,f.classList.add(`est`))},S.gotov=!0,m.karty[c]=S};return(async()=>{for(let e=0;e<f.length;e++)await g(f[e],e).catch(e=>console.error(e)),await new Promise(e=>setTimeout(e,30));m.vse=!0})(),m}export{l as negler,c as sobrat};