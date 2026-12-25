var e=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),t=(e,t,n)=>e+(t-e)*n,n=(t,n,r)=>e((r-t)/(n-t)),r=(e,t,r)=>{let i=n(e,t,r);return i*i*(3-2*i)},i=(e=0,t=120,n=1)=>({x:e,v:0,tik(e,r){let i=Math.max(1,Math.ceil(r/.008)),a=r/i;for(let r=0;r<i;r++)this.v+=((e-this.x)*t-this.v*2*n*Math.sqrt(t))*a,this.x+=this.v*a;return this.x}}),a=t=>{let n=1-Math.exp(-Math.max(t,0)*1.9);return n**=1/2.1,n+=(n*n*(3-2*n)-n)*.5,e((n-.016)/.984)},o=`vec3 plyonka(vec3 x){vec3 c=1.-exp(-max(x,0.)*1.9);c=pow(c,vec3(1./2.1));c=mix(c,c*c*(3.-2.*c),.5);return clamp((c-.016)/.984,0.,1.);}`,s=`precision highp float;precision highp int;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
// шум на целых числах: на дробных видеокарта давала швы по клеткам и строчки в зерне
float h2(vec2 p){uvec2 q=floatBitsToUint(p+0.)*1664525u+1013904223u;q.x+=q.y*1664525u;q.y+=q.x*1664525u;q^=q>>16u;q.x+=q.y*1664525u;q.y+=q.x*1664525u;q^=q>>16u;return float(q.x>>8u)*(1./16777216.);}
float shum(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return shum(p)*.5+shum(p*2.03+7.1)*.27+shum(p*4.11+3.7)*.15+shum(p*8.3+1.9)*.08;}
uniform sampler2D uObr; // обратная плёнка, движок ставит сам
/** Цвет с фотографии (sRGB, 0…1) → свет сцены. После плёнки получится ровно та же фотография. */
vec3 izFoto(vec3 c){c=clamp(c,0.,1.)*.998+.001;return vec3(texture(uObr,vec2(c.r,.5)).r,texture(uObr,vec2(c.g,.5)).r,texture(uObr,vec2(c.b,.5)).r);}
`,c=`out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,l=s+`in vec2 vUv;out vec4 o;
#define uv vUv
`;export{e as a,r as c,c as i,a as l,l as n,n as o,o as r,t as s,s as t,i as u};