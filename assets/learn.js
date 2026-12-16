/* VYBZ : ebooks et formations (page formations.html, espace membre, admin).
   db : learn/<id> (fiche publique), learnc/<id> (contenu d'un ebook, comptes connectés), learnbuy/<uid> {items[]} (achats),
   learnsales/<uid> {f:{id:nb}} (places de formation vendues, lecture publique). */
(function(){
  const str=(v,n)=>String(v??'').trim().slice(0,n||400), num=v=>{const n=+v;return isFinite(n)?n:0};
  const LV={1:'Niveau 1',2:'Niveau 2',3:'Niveau 3'}, LVD={1:'Débutant',2:'Intermédiaire',3:'Avancé'};
  const KIND={ebook:'Ebook',formation:'Formation'};
  const LOREM=['Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla, vestibulum id ligula porta felis euismod semper.',
    'Curabitur blandit tempus porttitor. Maecenas sed diam eget risus varius blandit sit amet non magna. Aenean lacinia bibendum nulla sed consectetur, cras mattis consectetur purus sit amet fermentum.',
    'Nullam quis risus eget urna mollis ornare vel eu leo. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Etiam porta sem malesuada magna mollis euismod, donec sed odio dui.',
    'Sed posuere consectetur est at lobortis. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.',
    'Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.'];
  const L=(...i)=>i.map(k=>LOREM[k%LOREM.length]).join('\n\n');
  const IMG={arr:'assets/learn/arrangement.svg',ses:'assets/learn/session.svg',mix:'assets/learn/mixer.svg',eq:'assets/learn/eq.svg'};
  /* Exemples (affichés tant qu'aucun ebook ni formation n'est enregistré dans l'admin) */
  const SEED=[
    {id:'ebook-live12-niveau-1',kind:'ebook',title:'Les bases d\'Ableton Live 12',subtitle:'Prendre en main le logiciel pas à pas',level:1,price:9.9,pages:48,order:1,status:'on',
     desc:L(0,1),points:['Installer et configurer Live 12','Comprendre les vues Session et Arrangement','Importer tes morceaux et caler le BPM','Exporter ton premier mix'],
     chapters:[{t:'Découvrir l\'interface',img:IMG.arr,body:L(0,1,2)},{t:'Les vues Session et Arrangement',img:IMG.ses,body:L(3,4,0)},{t:'Importer et caler tes morceaux',body:L(1,2,3)},{t:'Exporter ton premier mix',img:IMG.mix,body:L(4,0,1)}]},
    {id:'ebook-live12-niveau-2',kind:'ebook',title:'Construire un mix fitness',subtitle:'Arrangement, transitions et gestion du BPM',level:2,price:14.9,pages:72,order:2,status:'on',
     desc:L(2,3),points:['Structurer un mix de 60 minutes','Réussir des transitions fluides','Garder un BPM régulier pour les cours','Préparer les finaux'],
     chapters:[{t:'La structure d\'un mix de cours',img:IMG.arr,body:L(2,3,4)},{t:'Transitions et fondus',img:IMG.ses,body:L(0,4,2)},{t:'Warp et BPM constant',body:L(1,3,0)},{t:'Préparer les finaux',img:IMG.mix,body:L(2,1,4)},{t:'Checklist avant export',body:L(3,0)}]},
    {id:'ebook-live12-niveau-3',kind:'ebook',title:'Mixage et mastering avancés',subtitle:'EQ, compression et rendu final',level:3,price:19.9,pages:96,order:3,status:'on',
     desc:L(4,0),points:['Égaliser chaque piste avec précision','Compression et side-chain','Bus, envois et effets','Mastering pour la salle de sport'],
     chapters:[{t:'L\'égalisation en détail',img:IMG.eq,body:L(4,0,1)},{t:'Compression et side-chain',img:IMG.mix,body:L(2,3,4)},{t:'Bus, envois et effets',img:IMG.ses,body:L(0,1,3)},{t:'Mastering pour la salle',img:IMG.arr,body:L(1,4,2)},{t:'Études de cas',body:L(3,2,0)}]}];
  function norm(id,d){d=d||{};const kind=d.kind==='formation'?'formation':'ebook';
    return {id,kind,title:str(d.title,120)||'Sans titre',subtitle:str(d.subtitle,160),level:[1,2,3].includes(+d.level)?+d.level:1,price:Math.max(0,num(d.price)),desc:str(d.desc,6000),
      points:(Array.isArray(d.points)?d.points:[]).map(x=>str(x,160)).filter(Boolean).slice(0,12),cover:str(d.cover,300),status:['on','soon','hidden','done'].includes(d.status)?d.status:'on',order:num(d.order),
      pages:Math.max(0,Math.floor(num(d.pages))),chapters:(Array.isArray(d.chapters)?d.chapters:[]).map(c=>({t:str(c&&c.t,140)})).filter(c=>c.t),
      dates:(Array.isArray(d.dates)?d.dates:[]).map(x=>({date:str(x&&x.date,10),start:str(x&&x.start,5),end:str(x&&x.end,5)})).filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x.date)).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)),
      format:d.format==='online'?'online':'onsite',place:str(d.place,120),address:str(d.address,200),city:str(d.city,80),duration:str(d.duration,60),trainer:str(d.trainer,120),
      capacity:Math.max(0,Math.floor(num(d.capacity))),maxPer:Math.max(1,Math.floor(num(d.maxPer))||4),program:(Array.isArray(d.program)?d.program:[]).map(x=>({t:str(x&&x.t,140),d:str(x&&x.d,600)})).filter(x=>x.t),
      prereq:str(d.prereq,400),seed:!!d.seed}}
  const SEEDN=SEED.map(x=>({...norm(x.id,{...x,chapters:x.chapters.map(c=>({t:c.t}))}),seed:true}));
  const seedContent=id=>{const x=SEED.find(s=>s.id===id);return x?x.chapters.map(c=>({t:c.t,body:c.body,img:c.img||''})):null};
  const sortL=L=>L.sort((a,b)=>(a.order-b.order)||a.title.localeCompare(b.title,'fr'));
  /* Liste : la base si elle contient au moins une fiche, sinon les exemples */
  function watch(db,cb){if(!db){cb(SEEDN.slice(),true);return()=>{}}
    let un=null;try{un=db.collection('learn').onSnapshot(s=>{const L=s.docs.map(d=>norm(d.id,d.data()));cb(L.length?sortL(L):SEEDN.slice(),!L.length)},()=>cb(SEEDN.slice(),true))}catch{cb(SEEDN.slice(),true)}return typeof un==='function'?un:()=>{}}
  async function content(db,id){const s0=seedContent(id);if(db){try{const s=await db.doc('learnc/'+id).get();if(s.exists&&Array.isArray(s.data().chapters))return s.data().chapters.map(c=>({t:str(c.t,140),body:String(c.body||''),img:str(c.img,300)}))}catch{}}return s0||[]}
  async function sold(db){const m={};if(!db)return m;try{const s=await db.collection('learnsales').get();s.docs.forEach(d=>{const f=d.data()&&d.data().f;if(f&&typeof f==='object')for(const k in f)m[k]=(m[k]||0)+(+f[k]||0)})}catch{}return m}
  const left=(x,S)=>x.capacity?Math.max(0,x.capacity-(S[x.id]||0)):99;
  const past=x=>x.kind==='formation'&&x.dates.length&&x.dates[x.dates.length-1].date<new Date().toISOString().slice(0,10);
  const fmtD=(d,o)=>{const x=new Date(d+'T12:00');if(isNaN(x))return d;const s=x.toLocaleDateString(window.VYBZ_LANG||'fr',o||{weekday:'long',day:'numeric',month:'long',year:'numeric'});return s.charAt(0).toUpperCase()+s.slice(1)};
  const range=x=>!x.dates.length?'Dates à venir':x.dates.length===1?fmtD(x.dates[0].date):fmtD(x.dates[0].date,{day:'numeric',month:'long'})+' → '+fmtD(x.dates[x.dates.length-1].date,{day:'numeric',month:'long',year:'numeric'});
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const okImg=u=>/^(https:\/\/|\/_blob\/|assets\/)/.test(u||'');
  /* Couverture : image importée, sinon couverture générée (ebook : barres de niveau ; formation : date). Dessin dans assets/style.css (.lcv). */
  function cover(x,cls){const img=okImg(x.cover)?`<img src="${esc(x.cover)}" alt="" loading="lazy" onerror="this.remove()">`:'',fo=x.kind==='formation';let art;
    if(fo){const D=x.dates||[],d=D[0],e=D.length>1?D[D.length-1]:null,a=d&&new Date(d.date+'T12:00'),b=e&&new Date(e.date+'T12:00');
      art=a&&!isNaN(a)?`<span class="lcvd"><b>${a.getDate()}${b&&!isNaN(b)?`<i>→${b.getDate()}</i>`:''}</b><em>${esc(fmtD((e||d).date,{month:'short',year:'numeric'}).replace('.',''))}</em></span>`:'<span class="lcvd"><em>Dates à venir</em></span>'}
    else art='<span class="lcvb" aria-hidden="true"><i></i><i></i><i></i></span>';
    return `<div class="lcv lv${x.level} k-${x.kind}${cls?' '+cls:''}"><div class="lcvi"><span class="lcvh"><span class="lcvt">VYBZ</span><span class="lcvk">${fo?'FORMATION':'EBOOK'}</span></span>${art}<span class="lcvl">${LV[x.level]} · ${LVD[x.level]}</span><strong>${esc(x.title)}</strong>${x.subtitle?`<small>${esc(x.subtitle)}</small>`:''}</div>${img}</div>`}
  const uid8=n=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=crypto.getRandomValues(new Uint8Array(n));return [...b].map(v=>a[v%a.length]).join('')};
  window.LEARN={norm,SEED,SEEDN,seedContent,watch,content,sold,left,past,fmtD,range,cover,LV,LVD,KIND,uid8,okImg};
})();
