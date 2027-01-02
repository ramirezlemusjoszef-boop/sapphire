// The sapphire: a ray tracer for one cut stone, in plain WebGL. Each pixel's ray enters the stone,
// bounces between facets, loses red and green on the way, and leaves towards the Bazaar lane photo.
{
const box=document.getElementById('gem'),cv=box.querySelector('canvas'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P=[],rad=Math.PI/180;
const cut=(tilt,count,turn,r,z)=>{for(let i=0;i<count;i++){const a=(i+turn)/count*2*Math.PI,s=Math.sin(tilt*rad),c=Math.cos(tilt*rad);P.push(s*Math.cos(a),s*Math.sin(a),c,Math.abs(s)*r+c*z)}};
cut(0,1,0,0,.36);cut(24,8,.5,.6,.36);cut(36,8,0,1,.05);cut(43,16,.5,1,.05);cut(90,16,.5,1,0);cut(139,8,0,1,-.05);cut(136.5,16,.5,1.0,-.05);
const N=P.length/4;
const frag=`precision highp float;uniform vec2 R;uniform mat3 M;uniform vec4 P[${N}];uniform sampler2D T;
vec3 env(vec3 d){d=M*d;vec2 u=vec2(d.x*.5+.5,.5-d.y*.5);vec3 c=texture2D(T,u).rgb;c=c*c*c*2.6;
 c+=vec3(9.,8.6,7.6)*smoothstep(.90,.97,dot(d,normalize(vec3(-.55,.7,.6))));
 c+=vec3(5.,3.6,1.6)*smoothstep(.93,.98,dot(d,normalize(vec3(.75,.25,.6))));
 c+=vec3(.25,.45,1.1)*smoothstep(.6,1.,d.z)*.5;return c;}
void main(){vec2 p=(gl_FragCoord.xy*2.-R)/R.y*1.08;p.y-=.27;vec3 ro=vec3(p*.93,4.)*M,rd=normalize(vec3(p*.07,-4.))*M;
 float a=-1e5,b=1e5;vec3 n=vec3(0.);
 for(int i=0;i<${N};i++){float k=dot(P[i].xyz,rd),t=(P[i].w-dot(P[i].xyz,ro))/k;if(k<0.){if(t>a){a=t;n=P[i].xyz;}}else b=min(b,t);}
 float cover=smoothstep(0.,.02,b-a);if(b<=a){gl_FragColor=vec4(0.);return;}
 float f=pow(1.-max(0.,dot(-rd,n)),5.)*.92+.08;vec3 col=env(reflect(rd,n))*f*.9;
 vec3 o=ro+rd*a,d=refract(rd,n,1./1.77);float w=1.-f,len=0.;
 for(int j=0;j<7;j++){float e=1e5;vec3 m=n;
  for(int i=0;i<${N};i++){float k=dot(P[i].xyz,d);if(k>1e-4){float t=(P[i].w-dot(P[i].xyz,o))/k;if(t<e){e=t;m=P[i].xyz;}}}
  o+=d*e;len+=e;vec3 q=exp(-len*vec3(1.35,.92,.13));
  vec3 g=refract(d,-m,1.75);
  if(dot(g,g)>.01){float c=max(0.,dot(g,m)),r=.08+.92*pow(1.-c,5.);vec3 g2=refract(d,-m,1.81);if(dot(g2,g2)<.01)g2=g;
   vec3 l=vec3(env(g).r,env((g+g2)*.5).g,env(g2).b);col+=w*(1.-r)*q*l*vec3(.9,1.5,2.5);w*=r;}
  d=reflect(d,m);if(w<.02)break;}
 col+=w*exp(-len*vec3(1.35,.92,.13))*vec3(.05,.13,.55);
 col=mix(vec3(dot(col,vec3(.3,.5,.2))),col,1.25);col=max(col,0.)+vec3(.004,.012,.12);col=col/(1.+col*.30);col=pow(col,vec3(.4545));gl_FragColor=vec4(col*cover,cover);}`;
const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:false});
if(gl){const mk=(t,s)=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);return h},pr=gl.createProgram();
 gl.attachShader(pr,mk(gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'));const fs=mk(gl.FRAGMENT_SHADER,frag);gl.attachShader(pr,fs);gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))console.warn('Sapphire falls back to its picture',gl.getShaderInfoLog(fs));
 else{const u=n=>gl.getUniformLocation(pr,n),lane=new Image;
 lane.onload=()=>{gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'v');gl.vertexAttribPointer(gl.getAttribLocation(pr,'v'),2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,lane);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform4fv(u('P[0]'),new Float32Array(P));
  let yaw=-.42,pitch=-1.12,roll=.2,vy=0,spin=!still,drag=null,moved=0,seen=true,last=0,slow=0,scale=Math.min(Math.max(devicePixelRatio||1,1.5),1.75),raf=0;
  const size=()=>{const s=Math.max(64,Math.round(box.clientWidth*scale));if(cv.width!==s)cv.width=cv.height=s};
  const draw=()=>{size();const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);
   // columns of yaw * pitch * roll; roll is the stone turning on its own axis
   const Y=[cy,0,-sy,0,1,0,sy,0,cy],X=[1,0,0,0,cp,sp,0,-sp,cp],Z=[cr,sr,0,-sr,cr,0,0,0,1];
   const mul=(A,B)=>{const o=[];for(let c=0;c<3;c++)for(let r=0;r<3;r++)o.push(A[r]*B[c*3]+A[3+r]*B[c*3+1]+A[6+r]*B[c*3+2]);return o};
   gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u('R'),cv.width,cv.height);gl.uniformMatrix3fv(u('M'),false,mul(mul(Y,X),Z));gl.drawArrays(gl.TRIANGLES,0,3);box.classList.add('on')};
  const tick=t=>{raf=0;const dt=Math.min(60,t-last||16);last=t;if(spin&&!drag)roll+=dt*.00022,yaw=-.42+Math.sin(t*.00035)*.28;if(!drag&&Math.abs(vy)>.0004){roll+=vy;vy*=.95}
   draw();if(spin){slow=dt>34?slow+1:Math.max(0,slow-1);if(slow>12&&scale>.55){scale*=.75;slow=0}}wake()};
  const wake=()=>{if(!raf&&seen&&!document.hidden&&(spin||drag||Math.abs(vy)>.0004))raf=requestAnimationFrame(tick)};
  draw();wake();new ResizeObserver(draw).observe(box);new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=0;wake()}).observe(box);document.addEventListener('visibilitychange',()=>{last=0;wake()});
  box.onpointerdown=e=>{drag=[e.clientX,e.clientY];moved=0;box.setPointerCapture(e.pointerId);wake()};
  box.onpointermove=e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];drag=[e.clientX,e.clientY];moved+=Math.abs(x)+Math.abs(y);vy=x*.006;roll+=vy;pitch=Math.max(-1.5,Math.min(-.2,pitch+y*.005))};
  box.onpointerup=box.onpointercancel=()=>{drag=null;wake()};
  box.onclick=()=>{if(moved<6){spin=!spin;vy=0;box.setAttribute('aria-label',spin?'Turning sapphire. Press to stop it, drag to turn it':'Sapphire. Press to start it turning, drag to turn it');last=0;wake()}};
 };lane.src=window.LANE}}
}
