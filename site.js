{
// ===== Dados da empresa =====
const WHATSAPP='558520284444';
const MIN={pl:[100,'milheiros',50],juv:[20,'milheiros',10],kg:[100,'kg',20]}; // mínimo, unidade, passo
// ============================
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],nf=(n,d=0)=>n.toLocaleString('pt-BR',{maximumFractionDigits:d});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,m=>`&#${m.charCodeAt(0)};`),smooth=t=>t*t*(3-2*t);
const fit=cv=>{const d=Math.min(1.75,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,W=Math.round(w*d),H=Math.round(h*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return[c,w,h]};

// Ondas animadas entre as seções: a da frente tem a cor da próxima seção
const wv=(col,amp,y)=>`<svg viewBox="0 0 2400 100" preserveAspectRatio="none"><path fill="${col}" d="M0 ${y}${[0,1,2,3].map(i=>`Q${i*600+150} ${y-amp} ${i*600+300} ${y}T${i*600+600} ${y}`).join('')}V101H0z"/></svg>`;
const WC={navy:['#22b1ec','#ff7a0a','#0a2472'],or:['#22b1ec','#ffffff','#ff7a0a'],bg:['#22b1ec','#0a2472','var(--bg)'],sky:['#ff7a0a','#0a2472','#22b1ec']};
all('[data-wave]').forEach(s=>{const c=WC[s.dataset.wave];s.insertAdjacentHTML('beforeend',`<div class="wave" aria-hidden="true">${wv(c[0],46,38)+wv(c[1],38,52)+wv(c[2],42,66)}</div>`)});

$('loja').insertAdjacentHTML('afterbegin',`<div class="wave up" aria-hidden="true">${wv(WC.bg[0],46,38)+wv('#ff7a0a',38,52)+wv('var(--bg)',42,66)}</div>`);

const scenes=[];
const io=new IntersectionObserver(es=>es.forEach(e=>{const s=scenes.find(s=>s.cv===e.target);s.on=e.isIntersecting;if(s.on)s.draw(performance.now()/1000)}));
const scene=(id,fn)=>{const cv=$(id),s={cv,live:true,on:false,draw:t=>{if(cv.clientWidth)fn(...fit(cv),t)}};scenes.push(s);io.observe(cv);return s};

// ---------- Mergulho guiado pelo scroll ----------
const ST=[
['Náuplio','Sai do ovo no laboratório e nada em direção à luz, vivendo da própria reserva. Tudo começa com matrizes bem cuidadas.','Tamanho','0,5 mm','Alimento','Reserva do ovo',1],
['Zoea','Abre os olhos e começa a filtrar algas. É a fase mais delicada, com água, luz e temperatura vigiadas.','Tamanho','1 a 2,5 mm','Alimento','Microalgas',3],
['Mysis','O corpo já lembra um camarão. Nada de cabeça para baixo e caça os primeiros crustáceos.','Tamanho','3 a 4,5 mm','Alimento','Algas e artêmia',7],
['Pós-larva','Pronta para deixar o laboratório. É aqui que começa o ciclo de quem cria.','Tamanho','Cerca de 1 cm','Vai para','Berçário ou viveiro',20,'pl','Comprar pós-larvas'],
['Juvenil','Sai do berçário mais resistente e ocupa o viveiro por menos tempo.','Tamanho','5 cm e 1 g','Vai para','Engorda',45,'juv','Comprar juvenis'],
['Engorda','Troca de casca e ganha peso toda semana. Oxigênio e água boa decidem o resultado da safra.','Tamanho','12 cm e 12 g','Alimento','Ração e viveiro',100],
['Despesca','Da rede direto para a água com gelo. O frio imediato segura a textura que o seu cliente procura.','Peso','10 a 25 g','Vai para','Peixarias e redes',120,'whole','Escolher para revenda'],
['No ponto','O cinza vira laranja, a carne fica firme e suculenta. É por isso que o cliente volta.','No fogo','2 a 3 minutos','Vai bem com','Alho e limão',121,'cooked','Ver cozido na loja']];
$('phs').innerHTML=ST.map(s=>`<article class="ph"><h2>${s[0]}</h2><p>${s[1]}</p><dl><div><dt>${s[2]}</dt><dd>${s[3]}</dd></div><div><dt>${s[4]}</dt><dd>${s[5]}</dd></div></dl>${s[7]?`<button class="btn" data-buy="${s[7]}">${s[8]}</button>`:''}</article>`).join('');
$('dots').innerHTML=ST.map((s,i)=>`<button data-i="${i}" aria-label="${s[0]}">${s[0]}</button>`).join('');
const phs=all('.ph'),dots=[...$('dots').children],hero=$('topo'),trip=$('trip');
const unit=()=>(trip.offsetHeight-$('sea').clientHeight)/8.55;
const goal=()=>{const raw=clamp((72-trip.getBoundingClientRect().top)/unit(),0,8),i=Math.floor(raw),f=raw-i;return i-1+smooth(i?clamp((f-.28)/.62):clamp((f-.04)/.8))};
let v=goal(),mx=0,my=0,tx=0,ty=0,bub=[];
const BG=[['#1fa3d6','#0b4f9c'],['#22a7bd','#0b5f86'],['#1c9cba','#0a5286'],['#1690cc','#0a4196'],['#117fc4','#083485'],['#0e6cb5','#062a6b'],['#d9eef7','#8fc3dd'],['#1450b8','#0a2472']];
const SH={2:[.66,.17,0,.9,1.7],3:[.68,.12,0,.8,1.4],4:[.78,.15,0,.4,1.15],5:[.9,.14,0,.05,1],6:[.9,.12,0,0,1],7:[1,.6,1,0,1]};
const cache={};const ice=(c,w,h)=>{const k=w+'x'+h,m=cache[k]||(cache[k]=(()=>{const o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d'),r=rng(31);g.fillStyle='#cfe8f3';g.fillRect(0,0,w,h);for(let n=0;n<Math.min(900,w*h/650);n++){const X=r()*w,Y=r()*h,z=10+r()*20,a=r()*6;g.fillStyle=['#ffffffcc','#eaf6fccc','#a5cfe288','#d9eef7cc'][n%4];g.beginPath();for(let q=0;q<5;q++){const b=a+q*1.257,d=z*(.6+r()*.5);g.lineTo(X+Math.cos(b)*d,Y+Math.sin(b)*d)}g.closePath();g.fill()}return o})());c.drawImage(m,0,0,w,h)};
const surf=(c,w,h,y,amp,len,ph,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+12;x+=12)c.lineTo(x,y+Math.sin(x/len+ph)*amp+Math.sin(x/len*.43-ph*.7)*amp*.6);c.lineTo(w,h);c.fill()};
scene('sea',(c,w,h,t)=>{const wide=w>760,g0=Math.max(0,v),i=Math.floor(g0),j=Math.min(7,i+1),q=g0-i,dive=clamp(v+1),X=(wide?w*.69:w*.5)-mx*14,Y=wide?h*.44:h*.23,s=wide?Math.min(w*.56,h*1.05):Math.min(w*.95,h*.62);
  // céu
  c.fillStyle='#22b1ec';c.fillRect(0,0,w,h);
  const y0=lerp(h*(wide?.85:.86),-90,smooth(dive));
  if(dive<1){c.fillStyle='#ffffff38';c.beginPath();c.arc(X,h*(wide?.42:.66),s*.44,0,7);c.fill();c.fillStyle='#ffffff30';c.beginPath();c.arc(X,h*(wide?.42:.66),s*.33,0,7);c.fill();surf(c,w,h,y0-34,16,150,t*.5,'#ffffff');surf(c,w,h,y0-20,18,190,-t*.6+1,'#ff7a0a')}
  // água
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,mix(BG[i][0],BG[j][0],q));g.addColorStop(1,mix(BG[i][1],BG[j][1],q));
  surf(c,w,h,y0,16,170,t*.8,g);
  const wet=clamp(6-g0)*smooth(dive),r=rng(5);
  if(wet>.02){for(let n=0;n<6;n++){c.fillStyle=`rgba(255,255,255,${.06*wet})`;const a=w*(n*.2-.1)+Math.sin(t*.3+n)*18+mx*20;c.beginPath();c.moveTo(a,y0);c.lineTo(a+w*.07,y0);c.lineTo(a+w*.3,h);c.lineTo(a+w*.1,h);c.fill()}
    for(let n=0;n<70;n++){const z=1+r()*3,x=(r()*w+t*(4+r()*8)+mx*z*8+w)%w,y=((r()*h*1.4-v*h*.35*z/3)%h+h)%h;if(y<y0)continue;c.fillStyle=n%3&&g0<2.6?`rgba(190,235,120,${.5*wet})`:`rgba(255,255,255,${.4*wet})`;c.beginPath();c.arc(x,y+Math.sin(t+n)*5,z,0,7);c.fill()}
    // cardume ao fundo na engorda
    const sc=clamp(1-Math.abs(g0-4.7)/1.1)*wet;if(sc>.02)for(let n=0;n<6;n++){const L=s*(.16+r()*.12);shrimp(c,w+L-((r()*(w+L*2)+t*(14+r()*14))%(w+L*2)),h*(.12+r()*.62),L,{clear:.6,curl:.12,t:t+n,ant:.4,fade:sc*.6})}
    const mud=clamp(g0-3.5)*wet;if(mud>.02){c.globalAlpha=mud;surf(c,w,h,h*.9,14,220,1,'#0b2550');surf(c,w,h,h*.95,10,140,3,'#071a3e');c.globalAlpha=1}}
  const cold=clamp(1-Math.abs(g0-6));if(cold){c.globalAlpha=cold;ice(c,Math.round(w),Math.round(h));c.globalAlpha=1}
  const hot=clamp(g0-6);if(hot){c.globalAlpha=hot;const R=s*.5*lerp(.8,1,smooth(hot));c.fillStyle='#061a55';c.beginPath();c.arc(X+R*.03,Y+R*.07,R,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(X,Y,R,0,7);c.fill();c.strokeStyle='#d5e6f5';c.lineWidth=R*.02;c.beginPath();c.arc(X,Y,R*.78,0,7);c.stroke();lime(c,X+R*.62,Y+R*.5,R*.24,.4+hot);lime(c,X-R*.7,Y-R*.52,R*.17,1-hot);c.globalAlpha=1}
  // bolhas do cursor
  bub=bub.filter(b=>(b.y-=b.r*.35,b.x+=Math.sin(t*4+b.r)*.5,b.l-=.012)>0);for(const b of bub){c.strokeStyle=`rgba(255,255,255,${b.l*.8})`;c.lineWidth=1.5;c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.stroke()}
  // o salto e o mergulho da capa
  if(dive<1){const d=smooth(dive),L=s*lerp(1,.5,d),x=X-d*w*.05,y=lerp(h*(wide?.45:.7),h*.62,d)+Math.sin(t*1.2)*8;shrimp(c,x,y,L,{curl:lerp(.55,.2,d),cook:1,rot:-.1-d*.9+my*.05,t:t*1.2,ant:.75,fade:clamp((1-dive)*2.4)});
    c.globalAlpha=clamp(1-d*2.2);surf(c,w,h,y0+h*.05,14,130,-t*.9+2,'#1450b8cc');surf(c,w,h,y0+h*.1,12,180,t*.7,'#0a2472');c.globalAlpha=1;
    for(let n=0;n<26;n++){const a=-Math.PI*r(),k=(.35+r()*.5)*s*(.5+d),bob=Math.sin(t*1.5+n)*6;c.fillStyle=`rgba(255,255,255,${clamp(1-dive*1.4)*.9})`;c.beginPath();c.ellipse(X+Math.cos(a)*k*.9,y0-10+Math.sin(a)*k*.55+bob,2+r()*4,3+r()*6,Math.cos(a)*.6,0,7);c.fill()}}
  const f=clamp((dive-.6)/.4),yy=Y+Math.sin(t*1.1)*7*wet+my*10,larva=(n,a)=>{if(a>.02)n?zoea(c,X,yy,s*.13*lerp(.6,1,a),t,a):nauplius(c,X,yy,s*.18*lerp(.6,1,a),t,a)};
  if(i<2&&f){larva(i,(1-q)*f);if(j<2)larva(j,q)}
  if(g0>1){const a=SH[Math.max(2,i)],b=SH[Math.max(2,j)],m=n=>lerp(a[n],b[n],q);shrimp(c,X,yy,s*m(0)*lerp(.6,1,clamp(g0-1))*(g0>6?lerp(1,.74,g0-6):1),{curl:m(1),cook:m(2),clear:m(3),eye:m(4),ant:.6,t:still?0:t*Math.max(.12,wet),fade:clamp(g0-1),rot:g0<3?-.95*(3-g0)+my*.05:my*.05})}
});
let last=9;
const panels=()=>{const o=clamp(1-(v+1)*3);hero.style.opacity=o;hero.style.visibility=o?'visible':'hidden';hero.style.transform=`translateY(${-(v+1)*160}px)`;
  phs.forEach((p,i)=>{const d=i-v,a=clamp(1.35-Math.abs(d)*3.2);p.style.opacity=a;p.style.visibility=a?'visible':'hidden';p.style.transform=`translateY(${d*150}px) scale(${1-Math.abs(d)*.08})`});
  $('rail').style.opacity=clamp((v+.6)*2.5);$('rail').style.visibility=v>-.6?'visible':'hidden';
  const k=clamp(v,0,7),i=Math.floor(k),n=Math.min(7,i+1);$('day').textContent='Dia '+Math.min(120,Math.round(lerp(ST[i][6],ST[n][6],k-i)));
  const on=Math.round(k);dots.forEach((b,x)=>{b.style.setProperty('--f',clamp(k-x+1)*100+'%');b.classList.toggle('on',x===on);b.setAttribute('aria-current',x===on)})};
const goto=i=>scrollTo({top:trip.offsetTop-72+unit()*(i+1.12)+(innerWidth<=760?8:0)});
$('dots').onclick=e=>{const b=e.target.closest('button');if(b)goto(+b.dataset.i)};
const dive=document.querySelector('.dive');dive.onpointermove=e=>{const r=dive.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;if(!still&&v>-.2&&v<5.5&&bub.length<60)bub.push({x:e.clientX-r.left,y:e.clientY-r.top,r:2+Math.random()*7,l:1})};
const scrolls=()=>{const m=document.documentElement;$('fill').style.transform=`scaleX(${scrollY/(m.scrollHeight-innerHeight)})`;const r=$('road').getBoundingClientRect();$('road').style.setProperty('--p',smooth(clamp((innerHeight*.92-r.top)/(innerHeight*.62))))};
addEventListener('scroll',scrolls,{passive:true});scrolls();
const loop=ms=>{const t=still?0:ms/1000,g=goal();const p=v;v=still||Math.abs(g-v)<.002?g:v+(g-v)*.16;mx+=(tx-mx)*.06;my+=(ty-my)*.06;if(p!==v||last===9){panels();last=0}
  for(const s of scenes)if(s.on&&(still?s.cv.id==='sea'&&p!==v:s.live))s.draw(t);requestAnimationFrame(loop)};

// ---------- Loja ----------
const FM={whole:['Inteiro',1],headless:['Sem cabeça',.65],peeled:['Descascado',.55],cooked:['Cozido e descascado',.44]};
const SZ=[['100/120',110,'Giro rápido: bom para porções, recheios e promoções.'],['80/100',90,'O tamanho do dia a dia: moquecas, massas e estrogonofe.'],['60/80',70,'Para quem vende espeto, grelhado e empanado.'],['40/60',50,'Vitrine de peixaria e cardápio de restaurante.'],['30/40',35,'Peça de destaque, para vender por unidade ou bandeja especial.']];
let fmt='whole',size=1,who='revenda',t0=0,sk='',sp;
const rule=k=>MIN[k]||MIN.kg;
const tray=scene('tray',(c,w,h,t)=>{ice(c,Math.round(w),Math.round(h));const full=fmt==='whole',L=h*.34*Math.cbrt(1000/SZ[size][1]/12),B=L*1.6,d=Math.min(1.75,devicePixelRatio||1),key=[fmt,L].join();
  if(sk!==key){sk=key;const a=document.createElement('canvas');a.width=a.height=Math.ceil(B*d);const s=a.getContext('2d');s.scale(d,d);shrimp(s,B/2,B/2,L,{whole:{curl:.13,ant:.3},headless:{curl:.2,head:false},peeled:{curl:.4,head:false,shell:false},cooked:{curl:.6,head:false,shell:false,cook:1}}[fmt]);
    sp=document.createElement('canvas');sp.width=sp.height=a.width;const g=sp.getContext('2d');g.shadowColor='#0a247266';g.shadowBlur=L*.05*d;g.shadowOffsetY=L*.03*d;g.drawImage(a,0,0)}
  const el=still?9:performance.now()/1000-t0;tray.live=el<1.6;
  const r=rng(9),dx=L*(full?.95:.5),dy=L*(full?.3:.36);let row=0;for(let y=L*.12;y<h+L*.1;y+=dy,row++)for(let x=-L*.1+(row%2)*dx/2;x<w+L*.4;x+=dx){const a=r(),b=r(),z=r(),k=clamp((el-(x/w+y/h)*.4)/.45),e=1-(1-k)**3;c.save();c.globalAlpha=e;c.translate(x+(a-.5)*L*.05,y+(b-.5)*L*.05-(1-e)*90);c.rotate((full?-.12:-.2)+(z-.5)*(full?.2:.9)+(1-e)*.6);c.drawImage(sp,-B/2,-B/2,B,B);c.restore()}});
const stand=()=>{$('fmt').innerHTML=Object.entries(FM).map(([k,f])=>`<button data-k="${k}" aria-pressed="${k===fmt}">${f[0]}</button>`).join('');$('siz').innerHTML=SZ.map((s,i)=>`<button data-k="${i}" aria-pressed="${i===size}">${s[0]}</button>`).join('');
  const[a,b]=SZ[size][0].split('/').map(Number);$('big').innerHTML=`<div><b>${nf(1000/b,1)} a ${nf(1000/a,1)} g</b><span>peso de cada animal inteiro</span></div><div><b>cerca de ${nf(Math.round(SZ[size][1]/FM[fmt][1]/5)*5)}</b><span>peças por kg neste formato</span></div>`;
  $('use').textContent=`${SZ[size][2]} A partir de ${MIN.kg[0]} kg.`;$('tray').setAttribute('aria-label',`Bandeja de camarão ${FM[fmt][0].toLowerCase()}, tamanho ${SZ[size][0]}, sobre gelo`);t0=performance.now()/1000;tray.live=true;if(still)tray.draw(0)};
const pick=(id,fn)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;fn(b.dataset.k);$(id).querySelector('[aria-pressed=true]').focus()};
pick('fmt',k=>{fmt=k;stand()});pick('siz',k=>{size=+k;stand()});
const path=k=>{who=k;for(const b of $('who').children)b.setAttribute('aria-pressed',b.dataset.k===k);for(const x of['revenda','cria']){$('p-'+x).hidden=x!==k;$('p-'+x).classList.toggle('pop',x===k)}if(k==='revenda')stand();msg()};
pick('who',path);
const stepper=(id,q,k,name)=>{const[m,u,s]=rule(k);return`<button type="button" data-d="${-s}" aria-label="Diminuir ${name}">−</button><input id="${id}" type="number" min="${m}" value="${+q}" inputmode="numeric" aria-label="Quantidade em ${u}, ${name}"><button type="button" data-d="${s}" aria-label="Aumentar ${name}">+</button><span>${u}</span>`};
const legal=(k,q)=>Math.max(rule(k)[0],Math.round(+q)||0);
all('[data-q]').forEach(b=>{const k=b.dataset.q;b.innerHTML=stepper('q-'+k,rule(k)[0],k,{pl:'pós-larvas',juv:'juvenis',kg:'camarão'}[k]);const i=b.querySelector('input');b.onclick=e=>{const d=e.target.dataset.d;if(d)i.value=legal(k,+i.value+ +d)};i.onchange=()=>i.value=legal(k,i.value)});
$('addc').onclick=()=>add(fmt,SZ[size][0],+$('q-kg').value);all('[data-add]').forEach(b=>b.onclick=()=>add(b.dataset.add,undefined,+$('q-'+b.dataset.add).value));
$('phs').onclick=e=>{const k=e.target.dataset?.buy;if(!k)return;if(FM[k]){fmt=k;path('revenda')}else path('cria');$('loja').scrollIntoView()};
const school=(id,n,L,o)=>scene(id,(c,w,h,t)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1fa3d6');g.addColorStop(1,'#0b4f9c');c.fillStyle=g;c.fillRect(0,0,w,h);const r=rng(n);for(let i=0;i<n;i++){const z=.7+r()*.6,sp=8+r()*12,X=w+90-((r()*(w+180)+t*sp)%(w+180)),Y=h*(.12+r()*.76)+Math.sin(t+i)*5;shrimp(c,X,Y,L*z,{...o,t:t+i,ant:.35,rot:(r()-.5)*.4})}});
school('pl',18,66,{clear:.7,curl:.1,eye:1.5});school('juv',7,165,{clear:.3,curl:.13,eye:1.15});

// ---------- Ponto ----------
const cook=()=>{const m=+$('min').value;return{m,cook:clamp(m/2.2),curl:m<2.2?lerp(.16,.56,m/2.2):m<3.4?lerp(.56,.64,(m-2.2)/1.2):lerp(.64,.97,clamp((m-3.4)/2))}};
let cs=cook();
const fry=scene('fry',(c,w,h,t)=>{const o=cook();for(const k in o)cs[k]=still?o[k]:cs[k]+(o[k]-cs[k])*.15;const R=Math.min(w,h)*.46,x=w*.45,y=h*.5;c.save();c.translate(x,y);c.rotate(-.5);c.fillStyle='#061a55';c.beginPath();c.roundRect(R*.9,-R*.11,R*.95,R*.22,R*.1);c.fill();c.restore();
  c.fillStyle='#b84e00';c.beginPath();c.arc(x+R*.04,y+R*.07,R,0,7);c.fill();c.fillStyle='#2b4693';c.beginPath();c.arc(x,y,R,0,7);c.fill();const g=c.createLinearGradient(x-R,y-R,x+R,y+R);g.addColorStop(0,'#071238');g.addColorStop(1,'#122a6e');c.fillStyle=g;c.beginPath();c.arc(x,y,R*.92,0,7);c.fill();c.fillStyle='#ffc24a44';c.beginPath();c.ellipse(x,y+R*.05,R*.76,R*.64,.2,0,7);c.fill();
  const r=rng(3);for(let i=0;i<40;i++){const a=r()*7,d=R*(.42+r()*.38),z=R*(.01+r()*.024)*(1+.4*Math.sin(t*7+i*2));c.strokeStyle='#ffe08a99';c.lineWidth=1.5;c.beginPath();c.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,Math.max(.5,z*clamp(cs.m+.3)),0,7);c.stroke()}
  for(let i=0;i<4;i++){const p=(t*.25+i/4)%1;c.strokeStyle=`rgba(255,255,255,${(1-p)*.22*clamp(cs.m)})`;c.lineWidth=R*.05;c.beginPath();for(let k=0;k<=12;k++)c.lineTo(x+(i-1.5)*R*.3+Math.sin(k*.45+t*2+i)*R*.035,y-R*.2-p*R*.35-k*R*.04);c.stroke()}
  shrimp(c,x,y,R*lerp(1.5,1.75,cs.cook),{curl:cs.curl,cook:cs.cook,head:false,shell:false,t})});
const say=()=>{const m=cook().m,s=m<1?['Cru','Translúcido, mole e quase reto. Deixe quieto na frigideira.']:m<2.2?['Quase lá','A cor sobe pelas bordas e o corpo começa a dobrar. Hora de virar.']:m<=3.4?['No ponto','Letra C, opaco e perolado, 63 °C no centro. Tire do fogo agora.']:m<4.6?['Passando','O C está fechando e a carne perde água.']:['Passou','Fechou em O: seco e borrachudo. Na próxima, tire antes.'];$('say').innerHTML=`<b>${s[0]}, ${Math.floor(m+1e-9)} min ${Math.round((m-Math.floor(m+1e-9))*60)} s</b>${s[1]}`;$('fry').setAttribute('aria-label','Camarão na frigideira: '+s[0]);if(still)fry.draw(0)};$('min').oninput=say;

// ---------- Cálculo ----------
const num=(id,hi=1e9)=>clamp(+$(id).value||0,0,hi);let need={},modo='direto';
const calc=()=>{const kg=need.kg=Math.ceil(num('ven')*num('sem'));$('kit').innerHTML=`<div class="bar"><div>Pedido para cobrir o período<b>${nf(kg)} kg</b></div><button class="sm" data-c="kg">Pôr na sacola</button></div>`+[['Se você comprar inteiro e limpar, sobram',.55],['Se comprar sem cabeça e descascar, sobram',.85],['Se comprar já descascado, sobram',1]].map(([l,y])=>`<div class="bar"><div>${l}<b>${nf(Math.round(kg*y))} kg limpos</b></div><i style="width:${y*100}%"></i></div>`).join('')+`<p class="note">Rendimento aproximado em carne crua. Vai para a sacola no formato e tamanho escolhidos na loja.</p>`;
  const B=modo==='berc',povo=num('ar')*num('de'),pls=B?povo/(num('sb',100)/100||1):povo,cap=num('vb')*num('db'),bio=povo*num('so',100)/100*num('pf')/1000;need.pl=Math.ceil(pls/1000-1e-9);
  const lotes=cap?Math.ceil(pls/cap-1e-9):0,row=(l,v,btn='')=>`<div class="bar"><div>${l}<b>${v}</b></div>${btn}</div>`;
  $('berc').hidden=!B;$('del').textContent=B?'Juvenis por m²':'Pós-larvas por m²';for(const b of $('modo').children)b.setAttribute('aria-pressed',b.dataset.k===modo);
  $('far').innerHTML=row(B?'Pós-larvas para o berçário':'Pós-larvas para povoar',nf(need.pl)+' milheiros','<button class="sm" data-c="pl">Pôr na sacola</button>')
    +(B?row('Juvenis que passam ao viveiro',nf(povo/1000,1)+' milheiros')+row(lotes===1?'Seu berçário dá conta em':'Seu berçário precisa de',cap?`${nf(lotes)} ${lotes===1?'lote':'lotes'}`:'Informe o volume')+(lotes>1?`<p class="note" style="margin:0 0 12px">Cabem ${nf(cap/1000,1)} milheiros por lote. Para povoar de uma vez, seriam necessários cerca de ${nf(Math.ceil(pls/num('db')))} m³.</p>`:''):'')
    +row('Despesca estimada',nf(bio)+' kg')+row('Produtividade no ciclo',nf(num('ar')?bio/num('ar')*10000:0)+' kg por hectare')};
const estr=()=>(modo==='berc'?`berçário de ${nf(num('vb'))} m³ e `:'')+`viveiro de ${nf(num('ar'))} m²`;
['ven','sem','vb','db','sb','ar','de','so','pf'].forEach(i=>$(i).addEventListener('input',()=>{calc();save()}));
pick('modo',k=>{modo=k;calc();save()});
$('calculo').onclick=e=>{const k=e.target.dataset?.c;if(k==='pl')add('pl',undefined,need.pl,estr());else if(k)add(fmt,SZ[size][0],need.kg)};

// ---------- Dúvidas ----------
const FAQ=[['O que quer dizer 80/100?','É o número de peças em um quilo de camarão inteiro. Em 80/100, cada animal pesa de 10 a 12,5 g. Quanto menor o número, maior o camarão.','Qual tamanho vocês indicam para o meu público?'],
['Fresco ou congelado para revender?','Fresco no gelo é para giro de poucos dias. Congelado permite estoque de meses e compra em volume.','Vocês têm fresco e congelado disponíveis agora?'],
['O camarão leva conservante?','O metabissulfito de sódio é comum na despesca para evitar manchas na casca. Quando usado, precisa constar no rótulo, porque pessoas sensíveis a sulfito podem reagir. Camarão também é alergênico.','O lote leva metabissulfito? Podem enviar a informação do rótulo?'],
['Como receber as pós-larvas?','Tenha em mãos a salinidade e a temperatura da sua água. Na chegada, iguale aos poucos a água do transporte à do viveiro, nas horas mais frescas do dia.','Como faço a aclimatação das pós-larvas na salinidade do meu viveiro?'],
['Como funcionam preço e pagamento?','O preço varia com safra, tamanho e volume. Valor, frete e forma de pagamento vêm na cotação.','Quais são os preços e as formas de pagamento para empresa?']];
$('faq').innerHTML=FAQ.map((f,i)=>`<details class="rv"${i?'':' open'}><summary>${f[0]}</summary><p>${f[1]}</p><button class="sm" data-f="${i}">Perguntar: “${f[2]}”</button></details>`).join('');
const ask=t=>{if(!qs.includes(t))qs.push(t);list();bump('Dúvida na sacola')};
$('faq').onclick=e=>{const i=e.target.dataset?.f;if(i)ask(FAQ[i][2])};
$('ask').onsubmit=e=>{e.preventDefault();const t=$('q').value.trim();if(!t)return $('q').focus();$('q').value='';ask(t)};

// ---------- Sacola (guardada neste navegador) ----------
let items=[],qs=[];const F=['nome','emp','cnpj','cid','dat','obs','q','ven','sem','vb','db','sb','ar','de','so','pf'],KEY='muda-pedido-1';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({items,qs,who,modo,f:Object.fromEntries(F.map(i=>[i,$(i).value]))}))}catch{}};
const nameOf=k=>({pl:'Pós-larva PL10 a PL12',juv:'Juvenil de 1 g'}[k]||'Camarão '+FM[k][0].toLowerCase()),full=i=>nameOf(i.k)+(i.z?' '+i.z:'');
try{const d=JSON.parse(localStorage.getItem(KEY));if(d){items=(d.items||[]).filter(i=>(i.k==='pl'||i.k==='juv'||FM[i.k])&&i.q>0);qs=(d.qs||[]).map(String);if(d.who==='cria')who='cria';if(d.modo==='berc')modo='berc';F.forEach(i=>{if(d.f?.[i]!=null)$(i).value=d.f[i]})}}catch{}
let tm;const bump=s=>{$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(tm);tm=setTimeout(()=>$('toast').classList.remove('on'),3000);if(!still)$('n').animate([{transform:'scale(1)'},{transform:'scale(1.9)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'})};
function add(k,z,q,e){const n=legal(k,q),h=items.find(i=>i.k===k&&i.z===z);if(h){h.q+=n;if(e)h.e=e}else items.push({k,z,q:n,e});list();bump(`${full({k,z})}: ${nf((h||{q:n}).q)} ${rule(k)[1]} na sacola`)}
const list=()=>{$('n').textContent=items.length+qs.length;
  $('list').innerHTML=items.length?items.map((i,n)=>`<div class="item"><b>${esc(full(i))}</b>${i.e?`<small>Para ${esc(i.e)}</small>`:''}<div class="row"><span class="qty" data-n="${n}">${stepper('i'+n,i.q,i.k,esc(full(i)))}</span><button class="sm" data-x="${n}">Tirar</button></div></div>`).join(''):'<p class="note" style="margin:0 0 12px">Nenhum produto ainda.</p><button class="sm" data-shop>Ir para a loja</button>';
  $('qs').innerHTML=qs.length?qs.map((q,n)=>`<div class="item"><span style="overflow-wrap:anywhere">${esc(q)}</span><div><button class="sm" data-y="${n}">Tirar</button></div></div>`).join(''):'<p class="note" style="margin:0">Nenhuma dúvida anotada.</p>';msg()};
const perfil=()=>{const vivo=items.some(i=>!FM[i.k]),carne=items.some(i=>FM[i.k]);return vivo&&carne?'crio e revendo camarão':vivo||(!carne&&who==='cria')?'crio camarão':'revendo camarão'};
const text=()=>{const g=i=>$(i).value.trim(),d=g('dat').split('-').reverse().join('/'),L=['Olá, Acqua Marinne! Vim pelo site e quero '+(items.length?'fazer um pedido.':'tirar uma dúvida.')];
  if(items.length)L.push('','*O que eu quero*',...items.map(i=>`• ${full(i)}: ${nf(i.q)} ${rule(i.k)[1]}${i.e?` (para ${i.e})`:''}`));if(qs.length)L.push('','*Minhas dúvidas*',...qs.map(q=>'• '+q));
  L.push('','*Minha empresa*',...[['Perfil',perfil()],['Nome',g('nome')],['Empresa',g('emp')],['CNPJ',g('cnpj')],['Cidade',g('cid')],['Entrega desejada',d],['Observações',g('obs')]].filter(x=>x[1]).map(x=>x.join(': ')),'','Pedido montado no site da Acqua Marinne');return L.join('\n')};
const msg=()=>{const t=text();$('msg').textContent=t;$('wa').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;$('err').textContent='';save()};
$('form').oninput=msg;$('form').onsubmit=e=>e.preventDefault();$('q').oninput=save;
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('shop'in b.dataset){$('bag').close();$('loja').scrollIntoView();return}if(b.dataset.x){items.splice(+b.dataset.x,1);list();return}const n=+b.parentNode.dataset.n,i=items[n];i.q=legal(i.k,i.q+ +b.dataset.d);list();$('list').querySelector(`[data-n="${n}"] [data-d="${b.dataset.d}"]`).focus()};
$('list').onchange=e=>{const i=items[e.target.parentNode.dataset.n];if(i){i.q=legal(i.k,e.target.value);list()}};
$('qs').onclick=e=>{const n=e.target.dataset?.y;if(n){qs.splice(+n,1);list()}};
all('[data-open]').forEach(b=>b.onclick=()=>$('bag').showModal());$('shut').onclick=()=>$('bag').close();$('bag').onclick=e=>{if(e.target===$('bag'))$('bag').close()};
$('wa').onclick=e=>{if(!items.length&&!qs.length){e.preventDefault();$('err').textContent='Coloque um produto ou uma dúvida para enviar.'}else if(!$('form').checkValidity()){e.preventDefault();$('form').reportValidity();$('err').textContent='Preencha nome, empresa e cidade para finalizar.'}};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text());$('copy').textContent='Copiado'}catch{getSelection().selectAllChildren($('msg'));$('copy').textContent='Selecionado, use Ctrl+C'}setTimeout(()=>$('copy').textContent='Copiar',2500)};

path(who);stand();calc();list();say();panels();
const ro=new ResizeObserver(()=>{scrolls();if(still)scenes.forEach(s=>s.draw(0))});ro.observe(document.body);
requestAnimationFrame(loop);
}
