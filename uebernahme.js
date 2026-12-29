'use strict';
/* ---------- Übernahme aus Sicherungen von lenegoeslean und Schnobbies 75 Hard ----------
   Ergänzt nur: Bestehende Einträge werden nie gelöscht, und dieselbe Datei doppelt einzuspielen erzeugt keine Doppelten. */
const LGL = { joggen:'joggen', inclinewalk:'incline', inlineskaten:'inline', zirkeltraining:'zirkel', cycling:'cycling', schwimmen:'schwimmen', homeworkout:'home', hulahoop:'hula', pilates:'pilates', reformerpilates:'reformer', padel:'padel', activerecovery:'recovery', gym:'gym', restday:'rest' };
const isLgl = o => !!o && typeof o==='object' && !o.days && !!o.entries && typeof o.entries==='object';
const lglNum = v => { const n=num(v??''); return n||null; };
function lglWorkout(a,kg,plan){
  const known=typeof a?.type==='string'&&Object.hasOwn(LGL,a.type), type=known?LGL[a.type]:'sonst', rest=type==='rest', txt=v=>typeof v==='string'?v.trim():'';
  const min=rest?null:lglNum(a.zeit), km=rest?null:lglNum(a.distanz), own=rest?null:lglNum(a.kalorien), est=own?null:burn(type,min,1,km,kg);
  const id='lgl'+(plan?'p':'')+String(a.id??'').toLowerCase().replace(/[^a-z0-9]/g,'');
  return {id,type,title:known?'':(txt(a.customName)||'Aus lenegoeslean').slice(0,120),time:'',min,inten:1,km,kcal:own?Math.round(own):est,est:!own&&!!est,note:txt(a.note).slice(0,2000),done:!plan&&!rest};
}
/* Rechnet die Übernahme auf einer Kopie durch und liefert { S, n } zur Vorschau. */
/* 75 Hard speichert Sportarten mit Namen, Wasser in ml und auf Wunsch Fotos. */
const isH75 = o => !!o && typeof o==='object' && !!o.data && typeof o.data==='object' && !!o.data.days && typeof o.data.days==='object';
const isForeign = o => isLgl(o) || isH75(o);
function h75Workout(a,kg){
  const name=typeof a?.type==='string'?a.type.trim():'', type=Object.keys(SPORTS).find(k=>k!=='rest'&&k!=='sonst'&&SPORTS[k][1].toLowerCase()===name.toLowerCase())||'sonst';
  const min=lglNum(a.duration), km=lglNum(a.distance), own=lglNum(a.kcal), est=own?null:burn(type,min,1,km,kg);
  return {id:'hard'+String(a.id??'').toLowerCase().replace(/[^a-z0-9]/g,''),type,title:type==='sonst'?(name||'Aus 75 Hard').slice(0,120):'',time:'',min,inten:1,km,kcal:own?Math.round(own):est,est:!own&&!!est,note:[a.location,a.note].filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim()).join(', ').slice(0,2000),done:true};
}
/* Bringt beide Formate in dieselbe Form. */
function foreign(o){
  if(isH75(o)){
    const d=o.data, wo=d.weights&&typeof d.weights==='object'?d.weights:{};
    return {src:'75 Hard',pre:'hard',days:d.days,list:e=>e.workouts,make:h75Workout,weights:Object.keys(wo).map(k=>({date:k,kg:wo[k]?.kg})),plans:{},
      photos:Object.entries(o.photos&&typeof o.photos==='object'?o.photos:{}).filter(([k,v])=>isDate(k)&&typeof v==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(v))};
  }
  return {src:'lenegoeslean',pre:'lgl',days:o.entries,list:e=>e.activities,make:lglWorkout,weights:Array.isArray(o.weights)?o.weights:[],plans:o.plans&&typeof o.plans==='object'?o.plans:{},photos:[]};
}
function lglMerge(o,from){
  const T=structuredClone(S), t=today(), n={add:0,tick:0,steps:0,water:0,weight:0,plan:0,photo:0,skip:0,days:new Set()}, D=d=>T.days[d]??={w:[],m:[],steps:null,water:null,weight:null,note:''};
  const ws=o.weights.filter(w=>w&&isDate(w.date||'')&&lglNum(w.kg)).sort((a,b)=>a.date.localeCompare(b.date)), kg=kgNow()||lglNum(ws.at(-1)?.kg);
  for(const d of Object.keys(o.days).filter(d=>isDate(d)&&d>=from&&d<=t).sort()){
    const e=o.days[d]||{}, l=(Array.isArray(o.list(e))?o.list(e):[]).filter(a=>a&&typeof a==='object').map(a=>o.make(a,kg)), have=T.days[d]?.w||[], used=new Set();
    /* 1. schon übernommen, 2. in der App schon vorhanden oder geplant, 3. neu */
    const open=l.filter(x=>{ const y=have.find(z=>z.id===x.id&&!used.has(z)); if(y){ used.add(y); n.skip++; } return !y; });
    for(const x of open){
      const y=have.find(z=>!used.has(z)&&!z.id.startsWith(o.pre)&&z.type===x.type&&(x.type!=='sonst'||z.title.toLowerCase()===x.title.toLowerCase()));
      if(y){ used.add(y); if(y.done||x.type==='rest'){ n.skip++; continue; } y.done=true; if(x.min) y.min=x.min; if(x.km) y.km=x.km; if(x.kcal){ y.kcal=x.kcal; y.est=x.est; } n.tick++; n.days.add(d); continue; }
      D(d).w.push(x); n.add++; n.days.add(d);
    }
    const st=Math.round(lglNum(e.steps)||0), wa=(lglNum(e.water)||0)/1000;
    if(st>(T.days[d]?.steps||0)){ D(d).steps=st; n.steps++; n.days.add(d); }
    if(wa>(T.days[d]?.water||0)+1e-6){ D(d).water=wa; n.water++; n.days.add(d); }
  }
  for(const w of ws) if(w.date>=from&&w.date<=t&&wdi(w.date)===6&&!T.days[w.date]?.weight){ D(w.date).weight=Math.round(lglNum(w.kg)*10)/10; n.weight++; n.days.add(w.date); }
  const ph=o.photos.filter(([d])=>d>=from&&d<=t&&!PK.has(d)); n.photo=ph.length; ph.forEach(([d])=>n.days.add(d));
  const plans=o.plans;
  for(const d of Object.keys(plans).filter(d=>isDate(d)&&d>=t&&d>=from)) for(const p of Array.isArray(plans[d])?plans[d]:[]){
    if(!p||typeof p!=='object') continue; const x=lglWorkout(p,kg,true), h=T.days[d]?.w||[]; if(h.some(z=>z.id===x.id||z.type===x.type&&(x.type!=='sonst'||z.title===x.title))) continue; D(d).w.push(x); n.plan++; n.days.add(d);
  }
  return {S:T,n,ph};
}
function openLgl(o,from){
  const y=YEAR+'-01-01', ds=Object.keys(o.days).filter(isDate).sort(); from??=ds.at(-1)>=y?y:'0000-01-01';
  const r=lglMerge(o,from), n=r.n, z=[[n.add,'neues Workout oder neuer Ruhetag','neue Workouts und Ruhetage'],[n.tick,'geplantes Workout wird abgehakt','geplante Workouts werden abgehakt'],[n.steps,'Tag mit Schritten','Tage mit Schritten'],[n.water,'Tag mit Wasser','Tage mit Wasser'],[n.weight,'Sonntagsgewicht','Sonntagsgewichte'],[n.plan,'geplantes Workout','geplante Workouts'],[n.photo,'Progress-Foto','Progress-Fotos']].filter(q=>q[0]);
  F={lgl:o,res:r};
  open(`Aus ${o.src} übernehmen`,`<div class="f"><span class="lab">Zeitraum</span><div class="chips">${[[y,'Ab 1. Januar 2027'],['0000-01-01','Alles']].map(([v,l])=>`<button type="button" data-act="lglfrom" data-v="${v}" aria-pressed="${v===from}">${l}</button>`).join('')}</div></div>
  ${z.length?z.map(q=>`<div class="found"><strong class="num">${de(q[0])}</strong> ${q[0]===1?q[1]:q[2]}</div>`).join(''):'<p>In diesem Zeitraum gibt es nichts Neues.</p>'}
  <p class="muted small" style="margin:14px 0">${n.skip?`${pl(n.skip,'Eintrag ist','Einträge sind')} schon da und ${n.skip===1?'wird':'werden'} übersprungen. `:''}Deine Einträge hier bleiben erhalten. Bei Schritten und Wasser zählt der höhere Wert.${o.src==='75 Hard'&&!o.photos.length?' Diese Datei enthält keine Fotos.':''}</p>
  <div class="stack">${z.length?'<button class="btn main" data-act="lglgo">Übernehmen</button>':''}<button class="btn line" data-act="close">Abbrechen</button></div>`);
}
const LGL_ACT = {
  lglfrom(b){ openLgl(F.lgl,b.v); },
  async lglgo(_,el){
    el.disabled=true; if(F.res.ph.length) el.textContent='Fotos werden übernommen …';
    const {S:T,n,ph}=F.res, src=F.lgl.src, b=snap(), added=[]; let bad=0; S=clean(T); const ok=save();
    for(const [d,v] of ph) try{ await pPut(d,await shrink(unb64(v))); added.push(d); }catch(_){ bad++; }
    sheet.close(); render(); if(ok) toast(`${pl(n.days.size,'Tag','Tage')} aus ${src} ergänzt${bad?`, ${pl(bad,'Foto','Fotos')} nicht lesbar`:''}`,b); undoPh=added;
  }
};
