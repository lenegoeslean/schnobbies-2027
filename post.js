'use strict';
/* ---------- Story- und Post-Bilder: direkt auf Canvas gezeichnet, funktioniert offline ---------- */
let P = null;
const POPT = { steps:'Schritte', water:'Wasserziel', kcal:'Trainings-kcal', meals:'Mahlzeiten', weight:'Gewicht' };
const pDays = () => P.kind==='w' ? Array.from({length:7},(_,i)=>add(P.at,i)) : mDays(P.at);
const pTitle = () => P.kind==='w' ? 'KW '+kw(P.at) : MON[+P.at.slice(5)-1];
const pRange = () => { if(P.kind==='m') return P.at.slice(0,4); const e=add(P.at,6); return `${fmt(P.at,{day:'numeric',month:P.at.slice(0,7)===e.slice(0,7)?undefined:'long'})}${P.at.slice(0,7)===e.slice(0,7)?'.':''} bis ${fmt(e,{day:'numeric',month:'long',year:'numeric'})}`.replace('..','.'); };
function openPost(kind){
  const t=today(), cur=ui.month===t.slice(0,7);
  /* Montags und dienstags ist meist die Vorwoche gemeint. */
  P={kind,fmt:'story',at:kind==='m'?ui.month:cur?monday(wdi(t)<2?add(t,-7):t):monday(mDays(ui.month)[0]),title:null,photo:'',on:new Set(['steps','water']),n:0}; postSheet();
}
function postSheet(){
  F={}; P.title??=pTitle(); const ph=[...PK].sort().reverse(); if(P.photo&&!PK.has(P.photo)) P.photo='';
  const chip=(a,v,l,on)=>`<button type="button" data-act="${a}" data-v="${v}" aria-pressed="${on}">${l}</button>`, y=sheet.open?sheet.scrollTop:0;
  open(P.kind==='w'?'Wochen-Post':'Monats-Post',`<div class="pager" style="margin:0 -10px 8px"><button class="icon" data-act="pstep" data-n="-1" aria-label="Zurück">${ic('l')}</button><strong>${P.kind==='w'?pRange():mName(P.at)}</strong><button class="icon" data-act="pstep" data-n="1" aria-label="Vor">${ic('r')}</button></div>
  <div class="chips f" style="justify-content:center">${chip('pfmt','story','Story 9:16',P.fmt==='story')}${chip('pfmt','post','Post 4:5',P.fmt==='post')}</div>
  <canvas id="pcv" class="prev" role="img" aria-label="Vorschau" style="width:${P.fmt==='story'?225:290}px"></canvas>
  <div class="stack f"><button class="btn main" id="pshare" data-act="pshare" disabled>Bild teilen oder sichern</button></div>
  <div class="f"><label for="p-title">Titel</label><input class="in" id="p-title" maxlength="40" autocomplete="off" value="${esc(P.title)}"></div>
  <div class="f"><span class="lab">Zusätzlich zeigen</span><div class="chips">${Object.entries(POPT).map(([k,l])=>chip('popt',k,l,P.on.has(k))).join('')}</div></div>
  <div class="f"><label for="p-photo">Foto im Kopfbereich</label>${ph.length?`<select class="in" id="p-photo"><option value="">Ohne Foto</option>${ph.map(d=>`<option value="${d}"${d===P.photo?' selected':''}>${fmt(d,{day:'numeric',month:'long',year:'numeric'})}</option>`).join('')}</select>`:'<p class="muted small">Sobald du Progress-Fotos hast, kannst du hier eins auswählen.</p>'}</div>
  <p class="muted small">Farben und Schrift kommen vom gewählten Design. Du änderst es in den Einstellungen.</p>`);
  sheet.scrollTop=y; drawPost();
}
const POST_ACT = {
  pstep(b){ const own=P.title!==pTitle(); P.at=P.kind==='w'?add(P.at,7*b.n):shiftM(P.at,+b.n); if(!own) P.title=null; postSheet(); },
  pfmt(b){ P.fmt=b.v; postSheet(); }, popt(b){ P.on.has(b.v)?P.on.delete(b.v):P.on.add(b.v); postSheet(); },
  async pshare(){
    const b=P.blob; if(!b) return; const name=`2027-${P.kind==='w'?'KW'+pad(kw(P.at)):P.at}-${P.fmt}.png`, f=new File([b],name,{type:'image/png'}), mob=/iPhone|iPad|Android/.test(navigator.userAgent);
    if(mob&&navigator.canShare?.({files:[f]})) try{ await navigator.share({files:[f]}); return; }catch(e){ if(e.name==='AbortError') return; }
    const u=URL.createObjectURL(b);
    if(mob) return open('Bild sichern',`<p class="f">Halte das Bild gedrückt und wähle „Zu Fotos hinzufügen“.</p><img src="${u}" alt="Fertiges Bild" style="width:100%;border-radius:12px">`);
    const a=document.createElement('a'); a.href=u; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(u),4000);
  }
};
async function drawPost(){
  const cv=$('#pcv'); if(!cv) return; const run=++P.n, st=P.fmt==='story', W=1080, H=st?1920:1350, css=getComputedStyle(document.documentElement), v=n=>css.getPropertyValue('--'+n).trim();
  const share=$('#pshare'); share.disabled=true; P.blob=null;
  const disp=v('disp'), ydisp=v('ydisp')||disp, dw=v('dw'), yw=v('yw'), ds=S.theme==='berry'?'normal':v('ds');
  try{ await Promise.all([document.fonts.load(`${ds} ${yw} 90px ${ydisp}`),document.fonts.load(`${v('ds')} ${dw} 40px ${disp}`),...[500,600,700,800].map(w=>document.fonts.load(`${w} 30px Inter`))]); }catch(_){}
  let img=null; if(P.photo) try{ const b=await pGet(P.photo), u=URL.createObjectURL(b); img=new Image(); img.src=u; await img.decode(); URL.revokeObjectURL(u); }catch(_){ img=null; }
  if(run!==P.n||!cv.isConnected) return;
  cv.width=W; cv.height=H; const c=cv.getContext('2d'), M=60, k=parseFloat(v('r'))||0, R=k*2.2, INTER='Inter,system-ui,sans-serif';
  const col=Object.fromEntries(['head','headink','bg','card','ink','muted','accent','onaccent','line','soft','sum','onsum','strong','onstrong'].map(n=>[n,v(n)]));
  const box=(x,y,w,h,r,f,s)=>{ c.beginPath(); c.roundRect(x,y,w,h,r); if(f){ c.fillStyle=f; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=2.5; c.stroke(); } };
  /* Text: verkleinert sich bis min, danach wird gekürzt. Liefert die Breite. */
  const tx=(t,x,y,size,w,color,{f=INTER,style='normal',al='left',max=1e4,min=size}={})=>{ c.fillStyle=color; c.textAlign=al; c.textBaseline='alphabetic'; t=String(t);
    for(;;size-=2){ c.font=`${style} ${w} ${size}px ${f}`; if(c.measureText(t).width<=max||size<=min) break; }
    if(c.measureText(t).width>max){ while(t.length>1&&c.measureText(t+'…').width>max) t=[...t].slice(0,-1).join('').trimEnd(); t+='…'; }
    c.fillText(t,x,y); return c.measureText(t).width; };
  const days=pDays(), t=today(), done=d=>sortW(real(d)).filter(x=>x.done), wo=days.flatMap(done), rows=days.map(d=>({d,w:done(d),rest:day(d).w.some(x=>x.type==='rest'),steps:day(d).steps}));

  c.fillStyle=col.bg; c.fillRect(0,0,W,H);
  /* Kopf */
  const HH=img?(st?820:470):(st?560:330), hr=parseFloat(v('hr'))*2.4||0;
  c.save(); c.beginPath(); c.roundRect(0,-60,W,HH+60,[0,0,hr,hr]); c.clip(); c.fillStyle=col.head; c.fillRect(0,0,W,HH);
  if(img){ const s=Math.max(W/img.width,HH/img.height), w=img.width*s, h=img.height*s; c.drawImage(img,(W-w)/2,(HH-h)*.3,w,h);
    const g=c.createLinearGradient(0,HH*.35,0,HH); g.addColorStop(0,'rgba(20,10,8,0)'); g.addColorStop(1,'rgba(20,10,8,.78)'); c.fillStyle=g; c.fillRect(0,0,W,HH);
    const g2=c.createLinearGradient(0,0,0,HH*.4); g2.addColorStop(0,'rgba(20,10,8,.45)'); g2.addColorStop(1,'rgba(20,10,8,0)'); c.fillStyle=g2; c.fillRect(0,0,W,HH*.4); }
  c.restore();
  const hi=img?'#fff':col.headink; let extra=0;
  if(S.theme==='cherry'){ const n=20, w=W/n; for(let i=0;i<n;i++){ c.fillStyle=i%2?'#fff':'#8E1825'; c.beginPath(); c.roundRect(i*w,HH,w,58,[0,0,w/2,w/2]); c.fill(); } extra=50; }
  if(S.theme==='vanilla'){ c.fillStyle='#472D1F'; for(let i=0;i<3;i++) c.fillRect(0,HH+i*13,W,6); extra=30; }
  tx('2027 – Schnobbies Year',M,st?170:80,34,600,hi);
  const rg=pRange(), swash=S.theme==='peony'||S.theme==='berry', tb=HH-(st?118:92)-(swash?(st?26:32):0);
  tx(P.title||pTitle(),M-4,tb,(st?230:165)-(swash?25:0),yw,hi,{f:ydisp,style:ds,max:W-2*M,min:70}); tx(rg,M,HH-(st?56:40),st?38:34,600,hi);

  /* Zahlen */
  const sum=(a,f)=>a.reduce((x,y)=>x+(f(y)||0),0), past=days.filter(d=>d<=t), cells=[];
  cells.push([P.kind==='w'?`${wo.length}/${S.goals.perWeek}`:de(wo.length),wo.length===1&&P.kind==='m'?'Workout':'Workouts'],[de(sum(wo,x=>x.min)),'Minuten']);
  if(P.on.has('steps')) cells.push([de(sum(days,d=>day(d).steps)),'Schritte']);
  if(P.on.has('water')) cells.push([`${past.filter(d=>(day(d).water||0)>=S.goals.water-1e-6).length}×`,'Wasserziel']);
  if(P.on.has('kcal')) cells.push([de(sum(wo,x=>x.kcal)),'kcal ca.']);
  if(P.on.has('meals')){ const m=days.flatMap(d=>day(d).m); cells.push([`${m.filter(x=>x.done).length}/${m.length}`,'Mahlzeiten']); }
  if(P.on.has('weight')){ const w=weights().filter(x=>x[0]>=days[0]&&x[0]<=days.at(-1)).at(-1); cells.push([w?de1(w[1]):'–','kg']); }
  const G=16, per=cells.length>4?Math.ceil(cells.length/2):cells.length, two=cells.length>4, ch=st?(two?136:164):(two?100:128); let y=HH+extra+(st?44:26);
  cells.forEach(([a,b],i)=>{ const r=Math.floor(i/per), n=r&&two?cells.length-per:per, w=(W-2*M-G*(n-1))/n, x=M+(i-r*per)*(w+G), yy=y+r*(ch+G), first=i===0;
    box(x,yy,w,ch,Math.min(R,ch/2.4),first?col.sum:col.card,first?null:col.line);
    tx(a,x+w/2,yy+ch*.54,st?62:54,dw==='400'?400:800,first?col.onsum:col.ink,{f:disp,style:v('ds'),al:'center',max:w-28,min:24}); tx(b,x+w/2,yy+ch*.83,26,600,first?col.onsum:col.muted,{al:'center',max:w-20,min:18}); });
  y+=(two?2:1)*ch+(two?G:0)+(st?30:22); const end=H-(st?150:44);

  if(P.kind==='w'){
    box(M,y,W-2*M,end-y,R,col.card,col.line); const rh=(end-y)/7;
    rows.forEach((r,i)=>{ const yy=y+i*rh, m=yy+rh/2, on=r.w.length>0;
      if(i){ c.fillStyle=col.line; c.fillRect(M+26,yy,W-2*M-52,2); }
      const s=Math.min(rh-18,78); box(M+24,m-s/2,s,s,Math.min(k*1.1,s/2.6),on?col.accent:col.soft); tx(WD[i],M+24+s/2,m+11,31,750,on?col.onaccent:col.muted,{al:'center'});
      const x=M+24+s+24, right=W-M-30, mins=sum(r.w,z=>z.min), sr=P.on.has('steps')&&r.steps, two=!!(mins&&sr); let rw=0;
      if(mins) rw=tx(`${de(mins)} Min.`,right,two?m-4:m+11,31,700,col.ink,{al:'right'}); if(sr) rw=Math.max(rw,tx(`${de(r.steps)} Schritte`,right,mins?m+31:m+10,25,500,col.muted,{al:'right'}));
      if(on){ const em=r.w.slice(0,3).map(z=>SPORTS[z.type][0]).join(' '), ew=tx(em,x,m+15,44,400,col.ink); tx(r.w.map(wname).join(', '),x+ew+18,m+12,34,650,col.ink,{max:right-rw-24-x-ew-18,min:26}); }
      else tx(r.rest?'😴  Ruhetag':'–',x,m+12,32,500,col.muted); });
  } else {
    const off=wdi(days[0]), rn=Math.ceil((off+days.length)/7), by={}; wo.forEach(x=>{ const b=by[x.type]??={n:0,min:0}; b.n++; b.min+=x.min||0; });
    const top=Object.entries(by).sort((a,b)=>b[1].n-a[1].n).slice(0,st?4:0), th=top.length?top.length*70+30+24:0, cw=(W-2*M-44)/7, cd=end-y-th, rh=(cd-22-52-16)/rn;
    box(M,y,W-2*M,cd,R,col.card,col.line); WD.forEach((n,i)=>tx(n,M+22+cw*(i+.5),y+52,25,600,col.muted,{al:'center'}));
    rows.forEach((r,i)=>{ const p=off+i, x=M+22+(p%7)*cw+5, yy=y+22+52+Math.floor(p/7)*rh, on=r.w.length>0, h=rh-10, w=cw-10;
      box(x,yy,w,h,Math.min(k*1.1,20),on?col.accent:col.soft);
      if(on){ const e=Math.min(50,h*.44); tx(i+1,x+w/2,yy+h*.33,Math.min(26,h*.26),700,col.onaccent,{al:'center'}); tx(SPORTS[r.w[0].type][0]+(r.w.length>1?'⁺':''),x+w/2,yy+h*.84,e,600,col.onaccent,{al:'center'}); }
      else tx(i+1,x+w/2,yy+h/2+9,26,600,col.muted,{al:'center'}); });
    if(top.length){ y+=cd+24; box(M,y,W-2*M,th-24,R,col.card,col.line); top.forEach(([q,b],i)=>{ const m=y+15+70*i+35; const ew=tx(SPORTS[q][0],M+32,m+14,42,400,col.ink); tx(SPORTS[q][1],M+32+ew+20,m+12,33,650,col.ink); tx(`${b.n}×${b.min?`, ${de(b.min)} Min.`:''}`,W-M-32,m+11,30,600,col.muted,{al:'right'}); }); }
  }
  cv.toBlob(b=>{ if(run===P.n&&b){ P.blob=b; const s=$('#pshare'); if(s) s.disabled=false; } },'image/png');
}

/* ---------- Workouts als Kalenderdatei ---------- */
let CAL = { span:'4', alarm:'30', time:'18:00', all:false };
function calItems(){
  const t=today(), end=CAL.span==='w'?add(monday(ui.plan),6):CAL.span==='4'?add(t,27):'9999-12-31', from=CAL.span==='w'&&monday(ui.plan)>t?monday(ui.plan):t;
  return Object.keys(S.days).filter(d=>d>=from&&d<=end).sort().flatMap(d=>sortW(real(d)).filter(x=>!x.done&&(CAL.all||!x.cal)).map(x=>({d,x})));
}
const icsEsc = s => s.replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
/* Zeilen dürfen höchstens 75 Byte lang sein. */
function fold(l){ const e=new TextEncoder(); let o='',n=0; for(const ch of l){ const b=e.encode(ch).length; if(n+b>74){ o+='\r\n '; n=1; } o+=ch; n+=b; } return o; }
function ics(items){
  const now=new Date().toISOString().replace(/[-:]|\.\d+/g,''), out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Schnobbies Year 2027//DE','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  const stamp=(d,m)=>{ const x=add(d,Math.floor(m/1440)); m=((m%1440)+1440)%1440; return x.replace(/-/g,'')+'T'+pad(Math.floor(m/60))+pad(m%60)+'00'; };
  for(const {d,x} of items){ const [h,m]=(x.time||CAL.time).split(':').map(Number), a=h*60+m, name=SPORTS[x.type][0]+' '+wname(x), note=[x.title&&SPORTS[x.type][1],x.km&&de(x.km,2)+' km',x.note].filter(Boolean).join('\n');
    out.push('BEGIN:VEVENT',`UID:${x.id}-${d}@schnobbies-year-2027`,'DTSTAMP:'+now,'DTSTART:'+stamp(d,a),'DTEND:'+stamp(d,a+(x.min||60)),'SUMMARY:'+icsEsc(name)); if(note) out.push('DESCRIPTION:'+icsEsc(note));
    if(CAL.alarm!=='') out.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(name),'TRIGGER:-PT'+CAL.alarm+'M','END:VALARM'); out.push('END:VEVENT'); }
  return [...out,'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n';
}
function openCal(){
  F={}; const o=(l,v)=>l.map(([k,n])=>`<option value="${k}"${k===v?' selected':''}>${n}</option>`).join('');
  open('Workouts in den Kalender',`<div class="f"><label for="c-span">Zeitraum</label><select class="in" id="c-span" data-cal="1">${o([['w','KW '+kw(ui.plan)],['4','Nächste 4 Wochen'],['x','Alles Geplante']],CAL.span)}</select></div>
  <div class="two"><div class="f"><label for="c-alarm">Erinnerung</label><select class="in" id="c-alarm" data-cal="1">${o([['','Keine'],['0','Zum Beginn'],['15','15 Min. vorher'],['30','30 Min. vorher'],['60','1 Std. vorher'],['120','2 Std. vorher'],['720','12 Std. vorher']],CAL.alarm)}</select></div><div class="f"><label for="c-time">Falls ohne Uhrzeit</label><input class="in" type="time" id="c-time" data-cal="1" value="${CAL.time}"></div></div>
  <div class="rep f"><button type="button" class="tog" role="switch" aria-checked="${CAL.all}" data-act="calall">Schon übernommene erneut<i></i></button></div>
  <p class="f" id="c-info"></p>
  <div class="stack f"><a class="btn main" id="c-go" data-act="calsafari" target="_blank" style="display:grid;place-items:center;text-decoration:none">Im Kalender öffnen</a><button class="btn" id="c-file" data-act="calfile">Als Datei teilen</button></div>
  <p class="muted small">„Im Kalender öffnen“ führt über Safari: dort auf den Button tippen und die Termine hinzufügen. Klappt das nicht, teile die Datei, wähle „In Dateien sichern“, tippe sie in „Dateien“ an oder halte sie gedrückt und teile sie mit „Kalender“.</p>
  <p class="muted small" style="margin-top:10px">Die Übernahme ist einmalig. Verschiebst oder löschst du ein Workout später in der App, ändere es bitte auch im Kalender.</p>`); calUi();
}
function calUi(){
  CAL.span=$('#c-span').value; CAL.alarm=$('#c-alarm').value; CAL.time=$('#c-time').value||'18:00'; const n=calItems(), z=n.filter(q=>!q.x.time).length;
  $('#c-info').innerHTML=n.length?`<strong>${pl(n.length,'Workout','Workouts')}</strong> vom ${short(n[0].d)} bis ${short(n.at(-1).d)}${z?`, davon ${z} ohne Uhrzeit`:''}`:'Keine neuen offenen Workouts in diesem Zeitraum.';
  $('#c-file').disabled=!n.length;
  /* In der installierten App ausdrücklich Safari öffnen, dort kennt iOS Kalenderdateien. */
  const u=new URL('kalender.html',location.href).href+'#'+encodeURIComponent(ics(n)), g=$('#c-go'); if(n.length) g.href=(navigator.standalone&&u.startsWith('https:')?'x-safari-':'')+u; else g.removeAttribute('href'); $('#c-go').style.opacity=$('#c-file').style.opacity=n.length?1:.45;
}
const calMark = l => { l.forEach(q=>{ q.x.cal=true; }); save(); };
const CAL_ACT = {
  calall(_,el){ CAL.all=!CAL.all; el.setAttribute('aria-checked',CAL.all); calUi(); },
  calsafari(){ const l=calItems(); if(l.length) setTimeout(()=>{ calMark(l); if($('#c-info')) calUi(); },400); },
  async calfile(){
    const l=calItems(), b=new Blob([ics(l)],{type:'text/calendar'}), f=new File([b],'workouts-2027.ics',{type:'text/calendar'});
    if(/iPhone|iPad|Android/.test(navigator.userAgent)&&navigator.canShare?.({files:[f]})) try{ await navigator.share({files:[f]}); calMark(l); calUi(); return; }catch(e){ if(e.name==='AbortError') return; }
    const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=f.name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); calMark(l); calUi();
  }
};
