/* Mode kanvas: mouse di atas elemen = diseleksi kayak di Figma (nama layer, ukuran, garis bantu, jarak ke tepi terdekat, grid 12 kolom).
   Cuma jalan di perangkat bermouse. Nambah elemen: tambah baris di LAYERS, [selector, nama layer]. */
const LAYERS=[['.me rect',()=>'me / '+document.querySelector('.me svg').dataset.do],['.sticker',e=>'sticker / '+plats[e.dataset.i].k],['.tile',e=>'case / '+e.dataset.id],
 ['.social a',e=>'link / '+e.ariaLabel.toLowerCase()],['.bar button',e=>'filter / '+e.textContent.slice(1,-1).toLowerCase()],['header a,footer a',e=>'nav / '+e.textContent.toLowerCase()],
 ['h1',()=>'heading'],['.now',()=>'status'],['.plat>p',()=>'caption'],['.article>.scene',()=>'video / 16:9'],['.nums>*',()=>'metric'],['.flow>div',()=>'step'],['.sec',()=>'section'],
 ['.article>p',()=>'summary'],['.about .lead>*',()=>'paragraph'],['.about img',()=>'photo'],['.cols>div',()=>'column']];
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const root=document.createElement('div');root.className='canvas';root.ariaHidden='true';
 root.innerHTML='<i class="cg"></i><i class="gv"></i><i class="gv"></i><i class="gh"></i><i class="gh"></i><i class="gap"><b></b></i><div class="sel"><u></u><u></u><u></u><u></u></div><b class="name"></b><b class="size"></b>';
 document.body.append(root);
 const $=s=>root.querySelector(s),[v1,v2]=root.querySelectorAll('.gv'),[h1,h2]=root.querySelectorAll('.gh'),sel=$('.sel'),gap=$('.gap'),name=$('.name'),size=$('.size');
 let x=-1,y=-1,raf=0,b=null;
 const at=(e,l,t)=>e.style.transform=`translate(${l}px,${t}px)`;
 const pick=()=>{if(x<0||card.open)return;const e=document.querySelector('.sticker[data-held]')||document.elementFromPoint(x,y);for(const[s,n]of LAYERS){const m=e?.closest(s);if(m)return[m,n(m)]}};
 const frame=()=>{const p=pick(),me=document.querySelector('.me');me?.toggleAttribute('data-raw',!!p&&me.contains(p[0]));
  if(!p){raf=0;b=null;delete root.dataset.on;return}
  const r=(p[0].matches('.me rect')?me.querySelector('.body'):p[0]).getBoundingClientRect(),to=[r.left,r.top,r.right,r.bottom],W=document.documentElement.clientWidth;
  b=b&&!still()?b.map((v,i)=>Math.abs(to[i]-v)<.5?to[i]:v+(to[i]-v)*.38):to;
  const[l,t,R,B]=b.map(Math.round);
  at(v1,l,0);at(v2,R,0);at(h1,0,t);at(h2,0,B);at(sel,l,t);sel.style.width=R-l+'px';sel.style.height=B-t+'px';
  const near=r.left<=W-r.right;at(gap,near?0:R,Math.max(10,Math.min(innerHeight-10,(t+B)/2)));gap.style.width=(near?l:Math.max(0,W-R))+'px';gap.firstChild.textContent=Math.round(near?r.left:W-r.right);
  name.textContent=p[1];size.textContent=Math.round(r.width)+' × '+Math.round(r.height);
  at(name,Math.max(0,Math.min(l,W-name.offsetWidth)),t<20?Math.max(t,0):t-20);
  at(size,Math.max(0,Math.min((l+R)/2-size.offsetWidth/2,W-size.offsetWidth)),Math.min(B+6,innerHeight-26));
  root.dataset.on='';raf=requestAnimationFrame(frame)};
 const wake=()=>{raf||=requestAnimationFrame(frame)};
 addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;x=e.clientX;y=e.clientY;wake()});
 addEventListener('scroll',wake,{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>x=-1)}
