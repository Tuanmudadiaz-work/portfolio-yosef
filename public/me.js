/* Karakter yang hidup di atas panel. Gambarnya di me-pose.js, dipotong per bagian; file ini yang bikin dia bergerak.
   Satuan = piksel gambar asli, titik 0,0 = lantai di bawah badannya, digambar menghadap kanan.
   Nambah kegiatan: tambah satu entri di ACTS. s = lama (detik), fx = gambar tambahan, tick(t,m) = gerakannya, right = selalu hadap kanan (grafik & huruf jangan kebalik).
   m.rot(bagian,derajat,x,y) | m.move(bagian,x,y) | m.fx(kelas) = elemen dari fx. */
const sin=Math.sin,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>(v=clamp(v),v*v*(3-2*v)),
 pen='fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"',wht=pen.replace('"none"','"#fff"'),
 note=(x,y,c)=>`<path class="${c}" d="M${x} ${y}v-44l28-8v40a10 8 0 1 1-6-7v-22l-16 5v32a10 8 0 1 1-6-6z"/>`,
 nod=(m,t,x,y,a=2,v=1.6)=>m.rot('head',sin(t*v)*a,x,y),
 float=(m,c,t,x,y,d=2.4)=>{const k=(t/d%1+1)%1,e=m.fx(c);e.setAttribute('transform',`translate(${x*k} ${y*k})`);e.style.opacity=Math.min(1,k*5,(1-k)*2.5)};
const ACTS={
 cook:{s:15,fx:'',tick(t,m){const k=t%2.8,f=k<1.1?k/1.1:0,toss=k<.18?-7*sin(k/.18*Math.PI):0;m.rot('pan',toss+sin(t*7)*.8,49,-225);m.el('egg').setAttribute('transform',`translate(${sin(t*7)*1.5} ${42-150*4*f*(1-f)+toss*2}) rotate(${f*360} 187 -322)`);m.el('fire').setAttribute('transform',`translate(0 -180) scale(1 ${1+sin(t*19)*.13+sin(t*31)*.08}) translate(0 180)`);nod(m,t,0,-295,2,1.8)}},
 work:{s:16,right:1,fx:[0,1,2,3].map(i=>`<path class="b${i}" fill="#f08a24" d="M${200+i*28}-300h20v-${28+i*26}h-20z"/>`).join(''),tick(t,m){m.move('hands',sin(t*13)*1.5,sin(t*21)*3);nod(m,t,25,-265,1.6,2);for(let i=0;i<4;i++){const k=t%5,e=m.fx('b'+i),v=ease((k-i*.35)/.6);e.setAttribute('transform',`translate(0 -300) scale(1 ${v}) translate(0 300)`);e.style.opacity=k>4.4?(5-k)/.6:1}}},
 chill:{s:14,fx:`<path class="s1" ${pen} d="M36-262q-12-14 0-26t0-26"/><path class="s2" ${pen} d="M60-262q-12-14 0-26t0-26"/>`,tick(t,m){m.rot('legb',sin(t*2.3)*6,12,-14);m.rot('legf',sin(t*2.3+1.7)*6,65,-14);nod(m,t,-6,-170,2.6,1.1);float(m,'s1',t,0,-22);float(m,'s2',t+1.1,0,-22)}},
 game:{s:15,fx:`<g transform="translate(250 0)"><path ${pen} d="M34-38 18-3M134-38l16 35M84-150l-26-38M84-150l26-38"/><path ${wht} d="M10-150h148q10 0 10 10v92q0 10-10 10H10Q0-38 0-48v-92q0-10 10-10z"/><path class="tv" d="M18-132h132v76H18z"/></g>${[0,1,2,3,4,5,6,7].map(i=>`<circle class="c${i}" r="8" fill="${i%2?'#000':'#f08a24'}"/>`).join('')}`,tick(t,m){const k=t%5-3.7,win=k>0;m.fx('tv').setAttribute('fill',win?'#f08a24':['#0866ff','#171717','#0866ff','#f4f4f2'][Math.floor(t*2.5)%4]);m.move('hands',sin(t*23)*2.5,sin(t*17)*2.5);m.rot('head',sin(t*2.2)*4,-5,-200);if(win)m.hop(Math.abs(sin(k*7))*26);for(let i=0;i<8;i++){const e=m.fx('c'+i),a=i/8*6.28;e.style.opacity=win?1-k/1.3:0;if(win)e.setAttribute('transform',`translate(${10+Math.cos(a)*220*ease(k*1.4)} ${-260+sin(a)*170*ease(k*1.4)+k*k*90})`)}}},
 piano:{s:15,fx:note(165,-255,'n1')+note(200,-245,'n2')+note(235,-255,'n3'),tick(t,m){m.move('handl',sin(t*2)*7,-Math.max(0,sin(t*8))*9);m.move('handr',sin(t*2+1)*9,-Math.max(0,sin(t*8+2.2))*9);m.rot('head',sin(t*4)*4,25,-312);float(m,'n1',t,-20,-130);float(m,'n2',t+.8,20,-150);float(m,'n3',t+1.6,40,-120)}},
 nap:{s:15,right:1,fx:`<path class="z1" ${pen} d="M200-190h26l-26 30h26"/><path class="z2" ${pen} d="M200-190h36l-36 42h36"/>`,tick(t,m){m.squash(1+sin(t*1.7)*.022);float(m,'z1',t,40,-60,3);float(m,'z2',t+1.5,70,-90,3)}},
 sweep:{s:13,fx:[0,1,2].map(i=>`<circle class="d${i}" ${wht} cx="${190+i*18}" cy="-12" r="${8+i*3}"/>`).join(''),tick(t,m){const a=sin(t*4.2);m.rot('broom',a*8,36,-150);m.tilt(a*1.4);nod(m,t,16,-308,2,4.2);for(let i=0;i<3;i++)float(m,'d'+i,t+i*.35,40+i*14,-26-i*12,1.5)}},
 key:{s:11,fx:[[230,-420],[70,-480],[240,-300]].map((p,i)=>`<path class="k${i}" fill="#f08a24" d="M${p[0]} ${p[1]-26}q4 22 26 26-22 4-26 26-4-22-26-26 22-4 26-26z"/>`).join(''),tick(t,m){m.tilt(sin(t*2.4)*3);m.hop(Math.max(0,sin(t*4.8))*5);for(let i=0;i<3;i++)m.fx('k'+i).style.opacity=Math.max(0,sin(t*3+i*2.1))}},
 fish:{s:18,fx:`<path class="ln" ${pen.replace('"5"','"3"')}/><g class="fi"><path fill="#f08a24" stroke="#000" stroke-width="5" stroke-linejoin="round" d="M0 0q26 8 24 40-2 22-14 34l16 22H-26l16-22Q-22 62-24 40-26 8 0 0z"/><circle cx="8" cy="24" r="4"/></g>`,tick(t,m){const c=t%9,bite=c>6&&c<7,up=ease((c-7)/.9),a=(bite?sin(t*40)*1.6+3:sin(t*1.2)*1.2)-up*9,r=a*Math.PI/180,px=73,py=-95,tx=234,ty=-313,x=px+(tx-px)*Math.cos(r)-(ty-py)*sin(r),y=py+(tx-px)*sin(r)+(ty-py)*Math.cos(r),len=(330+sin(t*1.5)*6+(bite?16:0))*clamp(c/1.2)*(1-up*.62)+8,sw=sin(t*2)*(6+up*22);
  m.rot('rod',a,px,py);m.rot('legb',sin(t*2)*5,29,-30);m.rot('legf',sin(t*2+1.5)*5,72,-30);m.rot('head',up*-5+sin(t)*1.4,0,-135);m.fx('ln').setAttribute('d',`M${x} ${y}q${sw*.2} ${len/2} ${sw} ${len}`);const f=m.fx('fi');f.style.opacity=c>7?1:0;f.setAttribute('transform',`translate(${x+sw} ${y+len}) rotate(${sin(t*17)*16})`)}},
 hammock:{s:15,fx:'',tick(t,m){m.rot('swing',sin(t*1.5)*2.6,0,-330)}},
 paint:{s:16,right:1,fx:`<path class="art" fill="none" stroke="#f08a24" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" d="M122-182 152-222 176-206 206-262 224-244 246-300M226-292l21-9 4 22"/>`,tick(t,m){const k=clamp((t-1)/11);m.fx('art').setAttribute('stroke-dashoffset',1-k);m.fx('art').style.opacity=k?1:0;m.rot('arm',k&&k<1?sin(t*5)*5+6-k*16:-2,29,-198);nod(m,t,-6,-266,2,1.3)}},
 kite:{s:14,fx:`<path class="ks" ${pen.replace('"5"','"3"')}/><g class="ki"><path fill="#f08a24" stroke="#000" stroke-width="5" stroke-linejoin="round" d="M0-46 34 0 0 58-34 0z"/><path ${pen.replace('"5"','"3"')} d="M0-46V58M-34 0h68"/><path class="kt" ${pen}/></g>`,tick(t,m){const x=265+sin(t*.9)*55,y=-455+sin(t*1.7)*26;m.tilt(sin(t*.9)*1.6);m.fx('ki').setAttribute('transform',`translate(${x} ${y}) rotate(${22+sin(t*1.7)*12})`);m.fx('ks').setAttribute('d',`M118-342Q${x-20} ${-330} ${x} ${y}`);m.fx('kt').setAttribute('d',`M0 58q${sin(t*5)*16} 18 0 36t0 36`)}},
 cards:{s:16,fx:'',tick(t,m){const fall=ease((t-12.6)/.8);[['c3',1],['c2',4.5],['c1',8]].forEach(([p,at],i)=>{const v=ease((t-at)/.5),e=m.el(p);e.style.opacity=v*(t>14.6?0:1);e.setAttribute('transform',`translate(${fall*(20+i*36)} ${(v-1)*50+fall*i*62}) rotate(${fall*(i*26)} 125 ${-60-i*55}) `)});m.rot('head',fall?8:sin(t*1.3)*1.8,5,-200);if(t>12.6&&t<13.1)m.hop(sin((t-12.6)*6.28)*20)}},
 drums:{s:13,fx:note(-150,-400,'n1')+note(170,-410,'n2'),tick(t,m){const h=v=>{v=(v%1+1)%1;return v<.3?ease(v/.3):1-ease((v-.3)/.5)},a=h(t*1.9),b=h(t*1.9+.5);m.rot('arml',-38*a,-73,-235);m.rot('armr',38*b,63,-232);m.rot('cyl',a*-6,-150,-208);m.rot('cyr',b*6,145,-195);m.rot('head',sin(t*11.9)*4,-3,-262);float(m,'n1',t,-60,-60,1.6);float(m,'n2',t+.8,60,-60,1.6)}}};
const ME={do:'cook',t:0,x:null,to:null,dir:-1,bag:[],jump:0,pop:0,last:0,mx:0,my:0,moved:-9e3,shown:'',svg:null,calm:matchMedia('(prefers-reduced-motion:reduce)').matches};
const SCALE=.25,edge=w=>w<600?[70,w-70]:[340,w-120];
function next(w){const[a,b]=edge(w);if(!ME.bag.length)ME.bag=Object.keys(ACTS).filter(k=>k!=ME.do).sort(()=>Math.random()-.5);ME.do=ME.bag.pop();ME.t=0;ME.to=a+Math.random()*(b-a);if(Math.abs(ME.to-ME.x)<70)ME.to=ME.x-a>b-ME.x?ME.x-90:ME.x+90;ME.to=clamp(ME.to,a,b)}
function dress(svg,pose,fx){const P=POSE[pose],behind=P.p.filter(p=>p[0][0]=='<'),front=P.p.filter(p=>p[0][0]!='<'&&p[0]!='base'),base=P.p.find(p=>p[0]=='base'),
  part=([n,s,i])=>{n=n.replace('<','');return`<g data-p="${n}"><g transform="scale(.5) translate(${-P.o[0]} ${-P.o[1]})"><path fill="#fff" d="${s}"/><path fill-rule="evenodd" d="${i}"/>${n==P.h?P.e.map(([x,y,r])=>`<path class="eye" data-x="${x}" data-y="${y}" d="M-${r} 0a${r} ${r} 0 0 0 ${2*r} 0z"/>`).join(''):''}</g></g>`};
 /* telur digambar di belakang wajan */
 svg.querySelector('.body').innerHTML=[...behind,base,...front.sort((a,b)=>(b[0]=='egg')-(a[0]=='egg'))].map(part).join('');svg.querySelector('.fx').innerHTML=fx||'';ME.shown=pose;ME.svg=svg;ME.pop=0}
function live(now){
 requestAnimationFrame(live);const svg=document.querySelector('.me svg');if(!svg||ME.calm&&ME.svg==svg)return;
 const dt=Math.min(.05,(now-ME.last)/1000);ME.last=now;const r=svg.getBoundingClientRect(),w=r.width;if(!w||r.top<-60||r.top>innerHeight+160)return;
 const[a,b]=edge(w);if(ME.x==null){ME.x=a+(b-a)*.72;ME.dir=-1}ME.x=clamp(ME.x,a,b);if(ME.to!=null)ME.to=clamp(ME.to,a,b);
 const hit=now<ME.jump,walking=ME.to!=null&&!hit,A=ACTS[ME.do],pose=hit?'jump':walking?'walk':ME.do;
 if(ME.svg!=svg||ME.shown!=pose){dress(svg,pose,hit||walking?'':A.fx);svg.dataset.do=pose}
 const el=p=>svg.querySelector(`[data-p=${p}]`);let lift=0,lean=0,sq=1;
 const m={el,fx:c=>svg.querySelector('.fx .'+c),rot:(p,d,x,y)=>el(p).setAttribute('transform',`rotate(${d.toFixed(2)} ${x} ${y})`),move:(p,x,y)=>el(p).setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)})`),hop:v=>lift=v,tilt:v=>lean=v,squash:v=>sq=v};
 if(hit){const k=1-(ME.jump-now)/800;lift=sin(k*Math.PI)*150;m.tilt(sin(k*20)*3)}
 else if(walking){const d=ME.to-ME.x;ME.dir=Math.sign(d)||ME.dir;ME.x+=ME.dir*Math.min(Math.abs(d),46*dt);ME.t+=dt;const p=ME.t*5.6,k=(1-Math.cos(p))/2,up=sin(p);
  m.el('legb').setAttribute('transform',`translate(0 ${-Math.max(0,up)*12-10*up*up}) rotate(${-68*k} -5 -125)`);m.el('legf').setAttribute('transform',`translate(0 ${-Math.max(0,-up)*12-10*up*up}) rotate(${66*k} 15 -125)`);
  m.rot('armb',-52*k,-42,-222);m.rot('armf',58*k,33,-212);m.rot('head',sin(p*2)*1.6,13,-292);lift=11*up*up;if(ME.x==ME.to){ME.to=null;ME.t=0;ME.dir=ME.x>(a+b)/2?-1:1}}
 else{if(A.right)ME.dir=1;ME.t+=dt;A.tick(ME.t,m);if(ME.t>A.s)next(w)}
 ME.pop=Math.min(1,ME.pop+dt*4);const pq=ME.calm||walking?1:1-.14*Math.cos(ME.pop*7)*(1-ME.pop);
 svg.querySelector('.guy').setAttribute('transform',`translate(${ME.x.toFixed(1)} 0) scale(${ME.dir*SCALE} ${SCALE}) translate(0 ${(-lift).toFixed(1)}) rotate(${lean.toFixed(2)}) scale(1 ${(sq*pq).toFixed(3)})`);
 /* Mata: ikut kursor kalau baru bergerak. Kedip tiap 4 detik. */
 let look=sin(now/1900)*.4+.3;if(now-ME.moved<1600)look=clamp((ME.mx-r.left-ME.x)*ME.dir/90,-1,1);const blink=now%4200<130?.05:1;
 svg.querySelectorAll('.eye').forEach(e=>e.setAttribute('transform',`translate(${(+e.dataset.x+look*13-4).toFixed(1)} ${e.dataset.y}) scale(1 ${blink})`))}
if(ME.calm)ME.do='chill';
requestAnimationFrame(live);
addEventListener('pointermove',e=>{ME.mx=e.clientX;ME.moved=performance.now()});
addEventListener('click',e=>{if(!e.target.closest?.('.me')||ME.calm)return;ME.jump=performance.now()+800;if(ME.do=='nap'&&ME.to==null)next(ME.svg.getBoundingClientRect().width)});
