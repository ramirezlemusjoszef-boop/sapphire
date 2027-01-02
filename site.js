{
const $=s=>document.querySelector(s),wa=t=>'https://wa.me/12424381852?text='+encodeURIComponent(t),and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
// Spots on each photo: across %, down %, what it is. Names describe what the photo shows, not the material.
const SPOTS={
bags:[[16.5, 11.6, "Burgundy top-handle bag"], [49.5, 11.6, "Olive woven tote"], [81, 15.1, "Cream top-handle bag"], [18.6, 41.3, "Silver sparkle handbag"], [52.2, 41.3, "Black sparkle handbag"], [76.5, 42.9, "Black and gold striped bag"], [22.1, 67.3, "Silver crystal chain bag"], [53.3, 64, "Gold woven top-handle bag"], [80.3, 65.6, "Beaded evening pouch"], [22.1, 89.3, "Straw-gold flap bag"], [50.1, 86.7, "Burgundy box bag"], [76.8, 86.7, "Cream pleated bag"]],
wall2:[[26.8, 13.4, "Tall tan leather-look tote"], [49.3, 26.0, "Butterfly bag"], [22.0, 49.2, "Tan flap bag"], [50.0, 53.0, "Black soft shoulder bag"], [20.6, 75.7, "Red flower bag"], [43.5, 81.9, "Red mini bag"], [89.3, 70.0, "Brown half-moon bag"], [60.6, 92.6, "Blue quilted bag"], [73.9, 91.3, "Pink quilted bag"]],
packs:[[14.0, 29.3, "Cream backpack"], [48.5, 32.8, "Dark brown backpack"], [80.2, 33.3, "Tan backpack"], [40.9, 84.8, "Burgundy textured bag"], [67.2, 83.6, "Red handbag"]],
wallets:[[10.9, 61.6, "Black boxed wallet"], [58.4, 54.8, "Long tan wallet"], [84.7, 80.1, "Long grey wallet"]],
chains:[[44.3, 47.2, "Thin gold-tone chains"], [56.6, 62.7, "Medium gold-tone chain"], [26.2, 74.1, "Wide gold-tone curb chain"]],
medal:[[35, 40, "Sparkle tennis-style chain"], [43, 82, "Dollar-sign medallion"]],
rings:[[13.1, 56.0, "Gold-tone necklace and earring set"], [52.6, 41.7, "Gold-tone flower set"], [53.1, 58.8, "Silver-tone bangle"], [68.7, 55.2, "Gold-tone bangle and ring"], [40.9, 79.1, "Two-tone chronograph watch"], [19.9, 89.3, "Blue-dial steel watch"], [65.4, 75.0, "Gold-tone textured bangle"]],
gold:[[13.9, 37.0, "Large gold-tone coin pendant"], [32.8, 22.8, "Small gold-tone coin pendant"], [56.2, 17.0, "Two-tone medallion in a rope frame"], [67.0, 75.2, "Gold-tone grillz"]],
clutch:[[46,45,"Gold crystal evening bag"]],
window:[[7.8, 13.9, "Gold-tone cuff and link bracelets"], [39.8, 38.2, "Gold-tone necklace and earrings on a grey bust"], [72.7, 14.6, "Green-stone earrings"], [7.8, 64.2, "Green-stone bracelets"], [58.1, 66.0, "Boxed pendant necklaces"], [76.6, 69.4, "Gold-tone chains by the strand"]],
bracelets:[[17.2, 23.7, "Gold-tone open-link bracelet"], [41.4, 24.9, "Silver-tone bracelet"], [55.3, 28.8, "Gold-tone oval-link bracelet"], [73.6, 27.6, "Lilac-stone bracelet"], [90.5, 23.7, "Silver-tone sparkle bracelet"], [49, 76.4, "Gold-tone wide chain bracelet"], [79.8, 74.4, "Green-stone bracelet"]],
coins:[[0, 0, "Sailboat coin, silver-tone setting"], [0, 0, "Sailboat coin, gold-tone setting"], [0, 0, "Coat of arms coin in color"], [0, 0, "Gold-tone coat of arms coin"]]};
const all=Object.values(SPOTS).flat().map(s=>s[2]);let list=[];
try{list=JSON.parse(localStorage.getItem('sapphire-list')||'[]').filter(n=>all.includes(n))}catch{}
for(const k in SPOTS){if(k==='coins')continue; // the coins have their own buttons in index.html
 $('#pins-'+k).insertAdjacentHTML('beforeend',SPOTS[k].map(([x,y,n])=>`<button type="button" data-n="${n}" aria-label="${n}" title="${n}" style="left:${x}%;top:${y}%"><i></i></button>`).join(''));
 $('#names-'+k).innerHTML=SPOTS[k].map(([,,n])=>`<li><button type="button" data-n="${n}"><span>${n}</span><span></span></button></li>`).join('')}
const same=n=>document.querySelectorAll(`[data-n="${n}"]`);
const show=()=>{document.querySelectorAll('[data-n]').forEach(b=>{const on=list.includes(b.dataset.n);b.setAttribute('aria-pressed',on);if(b.closest('.names'))b.lastChild.textContent=on?'On your list':'Add'});
 $('#tray').hidden=!list.length;$('#count').textContent=list.length;
 $('#picked').innerHTML=list.map(n=>`<li><span>${n}</span><button class="x" type="button" data-drop="${n}">Remove</button></li>`).join('');
 $('#empty').hidden=!!list.length;$('#send').hidden=!list.length;
 $('#send').href=wa(`Hi Sapphire! I picked these on your website:\n${list.map(n=>'• '+n).join('\n')}\nAre they still in the shop, and how much are they?`);
 try{localStorage.setItem('sapphire-list',JSON.stringify(list))}catch{}};
const flip=n=>{const had=list.includes(n);list=had?list.filter(x=>x!==n):[...list,n];show();$('#live').textContent=n+(had?' removed from':' added to')+' your list'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-n]'),d=e.target.closest('[data-drop]');if(b)flip(b.dataset.n);if(d){flip(d.dataset.drop);$('#close').focus()}});
for(const[t,on]of[['mouseover',1],['mouseout',0]])document.addEventListener(t,e=>{const b=e.target.closest?.('[data-n]');if(b)same(b.dataset.n).forEach(x=>x.classList.toggle('hot',!!on))});
const dlg=$('#list');$('#tray').onclick=()=>dlg.showModal();$('#close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};show();

// Sunglasses
document.querySelectorAll('.tints button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tints button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#tint').setAttribute('fill',b.dataset.c);$('#ask-shades').href=wa(`Hi! Do you have the $12 sunglasses with ${b.textContent.trim().toLowerCase()} lenses?`)});

// Repairs: the boxes write the message
const fix=()=>{const p=[...document.querySelectorAll('.chips input:checked')].map(i=>i.value),t=p.length?`Hi! I have a piece for José. It needs ${and(p)}. Can I send you a photo?`:"Hi! I have a piece I'd like José to look at. Can I send a photo?";$('#msg').textContent=t;$('#ask-fix').href=wa(t)};
document.querySelectorAll('.chips input').forEach(i=>i.onchange=fix);fix();

// Ship time: 5-minute walk plus 30 minutes spare
const ship=()=>{const v=$('#aboard').value;if(!v){$('#leave').textContent='Pick a time';return}const[h,m]=v.split(':').map(Number),t=(h*60+m-35+1440)%1440,H=Math.floor(t/60);$('#leave').textContent=`${H%12||12}:${String(t%60).padStart(2,'0')} ${H<12?'am':'pm'}`};
$('#aboard').oninput=ship;ship();

// Nassau clock
const clock=()=>{const d=new Date,o={timeZone:'America/Nassau'},h=+d.toLocaleString('en-US',{...o,hour:'2-digit',hourCycle:'h23'}),t=d.toLocaleTimeString('en-US',{...o,hour:'numeric',minute:'2-digit'}).toLowerCase();
 $('#now').textContent=`It's ${t} in Nassau. `+(h<9?'The doors open at 9:00 am.':h<16?'Come on in.':'Message us to check closing time.')};clock();setInterval(clock,20000);
$('#year').textContent=new Date().getFullYear();

// Cleaning: a dulled copy of the photo lies on top, and rubbing wipes it away
{const box=$('#cloth'),img=box.querySelector('img'),cv=box.querySelector('canvas'),g=cv.getContext('2d'),btn=$('#polish');let last=null,clean=false;
const dull=()=>{cv.width=img.naturalWidth;cv.height=img.naturalHeight;g.globalCompositeOperation='source-over';g.drawImage(img,0,0);g.globalCompositeOperation='destination-out';g.lineCap='round';clean=false;btn.textContent='Polish it all'};
const at=e=>{const r=cv.getBoundingClientRect(),k=cv.width/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k,k]};
const wipe=e=>{const[x,y,k]=at(e),p=last||[x-.1,y];for(const[w,a]of[[74,.25],[52,.5],[32,1]]){g.globalAlpha=a;g.lineWidth=w*k;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(x,y);g.stroke()}g.globalAlpha=1;last=[x,y]};
if(img.complete&&img.naturalWidth)dull();else img.onload=dull;
cv.onpointerdown=e=>{last=null;wipe(e)};cv.onpointermove=wipe;cv.onpointerup=cv.onpointerleave=cv.onpointercancel=()=>{last=null};
btn.onclick=()=>{if(clean)dull();else{g.clearRect(0,0,cv.width,cv.height);clean=true;btn.textContent='Make it dull again'}}}
}
