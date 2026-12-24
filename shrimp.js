// Desenho do camarão em canvas. Tudo é proporcional ao comprimento L.
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

function shrimp(c,x,y,L,o={}){
  o={curl:.25,cook:0,clear:0,head:true,shell:true,ant:1,t:0,rot:0,fade:1,eye:1,...o};
  const k=o.cook,P=o.shell?{d:mix('#5f7c79','#ea5a00',k),m:mix('#b4c6bc','#ff8f33',k),v:mix('#e8eee2','#ffdfc6',k),l:mix('#3f5956','#b03c00',k),g:mix('#b5826c','#f26a10',k)}
    :{d:mix('#aab6ae','#f58256',k),m:mix('#d9ded3','#ffc6a4',k),v:mix('#f2f2e9','#fff0e2',k),l:mix('#93a199','#e66a3d',k),g:mix('#b5826c','#f26a10',k)};
  const B=lerp(.55,5.3,o.curl),nc=16,na=60,pts=[];let px=0,py=0,a=-B*(o.head?.42:.5);
  const step=(len,n,b,w)=>{for(let i=0;i<=n;i++){pts.push({x:px,y:py,a,w:w(i/n)*L});if(i<n){a+=b/n;px+=Math.cos(a)*len*L/n;py+=Math.sin(a)*len*L/n}}};
  if(o.head)step(.33,nc,B*.13,t=>.05+.05*Math.sin(Math.min(1,t*1.15)*Math.PI/2));
  const A=pts.length;step(.5,na,B*.87,t=>lerp(o.head?.094:.09,.034,t**1.25)*(o.shell?1:.94));
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);
  const mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2;
  const at=(i,q)=>{const p=pts[clamp(Math.round(i),0,pts.length-1)];return[p.x+Math.sin(p.a)*p.w*q,p.y-Math.cos(p.a)*p.w*q]};
  c.save();c.translate(x,y);c.rotate(o.rot);c.translate(-mx,-my);c.lineCap=c.lineJoin='round';
  const al=o.fade*lerp(1,.5,o.clear);c.globalAlpha=al;
  const grad=(i,q0=1,q1=-1)=>{const g=c.createLinearGradient(...at(i,q0),...at(i,q1));g.addColorStop(0,P.d);g.addColorStop(.18,mix(P.d,P.m,.55));g.addColorStop(.52,P.m);g.addColorStop(1,P.v);return g};
  const leaf=(X,Y,an,len,wd,f)=>{c.save();c.translate(X,Y);c.rotate(an);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(len*.3,-wd,len*.85,-wd,len,0);c.bezierCurveTo(len*.85,wd*.8,len*.3,wd*.8,0,0);c.fillStyle=f;c.fill();c.restore()};
  // antenas
  if(o.head&&o.ant){const[fx,fy]=at(0,.2),s=Math.sin(o.t*1.3)*.04*L;c.strokeStyle=P.g;
    [[-.32,-.3,.25,-.42,1],[-.36,-.16,.1,-.36,.8]].forEach(([p,q,r,u,n],i)=>{const z=o.ant*n;c.lineWidth=L*.0065;c.beginPath();c.moveTo(fx,fy+i*L*.01);c.bezierCurveTo(fx+p*L*z,fy+.05*L,fx+(p-.05)*L*z,fy+q*L*z+s,fx+r*L*z,fy+u*L*z-s);c.stroke()})}
  // patas de caminhar
  if(o.head)for(let i=0;i<5;i++){const[X,Y]=at(4+i*2.7,-.8),h=pts[7].a,w=Math.sin(o.t*3+i)*.012*L,q=.17*L*(1-Math.abs(i-2)*.08);
    c.save();c.translate(X,Y);c.rotate(h+.12*i-.1);c.strokeStyle=i%2?P.g:mix(P.g,P.l,.25);c.lineWidth=L*.014;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-q*.55,q*.35,-q*.42+w,q*.66);c.stroke();c.lineWidth=L*.008;c.beginPath();c.moveTo(-q*.42+w,q*.66);c.quadraticCurveTo(-q*.42,q*.9,-q*.75+w*2,q);c.stroke();c.restore()}
  const S=na/6;
  // patas de nadar
  if(o.shell)for(let i=0;i<5;i++){const j=A+S*(i+.55),[X,Y]=at(j,-.85),p=pts[Math.round(j)],w=Math.sin(o.t*5-i*.8)*.28*(1-k);
    leaf(X,Y,p.a+Math.PI*.36+w,L*(.105-i*.009),L*.019,mix(P.g,P.v,.35));leaf(X,Y,p.a+Math.PI*.5+w,L*(.085-i*.008),L*.015,P.g)}
  // leque da cauda
  {const e=pts[pts.length-1],[X,Y]=at(pts.length-1,0),z=L*.155;for(const[an,l,w]of[[.5,.9,.2],[-.46,.9,.2],[.24,1,.19],[-.22,1,.19],[0,.86,.1]]){
    const g=c.createLinearGradient(X,Y,X+Math.cos(e.a+an)*z*l,Y+Math.sin(e.a+an)*z*l);g.addColorStop(0,P.m);g.addColorStop(.55,mix(P.m,P.g,.6));g.addColorStop(1,mix('#8d3f33','#cc4400',k));
    leaf(X,Y,e.a+an,z*l,z*w,g);c.strokeStyle=P.l;c.lineWidth=L*.0025;c.beginPath();c.moveTo(X,Y);c.lineTo(X+Math.cos(e.a+an)*z*l*.85,Y+Math.sin(e.a+an)*z*l*.85);c.stroke()}}
  // anéis do abdome, da cauda para a cabeça
  const r=rng(7);
  for(let s=5;s>=0;s--){const i0=A+s*S,i1=Math.min(pts.length-1,i0+S+(s<5?2:0)),im=(i0+i1)/2;
    const plate=()=>{c.beginPath();c.moveTo(...at(i0,1));for(let i=i0;i<=i1;i++)c.lineTo(...at(i,1+.05*Math.sin((i-i0)/(i1-i0)*Math.PI)));
      if(o.shell){c.quadraticCurveTo(...at(i1+1.6,0),...at(i1,-.75));c.quadraticCurveTo(...at(i1-1,-1.45),...at(im,-1.28));c.quadraticCurveTo(...at(i0,-1.3),...at(i0,-.8))}
      else{c.quadraticCurveTo(...at(i1+1,0),...at(i1,-1));for(let i=i1;i>=i0;i--)c.lineTo(...at(i,-1))}c.closePath()};
    plate();c.fillStyle=grad(im,1,-1.2);c.fill();
    c.save();plate();c.clip();
    const g=c.createLinearGradient(...at(i0,0),...at(i1,0));g.addColorStop(0,P.l+'66');g.addColorStop(.16,P.v+(o.shell?'88':'aa'));g.addColorStop(.6,P.m+'00');g.addColorStop(1,P.d+(o.shell?'cc':'77'));c.fillStyle=g;c.fillRect(-L,-L,3*L,3*L);
    if(o.shell&&L>90)for(let n=0;n<26;n++){const[X,Y]=at(i0+r()*(i1-i0),r()*1.7-.8);c.fillStyle=P.l+'55';c.beginPath();c.arc(X,Y,L*(.0012+r()*.002),0,7);c.fill()}
    c.restore();
    c.strokeStyle='#ffffff';c.globalAlpha=al*(o.shell?.65:.5);c.lineWidth=L*.009;c.beginPath();for(let i=i0+2;i<=i1-2.5;i++)c.lineTo(...at(i,.62));c.stroke();c.globalAlpha=al;
    if(o.shell){c.strokeStyle=P.l;c.lineWidth=L*.003;plate();c.stroke()}}
  // intestino visível nos jovens
  if(o.clear>.05){c.globalAlpha=o.fade*o.clear*.8;c.strokeStyle='#4b3a22';c.lineWidth=L*.012;c.beginPath();for(let i=A-6;i<pts.length-4;i++)c.lineTo(...at(i,.45));c.stroke();c.globalAlpha=al}
  if(o.head){
    // rostro (serra)
    const h=pts[0].a,[X,Y]=at(0,1);c.save();c.translate(X,Y);c.rotate(h);c.fillStyle=P.d;c.beginPath();c.moveTo(L*.1,-L*.03);for(let i=0;i<6;i++){const q=.06-i*.033;c.lineTo(q*L,-L*(.034-i*.001));c.lineTo((q-.006)*L,-L*(.022-i*.0005))}c.lineTo(-L*.17,-L*.03);c.quadraticCurveTo(-L*.07,L*.002,L*.02,L*.03);c.closePath();c.fill();c.restore();
    // escama e antênulas
    const face=f=>{c.save();c.translate(pts[0].x,pts[0].y);c.rotate(h);f();c.restore()};
    face(()=>{leaf(L*.04,L*.022,Math.PI-.06,L*.17,L*.022,mix(P.m,P.g,.45));c.strokeStyle=P.g;c.lineWidth=L*.006;for(const d of[-.05,.02]){c.beginPath();c.moveTo(0,L*.012);c.quadraticCurveTo(-L*.12,d*L,-L*.24,d*L*1.8+Math.sin(o.t*2+d*30)*L*.012);c.stroke()}});
    const car=()=>{c.beginPath();c.moveTo(...at(0,1));for(let i=0;i<=nc;i++)c.lineTo(...at(i,1.04));c.quadraticCurveTo(...at(A+3.5,.1),...at(nc,-.9));c.quadraticCurveTo(...at(nc-3,-1.28),...at(8,-1.1));c.quadraticCurveTo(...at(2,-1.05),...at(0,-.7));c.quadraticCurveTo(at(0,0)[0]-L*.02,at(0,0)[1],...at(0,1));c.closePath()};
    car();c.fillStyle=grad(9,1.05,-1.2);c.fill();c.save();car();c.clip();
    const[u,v]=at(9,.25),g=c.createRadialGradient(u,v,0,u,v,L*.11);g.addColorStop(0,mix('#7a4a2c','#d43a12',k)+'99');g.addColorStop(1,mix('#7a4a2c','#d43a12',k)+'00');c.fillStyle=g;c.fillRect(-L,-L,3*L,3*L);
    if(L>90)for(let n=0;n<90;n++){const[X,Y]=at(r()*nc,r()*1.9-.9);c.fillStyle=P.l+'55';c.beginPath();c.arc(X,Y,L*(.0012+r()*.0024),0,7);c.fill()}
    c.strokeStyle=P.l;c.lineWidth=L*.004;c.globalAlpha=al*.55;c.beginPath();c.moveTo(...at(4,.35));c.quadraticCurveTo(...at(8,-.3),...at(13,-.25));c.stroke();c.beginPath();c.moveTo(...at(3,-.55));c.quadraticCurveTo(...at(9,-.85),...at(15,-.6));c.stroke();c.globalAlpha=al;c.restore();
    c.strokeStyle=P.l;c.lineWidth=L*.003;car();c.stroke();
    c.strokeStyle='#fff';c.globalAlpha=al*.7;c.lineWidth=L*.011;c.beginPath();for(let i=4;i<=13;i++)c.lineTo(...at(i,.66));c.stroke();
    c.globalAlpha=o.fade;face(()=>{const er=L*.021*o.eye,E=-L*.012,F=-L*.012;c.strokeStyle=P.g;c.lineWidth=er*.9;c.beginPath();c.moveTo(L*.025,F);c.lineTo(E,F);c.stroke();c.fillStyle='#160d10';c.beginPath();c.arc(E,F,er,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(E-er*.3,F-er*.35,er*.28,0,7);c.fill()});
  }
  c.restore();
}
// Náuplio: corpo em gota, três pares de apêndices
function nauplius(c,x,y,R,t,f){c.save();c.translate(x,y);c.rotate(-.4+Math.sin(t)*.06);c.globalAlpha=f;c.lineCap='round';
  for(const s of[-1,1])[[-.55,-.75,1.15],[-.2,-.25,1.3],[.12,.2,1]].forEach(([yy,an,l],i)=>{const a=an+Math.sin(t*4+i)*.14,ex=s*(.5+Math.cos(a)*l)*R,ey=(yy+Math.sin(a)*l)*R;
    c.strokeStyle='#e6b478';c.lineWidth=R*.15;c.beginPath();c.moveTo(s*.4*R,yy*R);c.quadraticCurveTo(s*.9*R,(yy-.1)*R,ex,ey);c.stroke();c.lineWidth=R*.022;c.strokeStyle='#fff3d2';
    for(let j=0;j<6;j++){const b=a-.65+j*.26;c.beginPath();c.moveTo(ex,ey);c.lineTo(ex+s*Math.cos(b)*R*.75,ey+Math.sin(b)*R*.75);c.stroke()}});
  for(const s of[-1,1]){c.lineWidth=R*.04;c.beginPath();c.moveTo(s*.1*R,1.1*R);c.lineTo(s*.25*R,1.75*R);c.stroke()}
  const g=c.createRadialGradient(-.25*R,-.4*R,0,0,0,1.4*R);g.addColorStop(0,'#fff6da');g.addColorStop(.5,'#f3c988');g.addColorStop(1,'#c98343');c.fillStyle=g;c.beginPath();c.moveTo(0,-R);c.bezierCurveTo(R*.95,-R,R*.85,.3*R,0,1.25*R);c.bezierCurveTo(-R*.85,.3*R,-R*.95,-R,0,-R);c.fill();
  c.fillStyle='#d99a55';c.globalAlpha=f*.6;for(const[a,b,r]of[[.2,.1,.2],[-.2,.3,.16],[.05,.6,.13],[-.3,-.1,.13]]){c.beginPath();c.arc(a*R,b*R,r*R,0,7);c.fill()}c.globalAlpha=f;c.fillStyle='#8e1f16';c.beginPath();c.arc(0,-.62*R,.11*R,0,7);c.fill();c.restore()}
// Zoea: carapaça em capuz, abdome fino, cauda bifurcada
function zoea(c,x,y,R,t,f){c.save();c.translate(x,y);c.rotate(-1.1+Math.sin(t)*.05);c.translate(0,-R*.5);c.globalAlpha=f;c.lineCap='round';
  for(const s of[-1,1])for(let i=0;i<4;i++){const yy=(-.7+i*.36)*R,q=Math.sin(t*5+i)*.12*R,X=s*(1.45-i*.1)*R,Y=yy+(-.35+i*.2)*R+q;c.strokeStyle='#dcc08a';c.lineWidth=R*.08;c.beginPath();c.moveTo(s*.4*R,yy);c.lineTo(X,Y);c.stroke();c.strokeStyle='#fff3d2';c.lineWidth=R*.018;for(let j=0;j<5;j++){c.beginPath();c.moveTo(X,Y);c.lineTo(X+s*R*(.4-Math.abs(j-2)*.06),Y+(j-2)*.13*R);c.stroke()}}
  for(let i=6;i>=0;i--){c.fillStyle=i%2?'#e8c78c':'#f6e0b0';c.beginPath();c.ellipse(Math.sin(t*2+i*.4)*.03*i*R,(.75+i*.3)*R,(.27-i*.018)*R,.2*R,0,0,7);c.fill()}
  for(const s of[-1,1]){c.strokeStyle='#e8c78c';c.lineWidth=R*.12;c.beginPath();c.moveTo(0,2.65*R);c.lineTo(s*.28*R,3*R);c.stroke();c.strokeStyle='#fff3d2';c.lineWidth=R*.02;for(let j=0;j<5;j++){c.beginPath();c.moveTo(s*.28*R,3*R);c.lineTo(s*(.1+j*.17)*R,3.6*R-j*.06*R);c.stroke()}}
  const g=c.createRadialGradient(-.25*R,-.5*R,0,0,0,1.2*R);g.addColorStop(0,'#fff8e2');g.addColorStop(.6,'#f0d49a');g.addColorStop(1,'#bd8a48');c.fillStyle=g;c.beginPath();c.moveTo(0,-1.1*R);c.bezierCurveTo(.95*R,-1*R,.9*R,.5*R,.5*R,.75*R);c.quadraticCurveTo(0,.5*R,-.5*R,.75*R);c.bezierCurveTo(-.9*R,.5*R,-.95*R,-1*R,0,-1.1*R);c.fill();
  c.strokeStyle='#6d8f3c';c.lineWidth=R*.12;c.beginPath();c.moveTo(0,-.2*R);c.lineTo(0,2.2*R);c.stroke();
  for(const s of[-1,1]){c.fillStyle='#1a1014';c.beginPath();c.arc(s*.34*R,-.72*R,.13*R,0,7);c.fill()}c.restore()}
function lime(c,x,y,R,a){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#0b2a3026';c.beginPath();c.ellipse(R*.08,R*.12,R,R,0,0,7);c.fill();c.fillStyle='#4f9a2f';c.beginPath();c.arc(0,0,R,0,7);c.fill();c.fillStyle='#f3f8cf';c.beginPath();c.arc(0,0,R*.92,0,7);c.fill();
  for(let i=0;i<9;i++){c.save();c.rotate(i*Math.PI*2/9);const g=c.createRadialGradient(0,0,0,0,0,R*.85);g.addColorStop(0,'#e6f3a0');g.addColorStop(1,'#a9d04e');c.fillStyle=g;c.beginPath();c.moveTo(R*.07,0);c.lineTo(R*.76,-R*.22);c.quadraticCurveTo(R*.9,0,R*.76,R*.22);c.closePath();c.fill();c.strokeStyle='#ffffff99';c.lineWidth=R*.015;c.beginPath();c.moveTo(R*.3,-R*.03);c.lineTo(R*.66,-R*.1);c.moveTo(R*.36,R*.04);c.lineTo(R*.68,R*.08);c.stroke();c.restore()}c.restore()}
