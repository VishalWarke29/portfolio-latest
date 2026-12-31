export const VS = `#version 300 es
precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 r;
uniform float M,T,sz,burst,wind,asp,H2,splash,drop;uniform vec4 pA,pB;uniform vec3 rot;uniform vec4 mouse;uniform ivec2 life,solidM;uniform vec3 wipe,colA,colB,twoA,twoB;out vec4 col;
vec3 turn(vec3 p,float y,float x){p.xz=mat2(cos(y),-sin(y),sin(y),cos(y))*p.xz;p.yz=mat2(cos(x),sin(x),-sin(x),cos(x))*p.yz;return p;}
mat2 R2(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
// What each drawing does while it waits.
vec3 act(vec3 p,int k,inout float hot,inout float big){
 if(k==1){float f=smoothstep(.75,-1.,p.y);p.z+=f*(.13*sin(p.x*4.2+T*2.1)+.07*sin(p.y*6.-T*1.7));p.x+=f*.05*sin(T*1.6+p.y*2.);}
 else if(k==2){p.y-=.85;p.xy=R2(.17*sin(T*1.7))*p.xy;p.y+=.85;}
 else if(k==3){float c=floor((p.x+.84)/.34);p.y*=.42+.72*abs(sin(T*2.3+c*1.35)*cos(T*.83+c*2.1));hot=max(hot,step(.62,r.z)*step(.7,abs(sin(T*2.3+c*1.35))));}
 else if(k==4){float g=clamp((p.y+1.)/2.,0.,1.);p.x+=g*g*.20*sin(T*1.15+p.y);p.z+=g*g*.16*cos(T*.9+p.x*2.);if(r.x>.965){p=vec3((r.y-.5)*1.9+.12*sin(T+r.z*9.),mix(-.9,1.35,fract(r.z+T*.10)),(r.w-.5)*.9);hot=1.;big=1.25;}}
 else if(k==5){float s=1.25-mod(T*.72,3.1);float q=exp(-pow((p.y-s)*9.,2.));p.z+=q*.20;p.xy*=1.+q*.05;hot=max(hot,step(.35,q));big=1.+q*.7;}
 else if(k==6){float f=step(.80,fract(T*.43))*step(fract(T*.43),.94);p.xy+=f*(r.yz-.5)*.20;hot=max(hot,f);big=1.+f*.8;p.y+=.04*sin(T*2.);}
 else if(k==7){float l=length(p.xy),q=exp(-pow((l-mod(T*.8,2.3))*6.5,2.));p.z+=q*.26*sign(p.z+.001);hot=max(hot,step(.4,q));big=1.+q*.6;}
 else if(k==9){if(r.x>.87){float f=fract(r.y+T*.42);p=vec3((r.z-.5)*.05*(1.+smoothstep(.62,1.,f)*9.),mix(.34,-.66,f*f*.4+f*.6),(r.w-.5)*.06*(1.+smoothstep(.62,1.,f)*7.));hot=1.;big=1.-smoothstep(7.2,7.6,mod(T,9.));}
   else{float c=mod(T,9.);float a=smoothstep(7.6,9.,c)*3.14159;p.xy=R2(a)*p.xy;}}
 else if(k==10){p.y+=.022*sin(T*13.)+.01*sin(T*7.3);p.xy=R2(.025*sin(T*3.1))*p.xy;if(r.x>.80){float z=(r.z-.5)*1.7;p=vec3(mod(r.y*3.-T*(1.5+.3*r.w),3.)-1.45,-.60-.02*r.w,z);hot=step(.93,r.x)*step(abs(z),.06);if(r.x>.96){p=vec3(-.95-fract(r.y+T*.9)*1.3,-.45+.28*fract(r.y+T*.9)*r.w,(r.z-.5)*.5);big=1.3;}}}
 else if(k==11){float s=p.x*2.6-T*2.7+r.y*.5,q=pow(max(0.,sin(s)),12.);p.z+=q*.13*sin(r.z*6.28);p.y+=q*.05*cos(r.z*6.28);hot=max(hot,step(.45,q));big=1.+q*.9;}
 else if(k==12){float l=length(p.xy);if(l<.36)p.xy+=mouse.zw*.17+vec2(.10*sin(T*.7),.05*sin(T*1.1))*(1.-step(.01,length(mouse.zw)));float bl=smoothstep(.93,.97,fract(T*.23))*(1.-smoothstep(.97,1.,fract(T*.23)));p.y*=1.-.9*bl;}
 else if(k==13){float j=abs(sin(T*1.9));p.y+=j*.24-.1;float q=smoothstep(.22,0.,j);p.y=-1.+(p.y+1.)*(1.-.13*q);p.xz*=1.+.10*q;if(r.x>.955){float w=fract(T*.605);p=vec3(cos(r.y*6.28)*(.2+w*1.0),-1.08,sin(r.y*6.28)*(.2+w)*.6);hot=1.;}}
 else if(k==14){float c=floor((p.x+.5)/.42),q=max(0.,sin(T*3.4-c*1.1));if(abs(p.y-.2)<.32&&abs(p.x)<.62){p.z+=q*.22;hot=max(hot,step(.55,q)*step(.5,r.z));}p.y+=.035*sin(T*1.6);}
 else if(k==15){p.xy=R2(.13*sin(T*5.)*step(.5,fract(T*.31)))*p.xy;p.y+=.05*sin(T*9.)*step(.5,fract(T*.31));}
 else if(k==16){p.xy+=vec2(.20*cos(T*1.1),.13*sin(T*2.2));}
 else if(k==17){float c=mod(T,3.6),j=c<1.5?sin(c/1.5*3.14159):0.;p.yz=R2(j*.0+smoothstep(.1,1.4,c)*6.28318)*p.yz;p.y+=j*.42-.05;}
 else if(k==18){float l=length(p.xy-vec2(0.,.36)),q=exp(-pow((l-mod(T*.85,1.7))*7.,2.))*step(.2,abs(p.x));p.xy+=normalize(p.xy-vec2(0.,.36)+1e-4)*q*.10;hot=max(hot,step(.35,q));big=1.+q*.7;}
 else if(k==19){float f=smoothstep(-.1,.9,p.y);p.xy=R2(.13*sin(T*1.5))*p.xy;p.z+=f*.30*max(0.,sin(T*2.6+p.x*2.2));if(r.x>.93){float w=fract(r.y+T*.16);p=vec3(-.95+w*1.9,.30+.42*sin(w*9.+T*.8),.45);hot=1.;big=1.5;}}
 return p;}
void main(){float ha=a.w,hb=b.w,ba=1.,bb=1.;vec3 A=act(a.xyz,life.x,ha,ba),Bp=act(b.xyz,life.y,hb,bb);
 if(solidM.x==1)A=turn(A,rot.x,rot.z);else A.z+=.03*sin(A.x*5.+T*1.4);if(solidM.y==1)Bp=turn(Bp,rot.y,rot.z);else Bp.z+=.03*sin(Bp.x*5.+T*1.4);
 // Grains leave in a wave, from one side to the other, not all at once.
 float d=r.x*.30+(.5+.5*a.x/1.4)*.26;float m=smoothstep(d,d+.44,M),air=sin(3.14159*m);
 vec2 qa=pA.xy+A.xy*pA.z/(1.-A.z*.22),qb=pB.xy+Bp.xy*pB.z/(1.-Bp.z*.22);vec2 q=mix(qa,qb,m);float z=mix(A.z,Bp.z,m);
 // In the air they ride a curling wind.
 float t=T*.7+r.y*6.28;vec2 w=vec2(sin(q.y*3.3+t)+.5*sin(q.y*7.1-T),cos(q.x*2.9-t)+.5*cos(q.x*6.3+T));
 q+=air*(w*(.10+.26*r.z*r.z)*(1.+splash)+vec2(.10*(r.w-.5),.16*(r.z-.35)));q+=air*splash*normalize(r.yz-.5+1e-4)*(.15+1.25*r.w*r.w);z+=air*(r.w-.5)*1.1;
 q+=burst*(normalize(r.yz-.5+(q-pB.xy)*.4+1e-4)*(.25+1.3*r.x)+w*.12);q+=w*.0035;q.y+=drop*(1.-m);q+=wind*vec2((r.y-.5)*.16,(r.z-.5)*.55);
 // The pointer drags the grains along with it, like smoke.
 vec2 e=q-mouse.xy;float l=length(e),g=exp(-l*l*30.);q+=e/max(l,.001)*.11*g*(.35+r.w)+mouse.zw*g*(.25+1.6*r.w)*.55;
 float big=mix(ba,bb,m),h=mix(ha,hb,m);gl_Position=vec4(q.x/asp,q.y,0.,1.);gl_PointSize=sz*(.6+.9*r.w*r.w)*(1.+z*.22)*big*(1.+air*.45);
 float dark=wipe.z>0.?1.-smoothstep(-.01,.01,length(q-wipe.xy)-wipe.z):0.;float n=(r.w-.5)*.34;
 float ka=smoothstep(.2,.8,.5+A.x*.34-A.y*.24+n),kb=smoothstep(.2,.8,.5+Bp.x*.34-Bp.y*.24+n);
 vec3 ac=mix(mix(colA,twoA,ka),mix(colB,twoB,kb),m),ink=mix(vec3(.05,.04,.18),vec3(1.),dark);ac=mix(ac,ac*.72+.28,dark);
 ac=mix(ac,ink,clamp(h,0.,1.)*.92);
 float al=clamp(.72+z*1.1,.2,1.);col=vec4(ac,al);}`;
export const FS = `#version 300 es
precision mediump float;in vec4 col;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;float a=smoothstep(.5,.33,length(p))*col.a;o=vec4(col.rgb*a,a);}`;
