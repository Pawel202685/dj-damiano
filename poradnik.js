{
const d=document,$=i=>d.getElementById(i);
// podgląd: poradnik otwarty w oknie na stronie głównej
if(window.name==='poradnik'&&parent!==window){
  d.documentElement.classList.add('ramka');
  const wyslij=k=>parent.postMessage({poradnik:k},'*');
  d.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');
    if(h.startsWith('index.html')){e.preventDefault();wyslij(h.split('#')[1]||'')}else if(/^https?:/.test(h)){a.target='_blank';a.rel='noopener'}});
  addEventListener('keydown',e=>{if(e.key==='Escape')wyslij(null)});
}
// kopiowanie
const kopiuj=async(b,t)=>{t=t.replace(/ /g,' ');let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=d.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';d.body.append(a);a.select();try{ok=d.execCommand('copy')}catch{ok=false}a.remove()}
  b.dataset.t||=b.textContent;b.textContent=ok?'Skopiowano':'Nie udało się skopiować';clearTimeout(b.z);b.z=setTimeout(()=>b.textContent=b.dataset.t,2200)};
const linie={pytania:()=>[...d.querySelectorAll('#lista b')].map((b,i)=>i+1+'. '+b.textContent).join('\n'),
  plan:()=>'Plan wesela\n'+[...d.querySelectorAll('#plan li')].map(l=>l.querySelector('time').textContent+'  '+l.querySelector('b').textContent).join('\n')};
for(const b of d.querySelectorAll('[data-kopiuj]'))b.addEventListener('click',()=>{const k=b.dataset.kopiuj;kopiuj(b,linie[k]?linie[k]():$(k).textContent.trim())});
// harmonogram: przelicz godziny
if($('wej'))$('wej').addEventListener('input',e=>{if(!e.target.value)return;const[g,m]=e.target.value.split(':').map(Number);
  for(const l of d.querySelectorAll('#plan li')){const t=((g*60+m+ +l.dataset.m)%1440+1440)%1440;l.querySelector('time').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}});
// checklista
if($('dw')){
  const K='dj-damiano-checklista',box=[...d.querySelectorAll('#lz input')];let s={d:'',z:[]};
  try{s=Object.assign(s,JSON.parse(localStorage.getItem(K)))}catch{}
  const zapis=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch{}};
  const f=x=>x.toLocaleDateString('pl-PL',{day:'numeric',month:'long',year:'numeric'});
  const pokaz=()=>{
    const ok=box.filter(b=>b.checked).length,w=s.d?new Date(s.d+'T12:00'):null,dzis=new Date;dzis.setHours(12,0,0,0);let t='Zrobione '+ok+' z '+box.length;
    if(w&&!isNaN(w)){const n=Math.round((w-dzis)/864e5);t+=n>1?', do wesela '+n+'\u00a0dni':n===1?', wesele jutro!':n===0?', to dziś!':''}
    $('ile').textContent=t;$('pas').style.width=ok/box.length*100+'%';
    for(const e of d.querySelectorAll('.etap')){const p=e.querySelector('.kiedy');if(!w||isNaN(w)){p.hidden=true;continue}
      const x=new Date(w),i=+e.dataset.ile;if(e.dataset.typ==='m'){const dz=x.getDate();x.setDate(1);x.setMonth(x.getMonth()+i);x.setDate(Math.min(dz,new Date(x.getFullYear(),x.getMonth()+1,0).getDate()))}else x.setDate(x.getDate()+i);
      p.hidden=false;const reszta=[...e.querySelectorAll('input')].some(b=>!b.checked);p.textContent=e.dataset.typ==='w'?f(x):'Do '+f(x)+(x<dzis&&reszta?' – najwyższa pora':'')}};
  for(const b of box){b.checked=s.z.includes(b.id);b.addEventListener('change',()=>{s.z=box.filter(b=>b.checked).map(b=>b.id);zapis();pokaz()})}
  $('dw').value=s.d;$('dw').addEventListener('input',()=>{s.d=$('dw').value;zapis();pokaz()});
  $('kl').addEventListener('click',()=>kopiuj($('kl'),[...d.querySelectorAll('.etap')].map(e=>e.querySelector('h2').textContent.toUpperCase()+(e.querySelector('.kiedy').hidden?'':' ('+e.querySelector('.kiedy').textContent.replace(/^Do/,'do')+')')+'\n'+[...e.querySelectorAll('li')].map(l=>(l.querySelector('input').checked?'[x] ':'[ ] ')+l.textContent.trim()).join('\n')).join('\n\n')));
  let pewne=0;$('cz').addEventListener('click',()=>{const b=$('cz');b.dataset.t||=b.textContent;if(!pewne){pewne=1;b.textContent='Na pewno? Kliknijcie jeszcze raz';setTimeout(()=>{pewne=0;b.textContent=b.dataset.t},3000);return}
    pewne=0;s={d:'',z:[]};box.forEach(b=>b.checked=false);$('dw').value='';zapis();pokaz();b.textContent=b.dataset.t});
  pokaz();
}
}
