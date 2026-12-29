'use strict';
/* 2027 – Schnobbies Year. Alle Daten bleiben im Browser (localStorage). */
const KEY = 'schnobbies-year-2027';
const YEAR = 2027;

/* Auswahl, Tiere und MET-Werte [locker, moderat, intensiv, Tempo-Tabelle] wie in Schnobbies 75 Hard Challenge */
const SPORTS = {
  gym:['🦓','Gym',[3.5,5,6]], home:['🐥','Homeworkout',[3.5,5,8]], zirkel:['🦒','Zirkeltraining',[4.3,6,8]],
  joggen:['🦊','Laufen',[7,9.8,11.8,'run']], laufband:['🐰','Laufband',[6,8.3,11,'run']], incline:['🐻','Incline Walk',[5,6.5,8.5]],
  gehen:['🪿','Spazieren',[2.8,3.5,4.3,'walk']], cross:['🐼','Crosstrainer',[4,5,7]], cycling:['🦔','Cycling',[3.5,6.8,8.8]],
  rad:['🐿️','Radfahren',[4,6.8,10,'bike']], schwimmen:['🦈','Schwimmen',[5,7,9.8]], reformer:['🫍','Reformer Pilates',[3,3.8,5]],
  pilates:['🦩','Pilates',[2.5,3,4]], yoga:['🐈','Yoga',[2.5,3,4]], stretching:['🐙','Stretching',[2,2.3,2.8]],
  hula:['🐢','Hula Hoop',[3.5,4.5,6]], padel:['🐺','Padel',[4.5,6,7.5]], inline:['🦖','Inline-Skaten',[5,7.5,9.8,'inline']],
  sonst:['🏅','Sonstiges',[3.5,5,7]], rest:['😴','Ruhetag',[0,0,0]],
  /* nur noch für Einträge aus Version 1, nicht mehr in der Auswahl */
  kraft:['💪','Krafttraining',[3.5,5,6]], booty:['🍑','Bootylicious',[3.5,5,8]], wandern:['🥾','Wandern',[4.3,5.3,7]], recovery:['🌿','Active Recovery',[2,2.5,3]]
};
const OLD = ['kraft','booty','wandern','recovery'];
const SPEED = {
  walk:[[3.2,2.8],[4,3],[4.8,3.5],[5.6,4.3],[6.4,5],[7.2,7],[8,8.3]],
  run:[[6.4,6],[8,8.3],[8.4,9],[9.7,9.8],[10.8,10.5],[11.3,11],[12.1,11.8],[13.8,12.3],[14.5,12.8],[16.1,14.5],[17.7,16],[19.3,19]],
  bike:[[10,3.5],[14,4],[17.5,6.8],[20.5,8],[23.7,10],[28,12],[33,15.8]],
  inline:[[10,5],[14.4,7.5],[17.7,9.8],[21,12.3],[24,14]]
};
const INT = ['Locker','Moderat','Intensiv'];
/* Der Orca ist ein sehr neues Emoji. Kennt das Gerät ihn noch nicht, springt der Wal ein. */
(() => { try { const k=document.createElement('canvas'); k.width=k.height=24; const x=k.getContext('2d'); x.fillStyle='#f00'; x.font='18px sans-serif'; x.fillText('🫍',1,19);
  /* Ein Ersatzkästchen ist einfarbig rot, ein echtes Emoji bringt eigene Farben mit. */
  const p=x.getImageData(0,0,24,24).data; let own=false; for(let i=0;i<p.length;i+=4) if(p[i+3]>200&&(p[i+1]>40||p[i+2]>40||p[i]<150)) own=true;
  if(!own) SPORTS.reformer[0]='🐋'; } catch(_){} })();
const THEMES = {
  rose:['Rosé & Zitrone','Inter','normal',['#FFD0DB','#4E2C13','#F4E147','#E7CCC5']],
  cherry:['Kirsche & Himmel','Inter','normal',['#C8D9EC','#8E1825','#FFEDAD','#3D2722']],
  butter:['Butter & Blau','Abril','normal',['#C4DAE8','#432F2E','#FEEFB8']],
  peony:['Espresso & Peony','Playfair','italic',['#F4C9D6','#3E2723']],
  seapink:['Eggshell & Sea Pink','Inter','normal',['#845F4A','#F0EDDC','#B9AC8C','#DFA0AA']],
  vanilla:['Khaki & Vanilla','Manrope','normal',['#BEB9A9','#472D1F','#FFEFB5']],
  rosemilk:['Rose Milk & Vanilla Dust','Bebas','normal',['#FFCAD4','#5E2B38','#FFF1E6']],
  berry:['Wild Berry & Pastellblau','Pinyon','normal',['#432F2E','#C4DAE8','#FAF1D0']],
  sceptre:['Sceptre & Cerulean','Playfair','normal',['#4D0E12','#F5EFC6','#A5BCD6','#4A2E27','#231815']]
};
const SLOTS = { f:['🥣','Frühstück'], m:['🥗','Mittagessen'], a:['🍲','Abendessen'], s:['🍓','Snack'] };
const WD = ['Mo','Di','Mi','Do','Fr','Sa','So'];
const MON = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];

/* ---------- Datum ---------- */
const pad = n => String(n).padStart(2,'0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dt = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y,m-1,d,12); };
const add = (s,n) => { const d = dt(s); d.setDate(d.getDate()+n); return iso(d); };
const diff = (a,b) => Math.round((dt(b)-dt(a))/864e5);
const today = () => iso(new Date());
const wdi = s => (dt(s).getDay()+6)%7;
const monday = s => add(s,-wdi(s));
const fmt = (s,o) => dt(s).toLocaleDateString('de-DE',o);
const long = s => fmt(s,{weekday:'long',day:'numeric',month:'long'});
const short = s => fmt(s,{weekday:'short',day:'2-digit',month:'2-digit'});
const kw = s => { const t = add(monday(s),3); return Math.floor(diff(t.slice(0,4)+'-01-01',t)/7)+1; };
const isDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && iso(dt(s))===s;

/* ---------- Hilfen ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const de = (n,max=0) => Number(n).toLocaleString('de-DE',{maximumFractionDigits:max});
const de1 = n => Number(n).toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1});
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const num = v => { const s = String(v).trim().replace(',','.'); const n = Number(s); return s!=='' && isFinite(n) && n>=0 ? n : null; };
const int = v => { const n = num(String(v).replace(/[.\s]/g,'')); return n===null ? null : Math.round(n); };
const pl = (n,a,b) => `${de(n)} ${n===1?a:b}`;
const I = {
  l:'<path d="M15 5l-7 7 7 7"/>', r:'<path d="M9 5l7 7-7 7"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', c:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  set:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>',
  heute:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.3l2.5 2.4 4.6-5"/>',
  monat:'<path d="M5 20V11M12 20V4M19 20v-6"/>',
  gew:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 10.5a5.5 5.5 0 0 1 8 0M12 13l1.6-3"/>',
  rez:'<path d="M12 6.5C10 5 7 4.6 4 5v13.5c3-.4 6 0 8 1.5 2-1.5 5-1.9 8-1.5V5c-3-.4-6 0-8 1.5zM12 6.5V20"/>',
  foto:'<rect x="3.5" y="7" width="17" height="12.5" rx="3"/><path d="M8.5 7l1.3-2.5h4.4L15.5 7"/><circle cx="12" cy="13" r="3.2"/>',
  plan:'<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4"/>'
};
const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

/* ---------- Daten ---------- */
const DEF = { steps:10000, water:2, perWeek:4, target:null, kg:null };
const fresh = () => ({ v:2, theme:'rose', goals:{...DEF}, days:{}, recipes:[], seen:[], shop:{}, backup:null, snooze:null });
function clean(o){
  if(!o || typeof o!=='object' || !o.days || typeof o.days!=='object') throw new Error('format');
  const r = fresh();
  for(const k in DEF){ const n = o.goals?.[k]; if(typeof n==='number' && isFinite(n) && n>0) r.goals[k]=n; }
  const str = (v,m) => typeof v==='string' ? v.slice(0,m) : '';
  if(Object.hasOwn(THEMES,o.theme||'')) r.theme=o.theme;
  const pos = v => typeof v==='number' && isFinite(v) && v>0 ? v : null;
  const okid = x => /^[a-z0-9]+$/.test(x||'') ? x : undefined;
  r.seen = (Array.isArray(o.seen)?o.seen:[]).filter(x=>typeof x==='string').slice(0,5000);
  for(const k of ['backup','snooze']) if(isDate(o[k]||'')) r[k]=o[k];
  if(o.shop&&typeof o.shop==='object') for(const k in o.shop) if(isDate(k)){ const x=o.shop[k]||{}; r.shop[k]={n:Number.isInteger(x.n)&&x.n>0&&x.n<21?x.n:1,done:(Array.isArray(x.done)?x.done:[]).filter(y=>typeof y==='string').slice(0,500),extra:(Array.isArray(x.extra)?x.extra:[]).filter(y=>typeof y==='string').map(y=>y.slice(0,120)).slice(0,200)}; }
  r.recipes = (Array.isArray(o.recipes)?o.recipes:[]).filter(x=>x&&x.title).map(x=>({id:okid(x.id)||uid(),title:str(x.title,160),slot:Object.hasOwn(SLOTS,x.slot||'')?x.slot:'a',portions:pos(x.portions)||1,time:pos(x.time),ing:str(x.ing,6000),steps:str(x.steps,12000),link:str(x.link,600),kcal:pos(x.kcal),est:!!x.est,fav:!!x.fav}));
  for(const d in o.days){
    if(!isDate(d)) continue;
    const s = o.days[d]||{}, sid = x => /^[a-z0-9]+$/.test(x||'') ? x : undefined;
    r.days[d] = {
      w:(Array.isArray(s.w)?s.w:[]).filter(x=>x&&Object.hasOwn(SPORTS,x.type)).map(x=>({id:sid(x.id)||uid(),sid:sid(x.sid),type:x.type,title:str(x.title,120),time:/^\d\d:\d\d$/.test(x.time)?x.time:'',min:pos(x.min),inten:[0,1,2].includes(x.inten)?x.inten:1,km:pos(x.km),kcal:pos(x.kcal),est:!!x.est,cal:!!x.cal||undefined,note:str(x.note,2000),done:!!x.done})),
      m:(Array.isArray(s.m)?s.m:[]).filter(x=>x&&Object.hasOwn(SLOTS,x.slot)&&x.title).map(x=>({id:sid(x.id)||uid(),sid:sid(x.sid),slot:x.slot,title:str(x.title,160),kcal:pos(x.kcal),est:!!x.est,ing:str(x.ing,2000),rid:okid(x.rid),note:str(x.note,2000),done:!!x.done})),
      steps:pos(s.steps), water:pos(s.water), weight:pos(s.weight), note:str(s.note,4000)
    };
  }
  return r;
}
let S = fresh(), broken = false;
try { const raw = localStorage.getItem(KEY); if(raw) S = clean(JSON.parse(raw)); }
catch(e){ broken = true; try{ localStorage.setItem(KEY+'-defekt', localStorage.getItem(KEY)); }catch(_){} }

function save(){
  for(const d in S.days){ const x=S.days[d]; if(!x.w.length&&!x.m.length&&!x.steps&&!x.water&&!x.weight&&!x.note) delete S.days[d]; }
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch(e){ toast('Speichern hat nicht geklappt. Bitte Browser-Speicher prüfen.'); return false; }
}
const EMPTY = Object.freeze({w:[],m:[],steps:null,water:null,weight:null,note:''});
const day = d => S.days[d] || EMPTY;
const mut = d => S.days[d] || (S.days[d] = {w:[],m:[],steps:null,water:null,weight:null,note:''});
const real = d => day(d).w.filter(x=>x.type!=='rest');
const sortW = a => [...a].sort((x,y)=>(x.time||'99').localeCompare(y.time||'99'));
const slotKeys = Object.keys(SLOTS);
const sortM = a => [...a].sort((x,y)=>slotKeys.indexOf(x.slot)-slotKeys.indexOf(y.slot));
const wname = x => x.title || SPORTS[x.type][1];
const kc = x => x.kcal ? (x.est?'ca. ':'')+de(x.kcal)+' kcal' : '';
const recipe = id => id && S.recipes.find(r=>r.id===id);
const kgNow = () => { const d=Object.keys(S.days).filter(k=>S.days[k].weight).sort().at(-1); return d?S.days[d].weight:S.goals.kg; };
function interp(t,v){ if(v<=t[0][0]) return t[0][1]; for(let i=1;i<t.length;i++) if(v<=t[i][0]){ const [a,b]=t[i-1],[c,d]=t[i]; return b+(d-b)*(v-a)/(c-a); } return t.at(-1)[1]; }
/* kcal = MET × 3,5 × Gewicht ÷ 200 × Minuten */
function burn(type,min,inten,km,kg){
  if(!min||!kg||type==='rest') return null;
  const m=SPORTS[type][2]; let met=m[inten??1], t=m[3], v=km?km/(min/60):0;
  if(t&&v>=1&&v<=60){ if(t==='run'&&v<6.4) t='walk'; else if(t==='walk'&&v>8) t='run'; met=interp(SPEED[t],v); }
  return Math.round(met*3.5*kg/200*min);
}
const wsub = x => [x.time&&x.time+' Uhr', x.min&&de(x.min)+' Min.', x.km&&de(x.km,2)+' km', kc(x), x.title&&SPORTS[x.type][1], x.note].filter(Boolean).join(', ');

/* ---------- Fotos (IndexedDB) ---------- */
const PK = new Set(), PU = {}; let pdb;
const pOpen = () => pdb ??= new Promise((ok,no)=>{ const r=indexedDB.open('schnobbies-year-photos',1); r.onupgradeneeded=()=>r.result.createObjectStore('p'); r.onsuccess=()=>ok(r.result); r.onerror=()=>{pdb=null;no(r.error);}; });
const pTx = async (mode,fn) => { const db=await pOpen(); return new Promise((ok,no)=>{ const t=db.transaction('p',mode), q=fn(t.objectStore('p')); t.oncomplete=()=>ok(q.result); t.onerror=t.onabort=()=>no(t.error); }); };
const pGet = k => pTx('readonly',s=>s.get(k));
const pDrop = k => { if(PU[k]){ URL.revokeObjectURL(PU[k]); delete PU[k]; } };
const pPut = async (k,b) => { await pTx('readwrite',s=>s.put(b,k)); pDrop(k); PK.add(k); };
const pDel = async k => { await pTx('readwrite',s=>s.delete(k)); pDrop(k); PK.delete(k); };
async function hydrate(){ for(const i of document.querySelectorAll('img[data-photo]:not([src])')){ const k=i.dataset.photo; try{ if(!PU[k]){ const b=await pGet(k); if(b&&!PU[k]) PU[k]=URL.createObjectURL(b); } if(PU[k]) i.src=PU[k]; }catch(_){} } }
function shrink(file){ return new Promise((ok,no)=>{ const u=URL.createObjectURL(file), i=new Image();
  i.onload=()=>{ const f=Math.min(1,1400/Math.max(i.naturalWidth,i.naturalHeight)), c=document.createElement('canvas'); c.width=Math.round(i.naturalWidth*f); c.height=Math.round(i.naturalHeight*f); c.getContext('2d').drawImage(i,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(b=>b?ok(b):no(new Error('bild')),'image/jpeg',.85); };
  i.onerror=()=>{ URL.revokeObjectURL(u); no(new Error('bild')); }; i.src=u; }); }

/* ---------- Ansicht ---------- */
let last = today();
const ui = { tab:'heute', d:last, month:last.slice(0,7), mode:'w', plan:last, pmonth:last.slice(0,7), q:'', rs:'all', a:null, b:null, wd:null };
const shiftM = (m,n) => { const [y,k]=m.split('-').map(Number); return iso(new Date(y,k-1+n,1,12)).slice(0,7); };
const mName = m => `${MON[+m.slice(5)-1]} ${m.slice(0,4)}`;
const mDays = m => { const n = new Date(+m.slice(0,4),+m.slice(5),0).getDate(); return Array.from({length:n},(_,i)=>`${m}-${pad(i+1)}`); };
const pager = (label,sub,act,what) => `<div class="pager"><button class="icon" data-act="${act}" data-n="-1" aria-label="${what} zurück">${ic('l')}</button><button class="mid" data-act="${act}" data-n="0" aria-label="${esc(label)}, zurück zu heute">${esc(label)}${sub?`<small>${esc(sub)}</small>`:''}</button><button class="icon" data-act="${act}" data-n="1" aria-label="${what} vor">${ic('r')}</button></div>`;
const gear = `<button class="icon" data-act="settings" aria-label="Einstellungen">${ic('set')}</button>`;

function row(kind,x,d){
  const can = d<=today() && x.type!=='rest';
  const em = kind==='w'?SPORTS[x.type][0]:SLOTS[x.slot][0], name = kind==='w'?wname(x):x.title;
  const sub = kind==='w'?wsub(x):[SLOTS[x.slot][1],kc(x),recipe(x.rid)?'Rezept ansehen':x.note].filter(Boolean).join(', ');
  return `<div class="row${x.done?' done':''}"><span class="em" aria-hidden="true">${em}</span><button class="tx" data-act="${kind==='m'&&recipe(x.rid)?'mealrecipe':'edit'}" data-k="${kind}" data-id="${x.id}" data-d="${d}"><strong>${esc(name)}</strong>${sub?`<span>${esc(sub)}</span>`:''}</button>${can?`<button class="chk" role="checkbox" aria-checked="${x.done}" aria-label="${esc(name)} erledigt" data-act="check" data-k="${kind}" data-id="${x.id}" data-d="${d}"><i>${ic('c')}</i></button>`:''}</div>`;
}
function workoutBlock(d){
  const w = sortW(day(d).w), k = w.reduce((a,x)=>a+(x.kcal||0),0);
  return `<section><div class="sh"><h2>Workouts</h2>${k?`<span class="muted small num" style="margin-left:auto">ca. ${de(k)} kcal</span>`:''}${w.length?`<button class="btn" data-act="new" data-k="w" data-d="${d}">Hinzufügen</button>`:''}</div>${w.length
    ? `<div class="card list">${w.map(x=>row('w',x,d)).join('')}</div>`
    : `<div class="card empty"><div class="big" aria-hidden="true">👟</div><p>Noch kein Workout geplant.</p><button class="btn main" data-act="new" data-k="w" data-d="${d}">Workout planen</button></div>`}</section>`;
}
function mealBlock(d){
  const m = sortM(day(d).m), k = m.reduce((a,x)=>a+(x.kcal||0),0);
  return `<section><div class="sh"><h2>Mahlzeiten</h2>${k?`<span class="muted small num">${m.some(x=>x.est)?'ca. ':''}${de(k)} kcal</span>`:''}</div><div class="card list">${slotKeys.map(s=>{
    const it = m.filter(x=>x.slot===s);
    return it.map(x=>row('m',x,d)).join('') + (!it.length||s==='s' ? `<button class="addrow" data-act="new" data-k="m" data-slot="${s}" data-d="${d}"><span class="em" aria-hidden="true">${SLOTS[s][0]}</span>${it.length?'Weiterer Snack':SLOTS[s][1]}<b>Planen</b></button>`:'');
  }).join('')}</div></section>`;
}
function summary(d){
  const all = [...real(d),...day(d).m], n = all.length, k = all.filter(x=>x.done).length;
  const mo = monday(d), wk = Array.from({length:7},(_,i)=>real(add(mo,i))).flat(), wd = wk.filter(x=>x.done).length;
  const rest = day(d).w.some(x=>x.type==='rest'), fut = d>today();
  const t = !n ? (rest?'Ruhetag. Heute wird erholt.':'Noch nichts geplant') : fut ? `${n} ${n===1?'Punkt':'Punkte'} geplant` : k===n ? 'Alles erledigt!' : `${k} von ${n} erledigt`;
  return `<strong>${d!==today()&&rest&&!n?'Ruhetag':t}</strong>${n&&!fut?`<div class="bar"><b style="width:${k/n*100}%"></b></div>`:''}<div class="wk">KW ${kw(d)}: ${wd} von ${S.goals.perWeek} Workouts geschafft${mo===monday(today())&&streak()>1?`, Ziel ${streak()} Wochen in Folge erreicht`:''}</div>`;
}
const GL = 0.25;
function waterCard(d){
  const v=day(d).water||0, g=S.goals.water, n=Math.max(Math.ceil(g/GL-1e-6),Math.ceil(v/GL-1e-6)), ok=v>=g-1e-6, left=g-v;
  const cols=n<=8?n:n<=20?Math.ceil(n/2):10;
  return `<div class="wtop"><div><strong style="font-size:22px" class="num">${de(v,2)} l</strong> <span class="muted">von ${de(g,2)} l</span></div>${ok?'<span class="tag">Ziel erreicht</span>':`<span class="muted small num">noch ${de(left,2)} l</span>`}</div>
  <div class="glasses" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${Array.from({length:n},(_,i)=>`<button class="glass${v>=(i+1)*GL-1e-6?' full':''}" data-act="glass" data-i="${i}" aria-label="${de((i+1)*GL,2)} Liter"><svg viewBox="0 0 24 30" aria-hidden="true"><path class="w" d="M4.4 9h15.2l-1.7 17.6a1 1 0 0 1-1 .9H7.1a1 1 0 0 1-1-.9z"/><path class="o" d="M3 2h18l-2.3 25a2 2 0 0 1-2 1.8H7.3a2 2 0 0 1-2-1.8z"/></svg></button>`).join('')}</div>
  <div class="wtop"><span class="muted small">1 Glas = 0,25 l</span><div style="display:flex;gap:8px"><button class="btn" data-act="water" data-n="-0.25" aria-label="0,25 Liter weniger">−</button><button class="btn" data-act="water" data-n="0.25" aria-label="0,25 Liter mehr">+ 1 Glas</button></div></div>`;
}
function photoCard(d){
  return PK.has(d) ? `<button class="pday" data-act="viewphoto" data-d="${d}"><img data-photo="${d}" alt="Progress-Foto vom ${long(d)}"></button>`
    : `<button class="pempty" data-act="addphoto" data-d="${d}"><span style="font-size:30px" aria-hidden="true">📸</span><b>Foto aufnehmen oder auswählen</b><span class="muted small">Bleibt nur auf diesem Gerät</span></button>`;
}

const wDone = mo => { let n=0; for(let i=0;i<7;i++) n+=real(add(mo,i)).filter(x=>x.done).length; return n; };
/* Wochen in Folge mit erreichtem Workout-Ziel. Die laufende Woche zählt erst, wenn sie geschafft ist. */
function streak(){ let mo=monday(today()), n=0; if(wDone(mo)>=S.goals.perWeek) n++; for(mo=add(mo,-7);wDone(mo)>=S.goals.perWeek;mo=add(mo,-7)) n++; return n; }
const state = d => { const a=[...real(d),...day(d).m], k=a.filter(x=>x.done).length; return !a.length?'':k===a.length?'ok':k?'hf':'p'; };
function weekBar(d){ const mo=monday(d); return `<div class="week">${WD.map((n,i)=>{ const x=add(mo,i), s=state(x); return `<button data-act="goday" data-d="${x}" class="${s==='ok'?'ok':s?'p':''}" aria-pressed="${x===d}" aria-label="${long(x)}${s==='ok'?', alles erledigt':s?', geplant':''}">${n}<b class="num">${+x.slice(8)}</b><i></i></button>`; }).join('')}</div>`; }
function backupCard(){
  const n=Object.keys(S.days).length, t=today();
  if(n<7||(S.backup&&diff(S.backup,t)<30)||(S.snooze&&S.snooze>t)) return '';
  return `<section><div class="card"><strong>Zeit für eine Sicherung</strong><p class="muted small" style="margin:2px 0 12px">${S.backup?`Die letzte ist vom ${fmt(S.backup,{day:'numeric',month:'long'})}.`:'Du hast noch keine gespeichert.'} Alle Einträge liegen nur auf diesem Gerät.</p><div class="two"><button class="btn main" data-act="settings" data-to="backup">Sichern</button><button class="btn line" data-act="snooze">Später</button></div></div></section>`;
}
function viewHeute(){
  const d = ui.d, t = today(), D = day(d), rel = diff(t,d);
  const relT = rel===0?'Heute':rel===-1?'Gestern':rel===1?'Morgen':fmt(d,{weekday:'long'});
  const n0 = diff(`${YEAR}-01-01`,t), left = -n0;
  const yl = n0<0 ? `Noch ${pl(left,'Tag','Tage')} bis zum Start` : n0>364 ? 'Geschafft: 365 Tage 2027' : `Tag ${n0+1} von 365`;
  const months = MON.map((m,i)=>{ const f=`${YEAR}-${pad(i+1)}`, len=mDays(f).length, p=t.slice(0,7)>f?100:t.slice(0,7)===f?+t.slice(8)/len*100:0;
    return `<button data-act="gomonth" data-m="${f}" class="${t.slice(0,7)===f?'now':''}" aria-label="${m} ansehen"><i><b style="width:${p}%"></b></i>${m[0]}</button>`; }).join('');
  return `<header><div class="wrap"><div class="top"><span class="brand">Schnobbies Year</span>${gear}</div><h1 class="year">2027</h1><div class="yline"><span>${yl}</span></div><div class="months">${months}</div></div></header>
  <main class="wrap"><div style="margin-top:12px">${pager(relT,rel>=-1&&rel<=1?long(d):fmt(d,{day:'numeric',month:'long',year:'numeric'}),'dnav','Tag')}${weekBar(d)}</div>
  <div class="sum" id="sum" style="margin-top:12px">${summary(d)}</div>
  ${wdi(d)===6&&d<=t&&!D.weight?`<section><div class="card wtop"><div><strong>Wiegetag</strong><div class="muted small">Für diesen Sonntag fehlt noch dein Gewicht.</div></div><button class="btn main" data-act="goweight" data-d="${d}">Eintragen</button></div></section>`:''}
  ${workoutBlock(d)}${mealBlock(d)}
  ${d<=t?`<section><div class="sh"><h2>Wasserziel</h2></div><div class="card" id="water">${waterCard(d)}</div></section>
  <section><div class="sh"><h2>Tageswerte</h2></div><div class="card vals">
    <div class="val"><label for="v-steps">Schritte<small>Ziel ${de(S.goals.steps)}</small></label><input class="in num" id="v-steps" data-val="steps" inputmode="numeric" autocomplete="off" placeholder="0" value="${D.steps?de(D.steps):''}"></div>
  </div></section>`:''}
  ${d<=t?`<section><div class="sh"><h2>Progress-Foto</h2></div>${photoCard(d)}</section>`:''}
  <section><div class="sh"><h2><label for="v-note">Notiz</label></h2></div><textarea class="in" id="v-note" data-val="note" maxlength="4000" placeholder="Wie lief der Tag?">${esc(D.note)}</textarea></section>${d===t?backupCard():''}</main>`;
}

function calendar(m,cell){
  const ds = mDays(m);
  return `<div class="cal">${WD.map(w=>`<div class="wd">${w}</div>`).join('')}${'<span></span>'.repeat(wdi(ds[0]))}${ds.map(cell).join('')}</div>`;
}
const segs = () => `<div class="seg three">${[['w','Workouts'],['m','Mahlzeiten'],['j','Jahr']].map(([k,n])=>`<button data-act="mode" data-m="${k}" aria-pressed="${ui.mode===k}">${n}</button>`).join('')}</div>`;
function weekRows(m){
  const ds=mDays(m), t=today(), out=[];
  for(let mo=monday(ds[0]);mo<=ds.at(-1)&&mo<=t;mo=add(mo,7)){
    const d=Array.from({length:7},(_,i)=>add(mo,i)), W=d.flatMap(real), k=W.filter(x=>x.done), M=d.flatMap(x=>day(x).m), st=d.map(x=>day(x).steps).filter(Boolean), wa=d.filter(x=>(day(x).water||0)>=S.goals.water-1e-6).length;
    if(!W.length&&!M.length&&!st.length&&!wa) continue; const g=S.goals.perWeek;
    out.unshift(`<div class="wkr"><strong>KW ${kw(mo)}</strong><div><strong class="num">${k.length} von ${g} Workouts</strong><p class="num">${[k.length&&de(k.reduce((a,x)=>a+(x.min||0),0))+' Min.',M.length&&`${M.filter(x=>x.done).length}/${M.length} Mahlzeiten`,st.length&&'Ø '+de(st.reduce((a,b)=>a+b,0)/st.length)+' Schritte',wa&&`${wa}× Wasserziel`].filter(Boolean).join(', ')}</p><div class="goalbar"><b style="width:${Math.min(100,k.length/g*100)}%"></b></div></div></div>`);
  } return out.join('');
}
function yearView(){
  const t=today(), all=Object.keys(S.days).filter(d=>d.startsWith(YEAR+'-')&&d<=t), W=all.flatMap(real).filter(x=>x.done), M=all.flatMap(d=>day(d).m).filter(x=>x.done);
  const full=all.filter(d=>state(d)==='ok').length, km=W.reduce((a,x)=>a+(x.km||0),0), st=all.reduce((a,d)=>a+(day(d).steps||0),0);
  return `<div class="card" style="margin-top:12px;padding:14px 12px"><div class="yr">${MON.map((n,i)=>{ const m=`${YEAR}-${pad(i+1)}`, ds=mDays(m); return `<button data-act="gomonth" data-m="${m}" aria-label="${n} ansehen">${n[0]}</button>${Array.from({length:31},(_,j)=>{ const d=ds[j]; if(!d) return '<i class="x"></i>'; const s=state(d); return `<i class="${s==='p'?'pl':s}${d===t?' now':''}"></i>`; }).join('')}`; }).join('')}</div>
  <div class="key"><span><i class="s1"></i>geplant</span><span><i class="s2"></i>teilweise</span><span><i class="s3"></i>alles erledigt</span></div></div>
  <section><div class="sh"><h2>2027 bisher</h2></div><div class="card facts"><div><strong class="num">${de(W.length)}</strong><span>Workouts</span></div><div><strong class="num">${de(W.reduce((a,x)=>a+(x.min||0),0)/60,1)}</strong><span>Trainingsstunden</span></div><div><strong class="num">${de(full)}</strong><span>Tage komplett erledigt</span></div><div><strong class="num">${de(M.length)}</strong><span>Mahlzeiten nach Plan</span></div><div><strong class="num">${de(st)}</strong><span>Schritte</span></div><div><strong class="num">${de(km,1)}</strong><span>Kilometer</span></div></div></section>`;
}
function viewMonat(){
  if(ui.mode==='j') return `<header><div class="wrap"><div class="top"><span class="brand">2027 – Schnobbies Year</span>${gear}</div><h1 class="title">Jahr</h1></div></header><main class="wrap">${segs()}${yearView()}</main>`;
  const m = ui.month, ds = mDays(m), t = today(), W = ds.flatMap(real), wd = W.filter(x=>x.done);
  const M = ds.flatMap(d=>day(d).m), md = M.filter(x=>x.done), st = ds.map(d=>day(d).steps).filter(Boolean);
  const isW = ui.mode==='w';
  const cal = calendar(m,d=>{
    const D = day(d); let c='',full=false,desc='';
    if(isW){ const w=real(d); full = w.length>0&&w.every(x=>x.done); const a=sortW(D.w); c = a.length?`<span class="e" aria-hidden="true">${SPORTS[a[0].type][0]}</span>${a.length>1?`<span style="font-size:12px;line-height:1">+${a.length-1}</span>`:''}`:''; desc=a.map(wname).join(', ')||'kein Workout'; }
    else { full = D.m.length>0&&D.m.every(x=>x.done); c = `<span class="dots">${slotKeys.map(s=>{const i=D.m.filter(x=>x.slot===s);return `<i class="${!i.length?'no':i.every(x=>x.done)?'on':''}"></i>`}).join('')}</span>`; desc=D.m.length+' Mahlzeiten geplant'; }
    return `<button class="day${full?' full':''}${d===t?' today':''}" data-act="goplan" data-d="${d}" aria-label="${esc(long(d)+': '+desc)}">${+d.slice(8)}${c}</button>`;
  });
  const by = {}; W.forEach(x=>{const b=by[x.type]??={n:0,k:0,min:0};b.n++;if(x.done){b.k++;b.min+=x.min||0}});
  const sports = Object.entries(by).sort((a,b)=>b[1].k-a[1].k||b[1].n-a[1].n);
  const days = ds.filter(d=>(isW?day(d).w:day(d).m).length);
  return `<header><div class="wrap"><div class="top"><span class="brand">2027 – Schnobbies Year</span>${gear}</div><h1 class="title">Monat</h1><div style="margin-top:6px">${pager(mName(m),'','mnav','Monat')}</div></div></header>
  <main class="wrap"><div class="card facts" style="margin-top:16px">
    <div><strong class="num">${wd.length} / ${W.length}</strong><span>Workouts erledigt</span></div>
    <div><strong class="num">${de(wd.reduce((a,x)=>a+(x.min||0),0))}</strong><span>Trainingsminuten</span></div>
    <div><strong class="num">${md.length} / ${M.length}</strong><span>Mahlzeiten nach Plan</span></div>
    <div><strong class="num">${st.length?de(st.reduce((a,b)=>a+b,0)/st.length):'–'}</strong><span>Schritte im Schnitt</span></div>
    <div><strong class="num">${de(wd.reduce((a,x)=>a+(x.kcal||0),0))}</strong><span>kcal beim Training, geschätzt</span></div>
    <div><strong class="num">${ds.filter(d=>(day(d).water||0)>=S.goals.water-1e-6).length}</strong><span>Tage mit Wasserziel</span></div></div>
  ${segs()}
  <div class="card" style="margin-top:12px;padding:12px">${cal}<div class="key"><span><i class="y"></i>alles erledigt</span>${isW?'<span><i></i>geplant oder offen</span>':'<span><i class="c"></i>geplant</span><span><i class="c on"></i>gegessen</span>'}</div></div>
  <div class="acts"><button class="btn" data-act="post" data-p="w">Wochen-Post</button><button class="btn" data-act="post" data-p="m">Monats-Post</button></div>
  ${weekRows(m)?`<section><div class="sh"><h2>Woche für Woche</h2></div><div class="card" style="padding:0">${weekRows(m)}</div></section>`:''}
  ${isW&&sports.length?`<section><div class="sh"><h2>Nach Sportart</h2></div><div class="card" style="padding:8px 16px">${sports.map(([k,b])=>`<div class="sport"><span class="em" aria-hidden="true">${SPORTS[k][0]}</span>${SPORTS[k][1]}<span class="r num">${b.k} von ${b.n}${b.min?`, ${de(b.min)} Min.`:''}</span></div>`).join('')}</div></section>`:''}
  <section><div class="sh"><h2>${isW?'Alle Workouts':'Speiseplan'}</h2></div>${days.length?`<div class="card list">${days.map(d=>`<button class="dgroup" data-act="goplan" data-d="${d}"><h3>${short(d)}</h3>${(isW?sortW(day(d).w):sortM(day(d).m)).map(x=>`<p><span aria-hidden="true">${isW?SPORTS[x.type][0]:SLOTS[x.slot][0]}</span><span>${esc(isW?wname(x):x.title)}</span>${isW&&x.min?`<em>${de(x.min)} Min.</em>`:!isW&&x.kcal?`<em>${kc(x)}</em>`:''}${x.done?'<mark>erledigt</mark>':''}</p>`).join('')}</button>`).join('')}</div>`
    :`<div class="card empty"><div class="big" aria-hidden="true">${isW?'🗓️':'🍽️'}</div><p>Für ${mName(m)} ${isW?'sind noch keine Workouts':'ist noch kein Essen'} geplant.</p><button class="btn main" data-act="goplan" data-d="${t.slice(0,7)===m?t:ds[0]}">Zur Planung</button></div>`}</section></main>`;
}
function weight(p){
  const a=p[0],z=p[p.length-1],df=z[1]-a[1];
  if(p.length<2) return `<strong>${de1(a[1])} kg</strong> <span class="muted">am ${short(a[0])}</span>`;
  const v=p.map(x=>x[1]),lo=Math.min(...v),hi=Math.max(...v),sp=Math.max(hi-lo,1),span=Math.max(diff(a[0],z[0]),1);
  const pt=p.map(([d,k])=>[8+diff(a[0],d)/span*284,12+(1-(k-lo)/sp)*66]);
  return `<div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline"><strong style="font-size:26px;letter-spacing:-.04em" class="num">${de1(z[1])} kg</strong><span class="muted small num">${Math.abs(df)<.05?'unverändert':(df>0?'+':'−')+de1(Math.abs(df))+' kg'} seit ${fmt(a[0],{day:'numeric',month:'short'})}</span></div>
  <svg viewBox="0 0 300 90" style="width:100%;display:block;margin-top:8px" role="img" aria-label="Gewichtsverlauf von ${de1(a[1])} bis ${de1(z[1])} kg"><polyline points="${pt.map(q=>q.map(n=>n.toFixed(1)).join()).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pt.at(-1)[0]}" cy="${pt.at(-1)[1]}" r="5.5" style="fill:var(--accent);stroke:currentColor" stroke-width="2.5"/></svg>`;
}
function viewPlan(){
  const m = ui.pmonth, t = today(), p = ui.plan;
  const cal = calendar(m,d=>{ const D=day(d),w=sortW(D.w),lab=[...w.map(wname),D.m.length?D.m.length+' Mahlzeiten':''].filter(Boolean).join(', ')||'nichts geplant';
    return `<button class="day${d===t?' today':''}${d===p?' sel':''}" data-act="pick" data-d="${d}" aria-pressed="${d===p}" aria-label="${esc(long(d)+': '+lab)}">${+d.slice(8)}<span class="e" aria-hidden="true">${w.slice(0,2).map(x=>SPORTS[x.type][0]).join('')}</span><span class="mdot">${'<i></i>'.repeat(Math.min(D.m.length,4))}</span></button>`; });
  return `<header><div class="wrap"><div class="top"><span class="brand">2027 – Schnobbies Year</span>${gear}</div><h1 class="title">Planung</h1><div style="margin-top:6px">${pager(mName(m),'','pnav','Monat')}</div></div></header>
  <main class="wrap"><div class="card" style="margin-top:16px;padding:12px">${cal}<div class="key"><span>Punkte = geplante Mahlzeiten</span></div></div>
  <div id="pday" style="scroll-margin-top:12px;margin-top:24px"><h2 style="font-size:24px;letter-spacing:-.03em">${long(p)}</h2><span class="muted small">KW ${kw(p)}${p===t?', heute':''}</span></div>
  ${workoutBlock(p)}${mealBlock(p)}
  <div class="acts"><button class="btn line" data-act="copyday">Tag kopieren</button><button class="btn line" data-act="copyweek">Woche kopieren</button></div>
  <section><div class="sh"><h2>Für KW ${kw(p)}</h2></div><div class="stack"><button class="btn main" data-act="shop">Einkaufsliste</button><button class="btn" data-act="suggest">Freie Abendessen aus Rezepten füllen</button><button class="btn" data-act="calendar">Workouts in den iPhone-Kalender</button></div></section></main>`;
}
/* ---------- Gewicht: nur sonntags ---------- */
const sunday = s => add(s,-(wdi(s)+1)%7);
const weights = () => Object.keys(S.days).filter(d=>S.days[d].weight).sort().map(d=>[d,S.days[d].weight]);
const wAt = d => { const p=weights().filter(x=>x[0]<=d&&diff(x[0],d)<7).at(-1); return p?p[1]:null; };
const sgn = n => Math.abs(n)<.05?'±0,0':(n>0?'+':'−')+de1(Math.abs(n));
function viewGewicht(){
  const t=today(), p=weights(), a=p[0], z=p.at(-1), v=p.at(-2), g=S.goals.target, cur=sunday(t); if(!ui.wd||ui.wd>cur) ui.wd=cur;
  const d=ui.wd, has=day(d).weight, nx=add(cur,7);
  return `<header><div class="wrap"><div class="top"><span class="brand">2027 – Schnobbies Year</span>${gear}</div><h1 class="title">Gewicht</h1></div></header><main class="wrap">
  <div class="card" style="margin-top:16px"><div class="pager" style="margin:0 -8px 10px"><button class="icon" data-act="wnav" data-n="-7" aria-label="Sonntag davor">${ic('l')}</button><div style="text-align:center"><strong>${d===t?'Heute ist Wiegetag':fmt(d,{weekday:'long',day:'numeric',month:'long'})}</strong><div class="muted small">${d===t?long(d):'KW '+kw(d)+(has?', eingetragen':', noch offen')}</div></div>${d<cur?`<button class="icon" data-act="wnav" data-n="7" aria-label="Sonntag danach">${ic('r')}</button>`:'<span class="icon"></span>'}</div>
  <div style="display:flex;gap:10px"><input class="in num" id="w-kg" aria-label="Gewicht in kg" inputmode="decimal" autocomplete="off" placeholder="Gewicht in kg" value="${has?de1(has):''}"><button class="btn main" data-act="saveweight">Speichern</button></div>
  <p class="muted small" style="margin-top:10px">Nächster Wiegetag: ${long(nx)}</p></div>
  ${z?`<div class="card facts" style="margin-top:16px"><div><strong class="num">${de1(z[1])} kg</strong><span>am ${short(z[0])}</span></div><div><strong class="num">${v?sgn(z[1]-v[1])+' kg':'–'}</strong><span>zur Messung davor</span></div><div><strong class="num">${p.length>1?sgn(z[1]-a[1])+' kg':'–'}</strong><span>seit ${short(a[0])}</span></div><div>${g?`<strong class="num">${z[1]<=g+.04?'Erreicht':de1(z[1]-g)+' kg'}</strong><span>${z[1]<=g+.04?'Ziel':'bis zum Ziel'} ${de1(g)} kg</span>`:`<button class="btn" data-act="settings">Ziel festlegen</button>`}</div></div>
  ${p.length>1?`<section><div class="sh"><h2>Verlauf</h2></div><div class="card">${weight(p)}</div></section>`:''}
  <section><div class="sh"><h2>Alle Messungen</h2></div><div class="card" style="padding:4px 0">${p.map((x,i)=>`<div class="hist"><span>${fmt(x[0],{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'})}</span><strong class="num">${de1(x[1])} kg</strong><span class="d num">${i?sgn(x[1]-p[i-1][1]):'Start'}</span><button class="icon" data-act="delweight" data-d="${x[0]}" aria-label="Messung vom ${long(x[0])} löschen">${ic('x')}</button></div>`).reverse().join('')}</div></section>`
  :`<p class="muted" style="text-align:center;margin-top:20px">Nach deiner ersten Messung siehst du hier den Verlauf.</p>`}</main>`;
}
const SLOTN = k => SLOTS[k][1];
function recipeList(){
  const q=ui.q.trim().toLowerCase(), l=S.recipes.filter(r=>(ui.rs==='all'||(ui.rs==='fav'?r.fav:r.slot===ui.rs))&&(!q||(r.title+' '+r.ing).toLowerCase().includes(q))).sort((a,b)=>b.fav-a.fav||a.title.localeCompare(b.title,'de'));
  return l.length?`<div class="card list">${l.map(r=>`<button class="rc" data-act="recipe" data-id="${r.id}"><span class="em" aria-hidden="true">${SLOTS[r.slot][0]}</span><div><strong>${esc(r.title)}${r.fav?' <span class="tag" style="font-size:12px">Liebling</span>':''}</strong><span class="s">${[SLOTN(r.slot),kc(r)&&kc(r)+' pro Portion',r.time&&de(r.time)+' Min.'].filter(Boolean).join(', ')}</span></div></button>`).join('')}</div>`:`<div class="card empty"><p>Kein passendes Rezept gefunden.</p></div>`;
}
function viewRezepte(){
  const n=S.recipes.length;
  return `<header><div class="wrap"><div class="top"><span class="brand">2027 – Schnobbies Year</span>${gear}</div><h1 class="title">Rezepte</h1></div></header>
  <main class="wrap">${n?`<div style="margin-top:16px"><button class="btn main" style="width:100%;min-height:50px" data-act="newrecipe">Rezept eintragen</button><button class="btn line" style="width:100%;min-height:50px;margin-top:10px" data-act="importrecipes">Rezepte importieren</button></div>
  <div style="margin-top:12px"><input class="in" id="q" type="search" autocomplete="off" aria-label="Rezepte durchsuchen" placeholder="Name oder Zutat suchen" value="${esc(ui.q)}"></div>
  <div class="chips scr" style="margin:12px -16px;padding:0 16px">${[['all','Alle'],['fav','Lieblinge'],['a','Abendessen'],['m','Mittagessen'],['f','Frühstück'],['s','Snack']].map(([k,t])=>`<button data-act="rs" data-v="${k}" aria-pressed="${ui.rs===k}">${t}</button>`).join('')}</div><div id="rlist">${recipeList()}</div>`
  :`<div class="card empty" style="margin-top:16px"><div class="big" aria-hidden="true">🍲</div><p>Trage hier deine Lieblingsrezepte ein. Danach kannst du sie auf „Heute“ und in der Planung auswählen.</p><button class="btn main" data-act="newrecipe">Erstes Rezept eintragen</button><div style="margin-top:10px"><button class="btn line" data-act="importrecipes">Rezepte importieren</button></div></div>`}</main>`;
}
function viewFotos(){
  const k=[...PK].sort(), t=today();
  if(!PK.has(ui.a)) ui.a=k[0]; if(!PK.has(ui.b)) ui.b=k.at(-1);
  const side=(id,v)=>{ const w=wAt(v); return `<div><div class="im"><img data-photo="${v}" alt="Foto vom ${long(v)}"></div><select class="in" data-cmp="${id}" aria-label="${id==='a'?'Vorher':'Nachher'}: Datum wählen">${k.map(d=>`<option value="${d}"${d===v?' selected':''}>${fmt(d,{day:'2-digit',month:'2-digit',year:'numeric'})}</option>`).join('')}</select>${w?`<p class="muted small num">${de1(w)} kg</p>`:''}</div>`; };
  return `<header><div class="wrap"><div class="top"><span class="brand">2027 – Schnobbies Year</span>${gear}</div><h1 class="title">Fotos</h1></div></header><main class="wrap">
  ${PK.has(t)?'':`<div style="margin-top:16px"><button class="pempty" data-act="addphoto" data-d="${t}"><span style="font-size:30px" aria-hidden="true">📸</span><b>Foto von heute hinzufügen</b><span class="muted small">Bleibt nur auf diesem Gerät</span></button></div>`}
  ${k.length>1?`<section><div class="sh"><h2>Vorher und nachher</h2></div><div class="card cmp">${side('a',ui.a)}${side('b',ui.b)}</div></section>`:''}
  ${k.length?`<section><div class="sh"><h2>Alle Fotos</h2><span class="muted small">${pl(k.length,'Foto','Fotos')}</span></div><div class="pg">${k.reverse().map(d=>`<button data-act="viewphoto" data-d="${d}"><img data-photo="${d}" alt="Foto vom ${long(d)}"><span>${fmt(d,{day:'2-digit',month:'2-digit'})}</span></button>`).join('')}</div></section>`:'<p class="muted" style="text-align:center;margin-top:16px">Ab dem zweiten Foto kannst du hier vergleichen.</p>'}</main>`;
}
function theme(){ document.documentElement.dataset.theme=S.theme; $('meta[name=theme-color]').content=THEMES[S.theme][3][0]; }
function render(top){
  const y = scrollY;
  $('#app').innerHTML = ui.tab==='heute'?viewHeute():({monat:viewMonat,plan:viewPlan,rez:viewRezepte,foto:viewFotos,gew:viewGewicht})[ui.tab]();
  $('#nav').innerHTML = [['heute','Heute'],['monat','Monat'],['plan','Planung'],['rez','Rezepte'],['gew','Gewicht'],['foto','Fotos']].map(([k,n])=>`<button data-act="tab" data-t="${k}"${ui.tab===k?' aria-current="page"':''}>${ic(k)}${n}</button>`).join('');
  scrollTo(0,top?0:y); hydrate();
}

/* ---------- Hinweis mit Rückgängig ---------- */
let tt, undo = null, undoPh = [];
function toast(msg,snap){
  undo = snap||null; undoPh = []; const e=$('#toast');
  e.innerHTML = `<span>${esc(msg)}</span>${snap?'<button data-act="undo">Rückgängig</button>':''}`; e.hidden=false;
  clearTimeout(tt); tt=setTimeout(()=>{e.hidden=true;undo=null},snap?7000:3500);
}

/* ---------- Eingabeblatt ---------- */
let F = null; const sheet = $('#sheet');
function open(title,body){
  sheet.innerHTML = `<div class="shead"><h2 id="sheet-title" tabindex="-1">${esc(title)}</h2><button class="icon" data-act="close" aria-label="Schließen">${ic('x')}</button></div><div class="sbody">${body}</div>`;
  if(!sheet.open){ sheet.showModal(); $('#sheet-title').focus({preventScroll:true}); } sheet.scrollTop=0;
}
const stepper = (id,v,unit) => `<div class="step"><button type="button" data-act="cnt" data-f="${id}" data-n="-1" aria-label="weniger">−</button><output class="num" id="c-${id}">${v}${unit?' '+unit:''}</output><button type="button" data-act="cnt" data-f="${id}" data-n="1" aria-label="mehr">+</button></div>`;
const wk = n => pl(n,'Woche','Wochen');

function recent(kind,key){
  const seen = new Map();
  Object.keys(S.days).sort().reverse().forEach(d=>S.days[d][kind].forEach(x=>{
    if(kind==='m'? x.slot!==key : (x.type!==key||!x.title)) return;
    const k=x.title.toLowerCase(); if(!seen.has(k)) seen.set(k,x);
  }));
  return [...seen.values()].slice(0,10);
}
function openItem(kind,d,x,slot,rec){
  F = { kind, d, x, type:x?.type||'gym', slot:x?.slot||rec?.slot||slot||'f', rid:rec?.id||(recipe(x?.rid)?x.rid:''), inten:x?.inten??1, rep:false, wds:new Set([wdi(d)]), weeks:4 };
  const w = kind==='w', opt='<span class="opt">(optional)</span>';
  const kcalF = `<div class="f"><label for="i-kcal">Kalorien</label><input class="in" id="i-kcal" inputmode="numeric" autocomplete="off" value="${x&&!x.est&&x.kcal||''}"><div class="est" id="est"></div></div>`;
  open(x?(w?'Workout bearbeiten':'Mahlzeit bearbeiten'):(w?'Workout planen':'Mahlzeit planen'),`
  <div class="f"><span class="lab">${w?'Sportart':'Mahlzeit'}</span><div class="chips" id="kinds">${kindChips()}</div></div>
  ${w?'':`<div class="f" id="rsel">${recSelect()}</div>`}
  <div class="f" id="rec">${recChips()}</div>
  <div class="f"><label for="i-title">${w?'Name '+opt:'Was gibt es?'}</label><input class="in" id="i-title" maxlength="${w?120:160}" autocomplete="off" placeholder="${w?'z. B. Beine und Po':'z. B. Skyr mit Beeren'}" value="${esc(rec?.title??x?.title)}"></div>
  ${w?`<div id="wextra"><div class="two"><div class="f"><label for="i-time">Uhrzeit ${opt}</label><input class="in" type="time" id="i-time" value="${x?.time||''}"></div><div class="f"><label for="i-min">Minuten</label><input class="in" id="i-min" inputmode="numeric" autocomplete="off" value="${x?.min||''}"></div></div>
  <div class="f"><span class="lab">Intensität</span><div class="chips" id="ints">${INT.map((n,i)=>`<button type="button" data-act="inten" data-i="${i}" aria-pressed="${F.inten===i}">${n}</button>`).join('')}</div></div>
  <div class="f" id="kmbox"><label for="i-km">Kilometer ${opt}</label><input class="in" id="i-km" inputmode="decimal" autocomplete="off" placeholder="macht die Schätzung genauer" value="${x?.km?de(x.km,2):''}"></div>
  ${kgNow()?'':`<div class="f"><label for="i-kg">Dein Gewicht in kg ${opt}</label><input class="in" id="i-kg" inputmode="decimal" autocomplete="off" placeholder="für die Kalorienschätzung"></div>`}${kcalF}</div>`
  :`<div class="f" id="ingbox"><label for="i-ing">Zutaten mit Mengen ${opt}</label><textarea class="in" id="i-ing" maxlength="2000" placeholder="z. B. 200 g Skyr, 100 g Beeren, 1 EL Honig">${esc(x?.ing)}</textarea></div>${kcalF}`}
  <div class="f"><label for="i-date">Datum</label><input class="in" type="date" id="i-date" value="${d}"></div>
  <div class="f"><label for="i-note">Notiz ${opt}</label><textarea class="in" id="i-note" maxlength="2000">${esc(x?.note)}</textarea></div>
  ${x?'':`<div class="f rep"><button type="button" class="tog" role="switch" aria-checked="false" data-act="rep">Jede Woche wiederholen<i></i></button><div id="repbox" hidden style="padding-bottom:12px"><div class="chips wds">${WD.map((n,i)=>`<button type="button" data-act="wd" data-i="${i}" aria-pressed="${F.wds.has(i)}">${n}</button>`).join('')}</div><div class="val" style="min-height:60px"><span class="lb">Dauer</span>${stepper('weeks',wk(F.weeks),'')}</div><div class="small muted" id="repinfo"></div></div></div>`}
  <div id="ferr" class="err" role="alert" hidden></div>
  <div class="stack"><button class="btn main" data-act="saveitem">Speichern</button>${x?`${!x.done&&d<=today()?'<button class="btn" data-act="tomorrow">Auf morgen verschieben</button>':''}<button class="btn line" data-act="del">${x.sid?'Nur diesen Termin löschen':'Löschen'}</button>${x.sid?'<button class="btn line" data-act="delall">Diesen und alle folgenden löschen</button>':''}`:''}</div>`);
  sync();
}
function recSelect(){
  if(!S.recipes.length) return '<div class="est" style="margin:0">Tipp: Im Reiter „Rezepte“ gespeicherte Gerichte kannst du hier auswählen.</div>';
  const o=k=>S.recipes.filter(r=>r.slot===k).sort((a,b)=>a.title.localeCompare(b.title,'de')).map(r=>`<option value="${r.id}"${r.id===F.rid?' selected':''}>${esc(r.title)}</option>`).join('');
  return `<label for="i-rid">Aus deinen Rezepten</label><select class="in" id="i-rid"><option value="">Ohne Rezept</option>${[F.slot,...['a','m','f','s'].filter(k=>k!==F.slot)].map(k=>{const h=o(k);return h?`<optgroup label="${SLOTN(k)}">${h}</optgroup>`:''}).join('')}</select>`;
}
/* Schätzung: gilt, solange das Kalorienfeld leer bleibt. */
const foodInfo = (e,per=1) => {
  const parts=e.hits.filter(h=>h.kcal>=1).map(h=>`${esc(h.n[0].toUpperCase()+h.n.slice(1))} ${de(h.g)} g`).join(', '), v=Math.round(e.kcal/per);
  if(!e.hits.length&&!e.miss.length) return {html:'Leer lassen für eine Schätzung.',v:null};
  if(!e.kcal) return {html:`Keine Schätzung möglich. Nicht erkannt: ${esc(e.miss.join(', '))||'–'}. Du kannst den Wert selbst eintragen.`,v:null};
  if(e.miss.length) return {html:`<b>Mindestens ${de(v)} kcal</b>${per>1?' pro Portion':''} (${parts}). Nicht erkannt: ${esc(e.miss.join(', '))}. <button type="button" data-act="takeest" data-v="${v}">${de(v)} übernehmen</button>`,v:null};
  return {html:`<b>Geschätzt ca. ${de(v)} kcal</b>${per>1?' pro Portion':''} (${parts}). Eigener Wert geht vor.`,v};
};
function estimate(){
  const el=$('#est'); if(!el) return; let r;
  if(F.recipe){ r=foodInfo(estimateFood($('#r-ing').value),Math.max(1,num($('#r-portions').value)||1)); }
  else if(F.kind==='w'){
    const kg=kgNow()||num($('#i-kg')?.value||''), min=int($('#i-min').value||''), v=burn(F.type,min,F.inten,SPORTS[F.type][2][3]?num($('#i-km').value||''):null,kg);
    r = v?{html:`<b>Geschätzt ca. ${de(v)} kcal</b> bei ${de(kg,1)} kg. Eigener Wert geht vor.`,v}:{html:!kg?'Für eine Schätzung fehlt noch dein Gewicht.':'Trage die Minuten ein, dann wird geschätzt.',v:null};
  } else { const rc=recipe(F.rid);
    r = rc ? {html:rc.kcal?`<b>${kc(rc)}</b> pro Portion laut Rezept. Eigener Wert geht vor.`:'Im Rezept sind keine Kalorien hinterlegt.',v:rc.kcal} : foodInfo(estimateFood($('#i-ing').value.trim()||$('#i-title').value)); }
  F.est=r.v; el.innerHTML=r.html;
}
function tomorrow(){ const b=snap(), {kind,d,x}=F, to=add(today(),1), a=mut(d)[kind]; const [y]=a.splice(a.findIndex(z=>z.id===x.id),1); mut(to)[kind].push(y); save(); sheet.close(); render(); toast('Auf morgen verschoben',b); }
const kindChips = () => Object.entries(F.kind==='w'?SPORTS:SLOTS).filter(([k])=>!OLD.includes(k)||k===F.type).map(([k,[e,n]])=>`<button type="button" data-act="kind" data-v="${k}" aria-pressed="${(F.kind==='w'?F.type:F.slot)===k}">${e} ${n}</button>`).join('');
function recChips(){
  F.rec = recent(F.kind,F.kind==='w'?F.type:F.slot); if(F.x) F.rec=[];
  return F.rec.length?`<span class="lab">Schon mal geplant</span><div class="chips scr">${F.rec.map((x,i)=>`<button type="button" data-act="userec" data-i="${i}">${esc(x.title)}</button>`).join('')}</div>`:'';
}
function repDates(){
  const d = $('#i-date').value; if(!isDate(d)) return [];
  if(!F.rep) return [d];
  const mo = monday(d), out=[];
  for(let w=0;w<F.weeks;w++) for(const i of [...F.wds].sort()){ const q=add(mo,w*7+i); if(q>=d) out.push(q); }
  return out;
}
function sync(){
  if(F.kind==='w'){ $('#wextra').hidden = F.type==='rest'; $('#kmbox').hidden = !SPORTS[F.type][2][3]; } else $('#ingbox').hidden = !!F.rid;
  estimate(); $('#rec').hidden = !F.rec.length;
  if($('#repinfo')){ const r=repDates(); $('#repinfo').textContent = r.length?`${pl(r.length,'Termin','Termine')}, letzter am ${fmt(r.at(-1),{day:'2-digit',month:'2-digit',year:'numeric'})}`:'Bitte mindestens einen Wochentag wählen.'; }
}
const ferr = m => { const e=$('#ferr'); e.textContent=m; e.hidden=false; e.scrollIntoView({block:'nearest'}); };
function saveItem(){
  const w=F.kind==='w', title=$('#i-title').value.trim(), dates=repDates(), kr=$('#i-kcal').value.trim(), own=kr?int(kr):null, rest=w&&F.type==='rest';
  if(!w&&!title) return ferr('Bitte eintragen, was es gibt.');
  if(kr&&own===null) return ferr('Bitte bei Kalorien nur Zahlen eingeben.');
  const mr=w?$('#i-min').value.trim():'', min=mr?int(mr):null, kmr=w&&SPORTS[F.type][2][3]?$('#i-km').value.trim():'', km=kmr?num(kmr):null, kgr=$('#i-kg')?.value.trim()||'', kg=kgr?num(kgr):null;
  if(!rest&&((mr&&min===null)||(kmr&&km===null)||(kgr&&!kg))) return ferr('Bitte bei Minuten, Kilometern und Gewicht nur Zahlen eingeben.');
  if(!dates.length) return ferr(F.rep&&isDate($('#i-date').value)?'Bitte mindestens einen Wochentag wählen.':'Bitte ein Datum wählen.');
  estimate(); if(kg&&!rest) S.goals.kg=kg;
  const sid=F.x?F.x.sid:dates.length>1?uid():undefined, note=$('#i-note').value.trim(), rc=!w&&recipe(F.rid);
  const cal={kcal:rest?null:own||F.est||null,est:!rest&&!own&&!!F.est&&(!rc||rc.est)};
  const base = w?{type:F.type,title,time:rest?'':$('#i-time').value,min:rest?null:min||null,inten:F.inten,km:rest?null:km||null,...cal,note}:{slot:F.slot,title,rid:F.rid||undefined,ing:F.rid?'':$('#i-ing').value.trim(),...cal,note};
  if(F.x){ const a=mut(F.d)[F.kind]; a.splice(a.findIndex(y=>y.id===F.x.id),1); }
  dates.forEach(d=>mut(d)[F.kind].push({id:F.x?.id||uid(),sid,...base,done:!!F.x?.done&&!rest&&d<=today()}));
  const ok=save(); sheet.close(); render();
  if(ok) toast(dates.length>1?`${dates.length} Termine geplant`:F.x?'Geändert':`Geplant für ${short(dates[0])}`);
}
const snap = () => JSON.stringify(S);
function del(all){
  const b=snap(), {kind,d,x}=F; let n=0;
  for(const k in S.days){ if(all?k<d:k!==d) continue; const D=S.days[k], l=D[kind].length; D[kind]=D[kind].filter(y=>all?(y.sid!==x.sid):y.id!==x.id); n+=l-D[kind].length; }
  save(); sheet.close(); render(); toast(n>1?`${n} Termine gelöscht`:'Gelöscht',b);
}
/* Kopiert ohne Haken und überspringt, was am Zieltag schon genauso geplant ist. */
function copyTo(from,to){
  const s=day(from); let n=0;
  for(const k of ['w','m']) for(const x of [...s[k]]){
    const T=mut(to)[k]; if(T.some(y=>y.title===x.title&&y.type===x.type&&y.slot===x.slot&&(y.time||'')===(x.time||''))) continue;
    T.push({...x,id:uid(),sid:undefined,cal:undefined,done:false}); n++;
  } return n;
}
/* ---------- Mengen und Einkaufsliste ---------- */
const UNIT = 'kg|g|ml|l|el|tl|dosen?|gläser|glas|becher|packungen|packung|pck\\.?|päckchen|bund|scheiben?|zehen?|prisen?|tassen?|stücke?|handvoll|kugeln?';
function qty(l){
  let q=null, s=l.trim(), m;
  if(m=s.match(/^(\d+)?\s*([½¼¾⅓⅔])\s*/)) q=(+m[1]||0)+FRAC[m[2]]; else if(m=s.match(/^(\d+)\s*\/\s*(\d+)\s*/)) q=+m[1]/(+m[2]||1); else if((m=s.match(/^(\d+(?:[.,]\d+)?)\s*(?![\d.,–-])/))) q=num(m[1]);
  if(q===null) return {q,u:'',n:s};
  s=s.slice(m[0].length); const u=s.match(new RegExp(`^(${UNIT})(?=\\s)\\s*`,'i'));
  return {q,u:u?u[1]:'',n:u?s.slice(u[0].length):s};
}
const amt = (q,u) => { const k=u.toLowerCase(); const w=u.match(/^(dose|scheibe|zehe|prise|tasse|kugel)n?$/i); if(w) u=w[1]+(q>1?'n':''); if(k==='g'&&q>=1000) return de(q/1000,2)+' kg'; if(k==='ml'&&q>=1000) return de(q/1000,2)+' l'; if(k==='g'||k==='ml') return de(Math.max(1,q))+' '+u; return de(u?q:Math.ceil(q*2-1e-6)/2,2)+(u?' '+u:''); };
const scale = (l,f) => { if(Math.abs(f-1)<1e-6) return l; const x=qty(l); return x.q===null?l:`${amt(x.q*f,x.u)} ${x.n}`; };
const shopOf = mo => S.shop[mo] || {n:1,done:[],extra:[]};
function shopList(mo){
  const g=new Map(), miss=new Set(), n=shopOf(mo).n;
  for(let i=0;i<7;i++) for(const x of day(add(mo,i)).m){
    const r=recipe(x.rid), src=r?.ing?lines(r.ing):x.ing?x.ing.split(/\n|,(?!\d)/).map(y=>y.trim()).filter(Boolean):[];
    if(!src.length){ miss.add(x.title); continue; }
    for(const l of src){
      let {q,u,n:nm}=qty(l), k=u.toLowerCase().replace(/^(dose|scheibe|zehe|prise|tasse|kugel|packung)e?n$/,'$1'); if(q!==null) q*=r?.ing?n/r.portions:n;
      if(k==='kg'){ k=u='g'; q*=1000; } if(k==='l'){ k=u='ml'; q*=1000; }
      const key=k+'|'+nm.toLowerCase().replace(/^(ei)er$/,'$1').replace(/(en|n|e)$/,''), o=g.get(key);
      if(o){ if(q!==null) o.q=(o.q||0)+q; if(nm.length>o.nm.length) o.nm=nm; if(u.length>o.u.length) o.u=u; } else g.set(key,{key,q,u,nm});
    }
  }
  return {items:[...g.values()].map(o=>({key:o.key,t:o.q===null?o.nm:`${amt(o.q,o.u)} ${o.nm}`,s:o.nm})).sort((a,b)=>a.s.localeCompare(b.s,'de')),miss:[...miss]};
}
function openShop(){
  const mo=F?.shop||monday(ui.plan), o=shopOf(mo), {items,miss}=shopList(mo); F={shop:mo};
  const li=(key,t)=>`<button class="shop" role="checkbox" aria-checked="${o.done.includes(key)}" data-act="shopcheck" data-key="${esc(key)}"><i>${ic('c')}</i><span>${esc(t)}</span></button>`;
  const y=sheet.open?sheet.scrollTop:0;
  open(`Einkaufsliste KW ${kw(mo)}`,`<div class="val" style="min-height:56px"><span class="lb">Kochen für<small>${short(mo)} bis ${short(add(mo,6))}</small></span><div class="step"><button data-act="shopn" data-n="-1" aria-label="weniger">−</button><output class="num" style="min-width:92px">${pl(o.n,'Person','Personen')}</output><button data-act="shopn" data-n="1" aria-label="mehr">+</button></div></div>
  ${items.map(x=>li(x.key,x.t)).join('')}${o.extra.map(x=>li('+'+x,x)).join('')}
  ${items.length?'':'<p class="muted" style="padding:14px 0">Noch keine Zutaten. Plane Mahlzeiten aus deinen Rezepten, dann füllt sich die Liste von selbst.</p>'}
  <form id="shopadd" style="display:flex;gap:10px;margin:14px 0"><input class="in" id="s-new" maxlength="120" autocomplete="off" aria-label="Weiterer Artikel" placeholder="Noch etwas dazu"><button class="btn">Dazu</button></form>
  ${miss.length?`<p class="muted small" style="margin-bottom:14px">Ohne Zutaten geplant: ${esc(miss.join(', '))}</p>`:''}
  ${items.length+o.extra.length?`<div class="stack"><button class="btn main" data-act="shopshare">Liste teilen</button>${o.done.length?'<button class="btn line" data-act="shopclear">Alle Haken entfernen</button>':''}</div>`:''}`);
  sheet.scrollTop=y;
}
const shopSet = f => { const mo=F.shop, o=S.shop[mo]=structuredClone(shopOf(mo)); f(o); for(const k in S.shop) if(diff(k,today())>60) delete S.shop[k]; save(); openShop(); };
document.addEventListener('submit',e=>{ if(e.target.id!=='shopadd') return; e.preventDefault(); const v=$('#s-new').value.trim(); if(v) shopSet(o=>{ if(!o.extra.includes(v)) o.extra.push(v); }); });
/* Füllt freie Abende der Woche: Lieblingsrezepte und lange nicht Gekochtes zuerst, ohne Wiederholung, solange Auswahl da ist. */
function suggest(){
  const mo=monday(ui.plan), t=today(), free=Array.from({length:7},(_,i)=>add(mo,i)).filter(d=>d>=t&&!day(d).m.some(x=>x.slot==='a')), pool=S.recipes.filter(r=>r.slot==='a');
  if(!pool.length) return toast('Trage zuerst ein Rezept für Abendessen ein.');
  if(!free.length) return toast(add(mo,6)<t?'Diese Woche ist schon vorbei.':'Alle Abende sind schon verplant.');
  const lastUse={}; Object.keys(S.days).sort().forEach(d=>day(d).m.forEach(x=>{ if(x.rid&&d<=add(mo,6)) lastUse[x.rid]=d; }));
  const score=r=>(lastUse[r.id]?Math.min(60,Math.abs(diff(lastUse[r.id],mo))):60)+(r.fav?15:0)+Math.random()*20;
  const b=snap(), order=pool.map(r=>[score(r),r]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);
  free.forEach((d,i)=>{ const r=order[i%order.length]; mut(d).m.push({id:uid(),slot:'a',title:r.title,rid:r.id,ing:'',kcal:r.kcal,est:r.est,note:'',done:false}); });
  save(); render(); toast(`${pl(free.length,'Abendessen','Abendessen')} geplant`,b);
}
function confetti(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return; const c=THEMES[S.theme][3];
  for(let i=0;i<34;i++){ const e=document.createElement('div'); e.className='conf'; e.style.cssText=`left:${Math.random()*100}%;background:${c[i%c.length]};animation-delay:${Math.random()*.5}s;--x:${Math.random()*120-60}px;--w:${Math.random()*900-450}deg`; document.body.append(e); setTimeout(()=>e.remove(),2600); }
}
/* ---------- Rezepte ---------- */
const lines = t => t.split('\n').map(x=>x.trim()).filter(Boolean);
function openRecipe(r,meal){
  F={r,meal,por:r.portions}; const u=/^https?:\/\//i.test(r.link)?r.link:'';
  open(r.title,`<p class="muted" style="margin-bottom:16px">${[SLOTN(r.slot),kc(r)&&kc(r)+' pro Portion',r.time&&de(r.time)+' Min.'].filter(Boolean).join(', ')}</p>
  ${r.ing?`<h2 style="font-size:18px">Zutaten</h2><div class="val" style="min-height:56px"><span class="lb">Mengen für</span><div class="step"><button data-act="por" data-n="-1" aria-label="weniger">−</button><output class="num" id="por" style="min-width:104px"></output><button data-act="por" data-n="1" aria-label="mehr">+</button></div></div><ul class="ing f" id="ings"></ul>`:''}${r.steps?`<h2 style="font-size:18px;margin-bottom:6px">Zubereitung</h2><p class="pre f">${esc(r.steps)}</p>`:''}${u?`<p class="f"><a href="${esc(u)}" target="_blank" rel="noopener noreferrer" style="color:inherit;font-weight:650;display:inline-block;padding:10px 0">Originalrezept öffnen</a></p>`:''}
  <div class="stack">${meal?'<button class="btn main" data-act="editmeal">Mahlzeit ändern</button>':'<button class="btn main" data-act="planrecipe">Einplanen</button>'}<button class="btn" data-act="fav">${r.fav?'Aus Lieblingen entfernen':'Als Liebling merken'}</button><button class="btn line" data-act="editrecipe">Rezept bearbeiten</button></div>`);
  porUi();
}
function porUi(){ if(!$('#por')) return; $('#por').textContent=de(F.por,1)+(F.por===1?' Portion':' Portionen'); $('#ings').innerHTML=lines(F.r.ing).map(x=>`<li>${esc(scale(x,F.por/F.r.portions))}</li>`).join(''); }
function editRecipe(r){
  F={recipe:1,x:r,slot:r?.slot||'a',kind:'m'};
  const opt='<span class="opt">(optional)</span>';
  open(r?'Rezept bearbeiten':'Rezept eintragen',`<div class="f"><label for="r-title">Name</label><input class="in" id="r-title" maxlength="160" autocomplete="off" placeholder="z. B. Lachs mit Ofengemüse" value="${esc(r?.title)}"></div>
  <div class="f"><span class="lab">Passt zu</span><div class="chips" id="kinds">${kindChips()}</div></div>
  <div class="two"><div class="f"><label for="r-portions">Portionen</label><input class="in" id="r-portions" inputmode="decimal" value="${de(r?.portions||2,1)}"></div><div class="f"><label for="r-time">Minuten ${opt}</label><input class="in" id="r-time" inputmode="numeric" value="${r?.time||''}"></div></div>
  <div class="f"><label for="r-ing">Zutaten, eine pro Zeile</label><textarea class="in" id="r-ing" rows="6" maxlength="6000" placeholder="300 g Lachs&#10;400 g Kartoffeln&#10;1 EL Olivenöl">${esc(r?.ing)}</textarea></div>
  <div class="f"><label for="i-kcal">Kalorien pro Portion</label><input class="in" id="i-kcal" inputmode="numeric" autocomplete="off" value="${r&&!r.est&&r.kcal||''}"><div class="est" id="est"></div></div>
  <div class="f"><label for="r-steps">Zubereitung ${opt}</label><textarea class="in" id="r-steps" rows="5" maxlength="12000">${esc(r?.steps)}</textarea></div>
  <div class="f"><label for="r-link">Link ${opt}</label><input class="in" id="r-link" type="url" inputmode="url" autocapitalize="off" maxlength="600" placeholder="https://" value="${esc(r?.link)}"></div>
  <div id="ferr" class="err" role="alert" hidden></div><div class="stack"><button class="btn main" data-act="saverecipe">Speichern</button>${r?'<button class="btn line" data-act="delrecipe">Rezept löschen</button>':''}</div>`);
  estimate();
}
function saveRecipe(){
  const v=i=>$(i).value.trim(), title=v('#r-title'), kr=v('#i-kcal'), own=kr?int(kr):null, por=num(v('#r-portions')||'1'), tr=v('#r-time'), time=tr?int(tr):null; let link=v('#r-link');
  if(!title) return ferr('Bitte einen Namen eintragen.');
  if((kr&&own===null)||!por||(tr&&time===null)) return ferr('Bitte bei Portionen, Minuten und Kalorien nur Zahlen eingeben.');
  if(link&&!/^https?:\/\//i.test(link)) link='https://'+link;
  estimate(); const r={id:F.x?.id||uid(),title,slot:F.slot,portions:por,time:time||null,ing:$('#r-ing').value.trim(),steps:$('#r-steps').value.trim(),link,kcal:own||F.est||null,est:!own&&!!F.est,fav:!!F.x?.fav};
  F.x?S.recipes.splice(S.recipes.findIndex(y=>y.id===r.id),1,r):S.recipes.push(r);
  const ok=save(); sheet.close(); render(); if(ok) toast('Rezept gespeichert');
}
/* ---------- Rezepte importieren ----------
   Textformat: Name, dann Kategorie / Portionen / Zeit / Kalorien / Link, "Zutaten:" und "Zubereitung:". Mehrere Rezepte trennt eine Zeile mit ---. */
const SLOTW = [[/abend|dinner|hauptg/i,'a'],[/mittag|lunch/i,'m'],[/früh|breakfast/i,'f'],[/snack|dessert|nachtisch/i,'s']];
const slotOf = t => (SLOTW.find(([r])=>r.test(t||''))||[0,'a'])[1];
function mkRecipe(o){
  const portions=o.portions||2, e=estimateFood(o.ing), est=!o.kcal&&e.kcal&&!e.miss.length?Math.round(e.kcal/portions):null;
  return {id:uid(),title:o.title.slice(0,160),slot:o.slot||'a',portions,time:o.time||null,ing:(o.ing||'').slice(0,6000),steps:(o.steps||'').slice(0,12000),link:/^https?:\/\//i.test(o.link||'')?o.link.slice(0,600):'',kcal:o.kcal||est||null,est:!!est};
}
function parseRecipes(text){
  text=String(text||'').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  if(/^\s*[\[{]/.test(text)){
    let j; try{ j=JSON.parse(text); }catch(_){ return []; }
    const l=Array.isArray(j)?j:Array.isArray(j.recipes)?j.recipes:[j], tx=v=>Array.isArray(v)?v.map(x=>typeof x==='string'?x:x?.text||x?.name||'').join('\n'):typeof v==='string'?v:'', nn=v=>{const m=String(v??'').match(/\d+(?:[.,]\d+)?/);return m?num(m[0])||null:null;};
    return l.filter(x=>x&&typeof(x.title||x.name)==='string').map(x=>mkRecipe({title:x.title||x.name,slot:Object.hasOwn(SLOTS,x.slot||'')?x.slot:slotOf(tx(x.kategorie||x.recipeCategory)),portions:nn(x.portions||x.portionen||x.recipeYield),time:nn(x.time||x.zeit),kcal:nn(x.kcal||x.kalorien||x.nutrition?.calories),ing:tx(x.ing||x.zutaten||x.ingredients||x.recipeIngredient),steps:tx(x.steps||x.zubereitung||x.instructions||x.recipeInstructions),link:tx(x.link||x.url)}));
  }
  return text.split('\n').filter(l=>!/^\s*#(?!#)/.test(l)).join('\n').split(/^\s*(?:-{3,}|={3,}|\*{3,}|_{3,})\s*$/m).map(b=>{
    const o={ing:[],steps:[]}; let mode='';
    for(let l of b.split('\n')){
      l=l.replace(/\*\*|__/g,'').replace(/^\s*#+\s*/,'').trim(); if(!l){ if(mode==='steps'&&o.steps.length) o.steps.push(''); continue; }
      let m;
      if(!o.title){ o.title=l.replace(/^(rezept|name|titel)\s*:\s*/i,'').replace(/:$/,''); continue; }
      if(m=l.match(/^zutaten(?:\s*\(?\s*(?:für|fuer)\s*(\d+)[^:]*)?\s*:?\s*(.*)$/i)){ mode='ing'; if(m[1]) o.portions=+m[1]; if(m[2]) o.ing.push(...m[2].split(/,(?!\d)/).map(x=>x.trim()).filter(Boolean)); continue; }
      if(m=l.match(/^(?:zubereitung|anleitung|so geht'?s|schritte)\s*:?\s*(.*)$/i)){ mode='steps'; if(m[1]) o.steps.push(m[1]); continue; }
      if(m=l.match(/^(?:portionen|personen)\s*:?\s*(\d+(?:[.,]\d+)?)/i)||l.match(/^(?:für\s+)?(\d+(?:[.,]\d+)?)\s*(?:portion(?:en)?|personen)\s*$/i)){ o.portions=num(m[1]); continue; }
      if(m=l.match(/^(?:zeit|dauer|arbeitszeit|gesamtzeit|zubereitungszeit|minuten)\s*:?\s*(?:ca\.?\s*)?(\d+(?:[.,]\d+)?)\s*(std|stunde|h\b)?(?:\D+(\d+)\s*min)?/i)){ o.time=Math.round(m[2]?num(m[1])*60+(+m[3]||0):num(m[1])); continue; }
      if(m=l.match(/^(?:kalorien|kcal|energie)[^:\d]*:?\s*(?:ca\.?\s*)?([\d.]+)/i)||l.match(/^(?:ca\.?\s*)?([\d.]+)\s*kcal\b/i)){ o.kcal=int(m[1]); continue; }
      if(m=l.match(/^(?:kategorie|mahlzeit|passt zu)\s*:?\s*(.+)$/i)){ o.slot=slotOf(m[1]); continue; }
      if(m=l.match(/^(?:(?:link|quelle|url)\s*:?\s*)?(https?:\/\/\S+)$/i)){ o.link=m[1]; continue; }
      const step=/^\d+[.)]\s/.test(l), qty=/^(?:[-•*]\s*\S|[½¼¾⅓⅔]|\d)/.test(l)&&!step;
      if(mode==='steps'||(!mode&&!qty)) o.steps.push(l); else if(mode==='ing'&&step) { mode='steps'; o.steps.push(l); } else o.ing.push(l.replace(/^[-•*]\s*/,''));
    }
    return o.title&&(o.ing.length||o.steps.length||o.link)?mkRecipe({...o,ing:o.ing.join('\n'),steps:o.steps.join('\n').trim()}):null;
  }).filter(Boolean);
}
const known = t => S.recipes.some(r=>r.title.trim().toLowerCase()===t.trim().toLowerCase());
const fresher = l => { const s=new Set(); return l.filter(r=>{ const k=r.title.trim().toLowerCase(); if(known(k)||s.has(k)) return false; s.add(k); return true; }); };
function openImport(){
  F={};
  open('Rezepte importieren',`<p class="f">Füge ein oder mehrere Rezepte als Text ein oder wähle eine Textdatei. Mehrere Rezepte trennst du mit einer Zeile aus drei Strichen (---).</p>
  <div class="f"><label for="r-paste">Rezepttext</label><textarea class="in" id="r-paste" rows="11" placeholder="Lachs mit Ofengemüse&#10;Portionen: 2&#10;Zeit: 35&#10;Zutaten:&#10;300 g Lachs&#10;400 g Kartoffeln&#10;Zubereitung:&#10;Alles 25 Minuten backen."></textarea></div>
  <div id="ferr" class="err" role="alert" hidden></div><div class="stack"><button class="btn main" data-act="checkrecipes">Rezepte prüfen</button><button class="btn" data-act="pickrecipes">Datei wählen</button></div>`);
}
function checkImport(text){
  const l=parseRecipes(text), n=fresher(l);
  if(!l.length) return ferr('Kein Rezept erkannt. Die erste Zeile ist der Name, darunter folgen „Zutaten:“ und „Zubereitung:“.');
  F={list:n};
  open(n.length?`${pl(n.length,'Rezept','Rezepte')} gefunden`:'Schon vorhanden',`${n.map(r=>`<div class="found"><strong>${esc(r.title)}</strong><div class="muted small">${[SLOTN(r.slot),pl(r.portions,'Portion','Portionen'),r.ing?pl(lines(r.ing).length,'Zutat','Zutaten'):'keine Zutaten erkannt',kc(r)?kc(r)+' pro Portion':'Kalorien offen'].join(', ')}</div></div>`).join('')}
  ${l.length>n.length?`<p class="muted small" style="margin-top:12px">${pl(l.length-n.length,'Rezept gibt','Rezepte gibt')} es schon unter demselben Namen. Übersprungen.</p>`:''}
  <div class="stack" style="margin-top:18px">${n.length?'<button class="btn main" data-act="doimport">Übernehmen</button>':''}<button class="btn line" data-act="importrecipes">Zurück</button></div>`);
}
function doImport(){ const b=snap(), n=F.list; S.recipes.push(...n); const ok=save(); sheet.close(); ui.q=''; ui.rs='all'; render(); if(ok) toast(`${pl(n.length,'Rezept','Rezepte')} importiert`,b); }
$('#rfile').addEventListener('change',async e=>{ const f=[...e.target.files]; e.target.value=''; if(!f.length) return;
  try{ const t=await Promise.all(f.map(x=>x.text())); checkImport(t.length===1?t[0]:t.join('\n---\n')); }catch(_){ ferr('Die Datei konnte nicht gelesen werden.'); } });
/* Mitgelieferte Rezepte aus rezepte.txt: jedes wird nur einmal übernommen, gelöschte kommen nicht zurück. */
async function seed(){
  try{ const r=await fetch('rezepte.txt'); if(!r.ok) return; const l=parseRecipes(await r.text()).filter(x=>!S.seen.includes(x.title.toLowerCase())); if(!l.length) return;
    S.recipes.push(...fresher(l)); S.seen.push(...l.map(x=>x.title.toLowerCase())); save(); if(ui.tab==='rez'&&!sheet.open) render(); }catch(_){}
}
/* ---------- Foto ansehen ---------- */
function openPhoto(d){
  const k=[...PK].sort(), i=k.indexOf(d), w=wAt(d); F={};
  const nav=(q,l,n)=>q?`<button class="icon" data-act="viewphoto" data-d="${q}" aria-label="${n}">${ic(l)}</button>`:'<span class="icon"></span>';
  open('Progress-Foto',`<div class="view"><img data-photo="${d}" alt="Foto vom ${long(d)}"></div><div class="pager" style="margin:8px -10px 12px">${nav(k[i-1],'l','Vorheriges Foto')}<div style="text-align:center"><strong>${fmt(d,{day:'numeric',month:'long',year:'numeric'})}</strong>${w?`<div class="muted small">${de1(w)} kg</div>`:''}</div>${nav(k[i+1],'r','Nächstes Foto')}</div><div class="two"><button class="btn" data-act="addphoto" data-d="${d}">Ersetzen</button><button class="btn line" data-act="delphoto" data-d="${d}">Löschen</button></div>`);
  hydrate();
}
function openCopyDay(){
  F={copy:1};
  open('Tag kopieren',`<p class="f">Workouts und Mahlzeiten von ${long(ui.plan)} auf einen anderen Tag übernehmen. Dort Geplantes bleibt erhalten.</p><div class="f"><label for="i-date">Auf welchen Tag?</label><input class="in" type="date" id="i-date" value="${add(ui.plan,1)}"></div><div id="ferr" class="err" role="alert" hidden></div><div class="stack"><button class="btn main" data-act="docopyday">Kopieren</button></div>`);
}
function openCopyWeek(){
  const mo=monday(ui.plan); F={weeks:1};
  open('Woche kopieren',`<p class="f">KW ${kw(mo)} (${short(mo)} bis ${short(add(mo,6))}) in die folgenden Wochen übernehmen. Dort Geplantes bleibt erhalten.</p><div class="val f"><span class="lb">Für die nächsten</span>${stepper('weeks',wk(1),'')}</div><div class="stack"><button class="btn main" data-act="docopyweek">Kopieren</button></div>`);
}
function openSettings(){
  const g=S.goals; F={};
  open('Einstellungen',`<h2 style="margin-bottom:10px">Design</h2><div class="themes">${Object.entries(THEMES).map(([k,[n,f,st,c]])=>`<button data-act="theme" data-v="${k}" aria-pressed="${S.theme===k}"><span class="pv" style="background:${c[0]};color:${c[1]};font-family:${f};font-style:${st};font-weight:${f==='Inter'?(k==='seapink'?400:850):f==='Manrope'?800:400}${f==='Pinyon'||f==='Bebas'?';font-size:36px':''}">2027</span><span class="sw">${c.map(x=>`<i style="background:${x}"></i>`).join('')}</span><b>${n}</b></button>`).join('')}</div>
  <h2 style="margin-bottom:10px">Ziele</h2>
  <div class="two"><div class="f"><label for="g-perWeek">Workouts pro Woche</label><input class="in" id="g-perWeek" inputmode="numeric" value="${g.perWeek}"></div><div class="f"><label for="g-steps">Schritte pro Tag</label><input class="in" id="g-steps" inputmode="numeric" value="${de(g.steps)}"></div>
  <div class="f"><label for="g-water">Wasser in Litern</label><input class="in" id="g-water" inputmode="decimal" value="${de(g.water,2)}"></div><div class="f"><label for="g-target">Zielgewicht in kg</label><input class="in" id="g-target" inputmode="decimal" placeholder="optional" value="${g.target?de1(g.target):''}"></div></div>
  <div id="ferr" class="err" role="alert" hidden></div>
  <div class="stack"><button class="btn main" data-act="savegoals">Ziele speichern</button></div>
  <h2 style="margin:28px 0 6px">Aus deinen anderen Apps</h2><p class="muted" style="margin-bottom:12px">Übernimmt Workouts, Schritte, Wasser und Sonntagsgewicht aus lenegoeslean und 75 Hard, aus 75 Hard auch Fotos. Exportiere dort unter Einstellungen ein Backup und wähle es hier aus.</p><div class="stack"><button class="btn" data-act="import">Backup auswählen</button></div>
  <h2 id="backup" style="margin:28px 0 6px;scroll-margin-top:70px">Datensicherung</h2><p class="muted" style="margin-bottom:12px">Alle Einträge liegen nur auf diesem Gerät. Sichere sie ab und zu als Datei, zum Beispiel in iCloud.</p>
  <div class="stack"><button class="btn" data-act="export">Sicherung ohne Fotos</button>${PK.size?'<button class="btn" data-act="export" data-p="1">Sicherung mit Fotos</button>':''}<button class="btn" data-act="import">Sicherung einspielen</button><button class="btn line" data-act="reset">Alles löschen</button></div>`);
}
const unb64 = v => { const s=atob(v.slice(v.indexOf(',')+1)), a=new Uint8Array(s.length); for(let i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return new Blob([a],{type:v.slice(5,v.indexOf(';'))}); };
const b64 = b => new Promise((ok,no)=>{ const r=new FileReader(); r.onload=()=>ok(r.result); r.onerror=no; r.readAsDataURL(b); });
let ready = null;
const saved = () => { S.backup=today(); save(); if(ui.tab==='heute') render(); };
async function exportData(b,el){
  const out={...S};
  if(b.p&&!ready){ el.textContent='Fotos werden gesammelt …'; out.photos={}; try{ for(const k of PK) out.photos[k]=await b64(await pGet(k)); }catch(_){ toast('Fotos konnten nicht gelesen werden.'); return; } ready=out; el.textContent='Fertig: jetzt speichern'; if(/iPhone|iPad/.test(navigator.userAgent)) return; }
  const data=b.p?ready:out; if(b.p) ready=null;
  const name=`schnobbies-year-${today()}.json`, blob=new Blob([JSON.stringify(data)],{type:'application/json'});
  try{ const f=new File([blob],name,{type:'application/json'}); if(/iPhone|iPad|Android/.test(navigator.userAgent)&&navigator.canShare?.({files:[f]})){ await navigator.share({files:[f]}); saved(); return; } }
  catch(e){ if(e.name==='AbortError') return; }
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); saved();
}
$('#file').addEventListener('change',async e=>{
  const f=e.target.files[0]; e.target.value=''; if(!f) return;
  try{ const o=JSON.parse(await f.text()); if(isForeign(o)) return openLgl(foreign(o)); const n=clean(o), c=Object.keys(n.days).length;
    if(!confirm(`Sicherung mit ${pl(c,'Tag','Tagen')} einspielen? Sie ersetzt die aktuellen Einträge.`)) return;
    const ph=Object.entries(o.photos||{}).filter(([k,v])=>isDate(k)&&/^data:image\/jpeg;base64,/.test(v));
    const b=snap(); S=n; save();
    for(const [k,v] of ph) try{ await pPut(k,unb64(v)); }catch(_){}
    theme(); sheet.close(); render(true); toast('Sicherung eingespielt',b);
  }catch(_){ alert('Diese Datei ist keine gültige Sicherung aus dieser App, aus lenegoeslean oder aus 75 Hard.'); }
});

$('#photo').addEventListener('change',async e=>{
  const f=e.target.files[0], d=e.target.dataset.d; e.target.value=''; if(!f) return;
  try{ await pPut(d,await shrink(f)); if(sheet.open) sheet.close(); render(); toast('Foto gespeichert'); }catch(_){ toast('Das Foto konnte nicht gespeichert werden.'); }
});

/* ---------- Bedienung ---------- */
const ACT = {
  tab(b){ ui.tab=b.t; if(b.t==='heute') ui.d=today(); render(true); },
  dnav(b){ flush(); ui.d=+b.n?add(ui.d,+b.n):today(); render(); },
  mnav(b){ ui.month=+b.n?shiftM(ui.month,+b.n):today().slice(0,7); render(); },
  pnav(b){ if(+b.n){ ui.pmonth=shiftM(ui.pmonth,+b.n); ui.plan=today().slice(0,7)===ui.pmonth?today():ui.pmonth+'-01'; } else { ui.plan=today(); ui.pmonth=ui.plan.slice(0,7); } render(); },
  gomonth(b){ ui.tab='monat'; if(ui.mode==='j') ui.mode='w'; ui.month=b.m; render(true); },
  goplan(b){ ui.tab='plan'; ui.plan=b.d; ui.pmonth=b.d.slice(0,7); render(true); $('#pday').scrollIntoView(); },
  pick(b){ ui.plan=b.d; render(); },
  mode(b){ ui.mode=b.m; render(); },
  new(b){ flush(); openItem(b.k,b.d,null,b.slot); },
  edit(b){ flush(); openItem(b.k,b.d,day(b.d)[b.k].find(x=>x.id===b.id)); },
  check(b){ flush(); const x=mut(b.d)[b.k].find(y=>y.id===b.id); x.done=!x.done; save(); render(); if(x.done&&b.d===today()&&state(b.d)==='ok') confetti(); $(`.chk[data-id="${b.id}"]`)?.focus({preventScroll:true}); },
  water(b){ const D=mut(ui.d); D.water=Math.max(0,(D.water||0)+ +b.n)||null; save(); $('#water').innerHTML=waterCard(ui.d); },
  glass(b){ const D=mut(ui.d), v=(+b.i+1)*GL; D.water=(Math.abs((D.water||0)-v)<1e-6?v-GL:v)||null; save(); $('#water').innerHTML=waterCard(ui.d); $(`.glass[data-i="${b.i}"]`)?.focus({preventScroll:true}); },
  addphoto(b){ flush(); $('#photo').dataset.d=b.d; $('#photo').click(); }, viewphoto(b){ flush(); openPhoto(b.d); },
  async delphoto(b){ if(!confirm('Dieses Foto endgültig löschen?')) return; try{ await pDel(b.d); }catch(_){ return toast('Löschen hat nicht geklappt.'); } sheet.close(); render(); toast('Foto gelöscht'); },
  goday(b){ flush(); ui.d=b.d; render(); }, snooze(){ S.snooze=add(today(),7); save(); render(); }, tomorrow,
  shop(){ F=null; openShop(); }, suggest, shopcheck(b){ shopSet(o=>{ const i=o.done.indexOf(b.key); i<0?o.done.push(b.key):o.done.splice(i,1); }); document.querySelectorAll('.shop').forEach(e=>{ if(e.dataset.key===b.key) e.focus({preventScroll:true}); }); },
  shopn(b){ shopSet(o=>{ o.n=Math.min(20,Math.max(1,o.n+ +b.n)); }); }, shopclear(){ shopSet(o=>{ o.done=[]; }); },
  async shopshare(){ const o=shopOf(F.shop), t=[...shopList(F.shop).items.filter(x=>!o.done.includes(x.key)).map(x=>x.t),...o.extra.filter(x=>!o.done.includes('+'+x))].join('\n'); if(!t) return alert('Es ist schon alles abgehakt.');
    try{ if(navigator.share) await navigator.share({title:'Einkaufsliste',text:t}); else { await navigator.clipboard.writeText(t); sheet.close(); toast('Liste kopiert'); } }catch(e){ if(e.name!=='AbortError') alert(t); } },
  por(b){ F.por=Math.min(30,Math.max(1,Math.round(F.por)+ +b.n)); porUi(); },
  fav(){ const r=S.recipes.find(x=>x.id===F.r.id); r.fav=!r.fav; save(); openRecipe(r,F.meal); render(); },
  post(b){ openPost(b.p); }, ...POST_ACT, calendar(){ openCal(); }, ...CAL_ACT, ...LGL_ACT,
  goweight(b){ ui.tab='gew'; ui.wd=b.d; render(true); },
  wnav(b){ ui.wd=add(ui.wd,+b.n); render(); },
  saveweight(){ const r=$('#w-kg').value.trim(), n=num(r); if(!n||n<20||n>400) return toast('Bitte dein Gewicht in kg eingeben, z. B. 68,4.'); mut(ui.wd).weight=Math.round(n*10)/10; const ok=save(); render(); if(ok) toast(`Gewicht für ${short(ui.wd)} gespeichert`); },
  delweight(b){ const k=snap(); mut(b.d).weight=null; save(); render(); toast('Messung gelöscht',k); },
  importrecipes(){ openImport(); }, pickrecipes(){ $('#rfile').click(); }, checkrecipes(){ checkImport($('#r-paste').value); }, doimport:doImport,
  newrecipe(){ editRecipe(null); }, recipe(b){ openRecipe(recipe(b.id)); }, editrecipe(){ editRecipe(F.r); }, saverecipe:saveRecipe,
  delrecipe(){ const b=snap(); S.recipes=S.recipes.filter(r=>r.id!==F.x.id); save(); sheet.close(); render(); toast('Rezept gelöscht',b); },
  planrecipe(){ openItem('m',today(),null,F.r.slot,F.r); },
  mealrecipe(b){ flush(); const x=day(b.d).m.find(y=>y.id===b.id); openRecipe(recipe(x.rid),{d:b.d,x}); }, editmeal(){ openItem('m',F.meal.d,F.meal.x); },
  rs(b){ ui.rs=b.v; render(); }, takeest(b){ $('#i-kcal').value=b.v; estimate(); },
  inten(b){ F.inten=+b.i; document.querySelectorAll('#ints button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.i===b.i)); estimate(); },
  theme(b){ S.theme=b.v; save(); theme(); render(); document.querySelectorAll('.themes button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v===b.v)); },
  copyday(){ const D=day(ui.plan); D.w.length+D.m.length?openCopyDay():toast('An diesem Tag ist noch nichts geplant.'); },
  copyweek(){ const mo=monday(ui.plan); Array.from({length:7},(_,i)=>day(add(mo,i))).some(D=>D.w.length+D.m.length)?openCopyWeek():toast('In dieser Woche ist noch nichts geplant.'); },
  docopyday(){ const d=$('#i-date').value; if(!isDate(d)) return ferr('Bitte ein Datum wählen.'); if(d===ui.plan) return ferr('Bitte einen anderen Tag wählen.'); const b=snap(),n=copyTo(ui.plan,d); save(); sheet.close(); ui.plan=d; ui.pmonth=d.slice(0,7); render(); toast(n?`${pl(n,'Eintrag','Einträge')} kopiert`:'War dort schon alles geplant',n?b:null); },
  docopyweek(){ const mo=monday(ui.plan),b=snap(); let n=0; for(let w=1;w<=F.weeks;w++) for(let i=0;i<7;i++) n+=copyTo(add(mo,i),add(mo,w*7+i)); save(); sheet.close(); render(); toast(n?`${pl(n,'Eintrag','Einträge')} kopiert`:'War dort schon alles geplant',n?b:null); },
  kind(b){ F.kind==='w'?F.type=b.v:F.slot=b.v; document.querySelectorAll('#kinds button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v===b.v)); if(F.recipe) return; $('#rec').innerHTML=recChips(); if($('#rsel')) $('#rsel').innerHTML=recSelect(); sync(); },
  userec(b){ const x=F.rec[b.i]; $('#i-title').value=x.title; $('#i-kcal').value=!x.est&&x.kcal||''; $('#i-note').value=x.note||'';
    if(F.kind==='w'){ $('#i-min').value=x.min||''; $('#i-time').value=x.time||''; $('#i-km').value=x.km?de(x.km,2):''; ACT.inten({i:String(x.inten??1)}); } else { F.rid=recipe(x.rid)?x.rid:''; if($('#i-rid')) $('#i-rid').value=F.rid; $('#i-ing').value=x.ing||''; } sync(); },
  rep(_,el){ F.rep=!F.rep; el.setAttribute('aria-checked',F.rep); $('#repbox').hidden=!F.rep; if(F.rep&&isDate($('#i-date').value)&&F.wds.size===1&&!F.touched){ F.wds=new Set([wdi($('#i-date').value)]); wdsUi(); } sync(); },
  wd(b){ F.touched=true; const i=+b.i; F.wds.has(i)?F.wds.delete(i):F.wds.add(i); wdsUi(); sync(); },
  cnt(b){ F.weeks=Math.min(53,Math.max(1,F.weeks+ +b.n)); $('#c-weeks').textContent=wk(F.weeks); if($('#repinfo')) sync(); },
  saveitem:saveItem, del(){ del(false); }, delall(){ del(true); },
  close(){ sheet.close(); }, settings(b){ flush(); openSettings(); if(b.to) $('#'+b.to).scrollIntoView(); },
  savegoals(){ const g={perWeek:int($('#g-perWeek').value),steps:int($('#g-steps').value),water:num($('#g-water').value),target:$('#g-target').value.trim()?num($('#g-target').value):null};
    if(!g.perWeek||!g.steps||!g.water||($('#g-target').value.trim()&&!g.target)) return ferr('Bitte in jedem Feld eine Zahl größer als 0 eingeben.');
    S.goals={...S.goals,...g}; const ok=save(); sheet.close(); render(); if(ok) toast('Ziele gespeichert'); },
  export:exportData, import(){ $('#file').click(); },
  async reset(){ if(!confirm('Wirklich alles löschen? Pläne, Rezepte, Einträge und Fotos sind danach weg.')) return; const t=S.theme; const seen=S.seen; S=fresh(); S.theme=t; S.seen=seen; save(); try{ await pTx('readwrite',s=>s.clear()); }catch(_){} Object.keys(PU).forEach(pDrop); PK.clear(); sheet.close(); render(true); toast('Alles gelöscht'); },
  async undo(){ if(undo){ for(const d of undoPh) try{ await pDel(d); }catch(_){} S=clean(JSON.parse(undo)); save(); theme(); render(); } $('#toast').hidden=true; undo=null; }
};
const wdsUi = () => document.querySelectorAll('.wds button').forEach(e=>e.setAttribute('aria-pressed',F.wds.has(+e.dataset.i)));
document.addEventListener('click',e=>{
  if(e.target===sheet) return sheet.close();
  const b=e.target.closest('[data-act]'); if(b) ACT[b.dataset.act](b.dataset,b);
});
/* Tageswerte werden schon beim Tippen gespeichert. */
function setVal(el,final){
  const k=el.dataset.val, v=el.value.trim(), D=mut(ui.d);
  if(k==='note'){ D.note=el.value; save(); return; }
  const n = v===''?null:k==='steps'?int(v):num(v);
  if(v!==''&&n===null){ if(final){ el.value=D[k]?(k==='steps'?de(D[k]):de1(D[k])):''; toast('Bitte nur Zahlen eingeben.'); } return; }
  D[k]=n||null; save(); if(final) el.value=n?(k==='steps'?de(n):de1(n)):'';
}
const flush = () => { const a=document.activeElement; if(a?.dataset?.val) setVal(a,true); };
document.addEventListener('input',e=>{ if(e.target.id==='q'){ ui.q=e.target.value; $('#rlist').innerHTML=recipeList(); return; } if(e.target.id==='p-title'){ P.title=e.target.value; drawPost(); return; } if(sheet.open&&e.target.closest('#sheet')) estimate(); if(e.target.dataset.val) setVal(e.target,false); });
document.addEventListener('change',e=>{
  if(e.target.id==='p-photo'){ P.photo=e.target.value; drawPost(); return; }
  if(e.target.dataset.cal){ calUi(); return; }
  if(e.target.dataset.cmp){ ui[e.target.dataset.cmp]=e.target.value; render(); return; }
  if(e.target.id==='i-rid'){ const old=recipe(F.rid), r=recipe(e.target.value), t=$('#i-title'); F.rid=r?r.id:''; if(r) t.value=r.title; else if(old&&t.value===old.title) t.value=''; $('#i-kcal').value=''; sync(); return; }
  if(e.target.dataset.val) setVal(e.target,true); if(e.target.id==='i-date'&&F?.wds){ if(!F.touched&&isDate(e.target.value)){ F.wds=new Set([wdi(e.target.value)]); wdsUi(); } sync(); } });
/* Neuer Tag, während die App offen war */
document.addEventListener('visibilitychange',()=>{ const t=today(); if(!document.hidden&&t!==last){ if(ui.d===last) ui.d=t; if(ui.month===last.slice(0,7)) ui.month=t.slice(0,7); last=t; if(!sheet.open) render(); } });

theme(); render(true); seed();
pTx('readonly',s=>s.getAllKeys()).then(k=>{ k.forEach(x=>PK.add(x)); if(k.length&&!sheet.open) render(); }).catch(()=>{});
if(broken) toast('Die gespeicherten Daten waren nicht lesbar. Bitte eine Sicherung einspielen.');
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
