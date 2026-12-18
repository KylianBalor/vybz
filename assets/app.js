/* VYBZ : données partagées, en-tête, pied de page, panier */
const VYBZ = (() => {
  /* Image introuvable (photo supprimée) : initiales à la place, ou rien plutôt que le texte de remplacement */
  document.addEventListener('error',e=>{ const t=e.target; if(!t||t.tagName!=='IMG') return; if(t.dataset.ini!=null){ const s=document.createElement('span'); s.textContent=t.dataset.ini; t.replaceWith(s); } else if(/\/_blob\//.test(t.getAttribute('src')||'')){ t.alt=''; t.style.visibility='hidden'; } },true);
  const W = 'https://static.wixstatic.com/media/6c73aa_';
  const LOGO = W + '9d80fe0a95fc470aa3f4301787c96f75~mv2.png';
  const NORD = {bpm:135,dur:'54 minutes',style:'Pop / House / Baile Funk / Jersey'};
  // [slug, nom, collection, type, prix, image, ruban, infos, couleurs]
  const SEED = [
    ['stretching-mix','Stretching Mix','','Bien-être',17.9,'','Nouveauté',{},['#DFD3FB','#9272E8']],
    ['training-mix','Training Mix','','Renforcement',17.9,'','Bientôt disponible',{soon:true},['#17213C','#DFD3FB']],
    ['summer-mix-vol2','SUMMER MIX vol.2','Summer','Freestyle',17.9,'dca3d558bec444059c159410dfa8538e~mv2.png','Summer Mix',{bpm:135,dur:'57 minutes',tags:'House · Afro · Techno · Funk'},['#9272E8','#DFD3FB']],
    ['afro-mix','AFRO MIX vol.1','Afro','Freestyle',17.9,'5f060ada57e9427687417bc45824445f~mv2.png','Promotion',{...NORD,date:'09 avril 2026'},['#17213C','#9272E8']],
    ['odin','ODIN','Nordique','Freestyle',17.9,'51045b87a7d6431e97df6358fab0f6a1~mv2.png','Meilleure vente',{...NORD,date:'09 avril 2026'},['#2a2350','#DFD3FB']],
    ['thor','THOR','Nordique','Freestyle',17.9,'2277b19450774f568f808099f4d7da47~mv2.png','',{...NORD,date:'09 avril 2026'},['#7a58e0','#17213C']],
    ['loki','LOKI','Nordique','Freestyle',17.9,'c852ef1ea1f24b1fb3ad93954568e49f~mv2.png','',{...NORD,date:'09 avril 2026'},['#1d2a4f','#b9a6f5']],
    ['freyja','FREYJA','Nordique','Freestyle',17.9,'da9b099fedee4a62a2aa4fbe7fa0171d~mv2.png','',{...NORD,date:'09 avril 2026'},['#9272E8','#17213C']],
    ['heimdall','HEIMDALL','Nordique','Freestyle',17.9,'3d459f59155a4342903bb6af52e78744~mv2.png','',{...NORD,date:'09 avril 2026'},['#17213C','#DFD3FB']],
    ['fenrir','FENRIR','Nordique','Freestyle',17.9,'8c3170e969cc419f930a88158f44c0d7~mv2.png','',{...NORD,date:'12 mars 2026'},['#2a2350','#9272E8']],
    ['zeus','ZEUS','Grecque','Freestyle',17.9,'462c70270f8c47c195a175352a878bed~mv2.png','',{bpm:135,dur:'1 heure et 3 minutes',style:'Pop',date:'12 février 2026'},['#DFD3FB','#17213C']],
    ['demeter','DEMETER','Grecque','Freestyle',17.9,'22123182d106450f8c8aece5d3326410~mv2.png','',{...NORD,date:'15 janvier 2026'},['#7a58e0','#DFD3FB']],
    ['poseidon','POSEIDON','Grecque','Freestyle',17.9,'e496914520964bc188ff29da081ce90d~mv2.png','',{date:'19 décembre 2025'},['#17213C','#9272E8']],
    ['artemis','ARTEMIS','Grecque','Freestyle',17.9,'f38a167bb17b4d1da541273eba001f12~mv2.png','',{date:'10 novembre 2025'},['#9272E8','#DFD3FB']],
    ['copie-de-dionysos','DIONYSOS','Grecque','Freestyle',17.9,'1f6397c651444f55ace9defef7a84ac9~mv2.png','',{date:'11 octobre 2025'},['#2a2350','#b9a6f5']],
    ['copie-de-ares','ARES','Grecque','Freestyle',17.9,'b7e6c4a853bb41b8976382662b7d142d~mv2.png','',{date:'28 septembre 2025'},['#1d2a4f','#9272E8']],
    ['copie-de-apollon','APOLLON','Grecque','Freestyle',17.9,'4bbf343c58cf4499b96e061efe16ffb1~mv2.png','',{tags:'House · Afro · Techno · Funk'},['#9272E8','#DFD3FB']],
    ['kmix-7-summer-mix','KMIX 7 - SUMMER MIX','KMIX','Freestyle',17.9,'4eb3f270e1a047369cc88a407a4f11f1~mv2.png','Summer Mix',{},['#9272E8','#DFD3FB']],
    ['kmix-6','KMIX 6','KMIX','Freestyle',17.9,'74e95bf8cbe74926b653146969a45287~mv2.png','',{date:'26 avril 2025'},['#17213C','#9272E8']],
    ['kmix-5','KMIX 5','KMIX','Freestyle',17.9,'2781823968b04025b3b5ff31a2c097b2~mv2.png','',{date:'16 mars 2025'},['#7a58e0','#17213C']],
    ['kmix-4','KMIX 4','KMIX','Freestyle',17.9,'5010f9cf420449b09941991294c7dd91~mv2.png','',{date:'23 février 2025'},['#2a2350','#DFD3FB']],
    ['kmix-3','KMIX 3','KMIX','Freestyle',17.9,'fb873188a65a40f8a60521fda3bb2a72~mv2.png','',{date:'06 février 2025'},['#1d2a4f','#b9a6f5']],
    ['kmix-2','KMIX 2','KMIX','Freestyle',17.9,'b3840e4d6b4b46d8a0f90c2c0107a186~mv2.png','',{date:'25 janvier 2025'},['#9272E8','#17213C']],
    ['diplo','FINAL DIPLO','','Final',2,'','Final',{},['#DFD3FB','#17213C']]
  ].map(([slug,name,col,type,price,img,rib,info,c],i)=>({slug,name,col,type,price,img,rib,info,c,i,status:info.soon?'soon':'on',desc:'',tags:info.tags?info.tags.split(' · '):[]}));

  /* Données : produits enregistrés depuis l'espace admin (base de données), sinon catalogue intégré */
  let P = SEED, fromDb = false;
  const subs = [];
  const str = (v,max=400) => typeof v==='string' ? v.slice(0,max) : (typeof v==='number' ? String(v) : '');
  const num = v => { const n = +v; return isFinite(n) ? n : 0; };
  const col = v => /^#[0-9a-fA-F]{6}$/.test(v||'') ? v : '';
  const ENERGY=['Explosif','Énergique','Chill','Relax'];
  const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  const relISO = v => { v=String(v||'').trim(); let m=v.match(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?/); if(m) return m[0]; m=v.match(/^(\d{1,2})(?:er)? (\S+) (\d{4})$/); if(!m) return ''; const mo=MOIS.indexOf(m[2].toLowerCase()); return mo<0?'':`${m[3]}-${String(mo+1).padStart(2,'0')}-${m[1].padStart(2,'0')}`; };
  function normalize(id, d){
    const tags = Array.isArray(d.tags) ? d.tags.map(t=>str(t,40)).filter(Boolean).slice(0,20) : [];
    const st0 = ['on','soon','hidden'].includes(d.status) ? d.status : 'on';
    /* Date de sortie : avant ce jour, un mix « En vente » s'affiche en « Bientôt disponible » ou reste masqué (choix de l'admin), puis passe en vente tout seul */
    const release = relISO(d.release||d.date), pre = d.pre==='hidden'?'hidden':'soon', sched = st0!=='hidden' && !!release, upcoming = sched && (release.length>10?release:release+'T00:00')>nowS();
    /* Une date de sortie programmée décide seule : avant = Bientôt disponible (ou masqué), après = En vente, même si le statut admin est « Bientôt disponible » */
    const status = upcoming ? pre : sched ? 'on' : st0;
    return { slug:id, name:str(d.name,80)||id, col:str(d.collection,40), type:str(d.type,40)||'Freestyle', price:num(d.price),
      img:str(d.image,300), rib:str(d.ribbon,30), status, desc:str(d.desc,1200), tags, i:num(d.order),
      info:{ bpm:num(d.bpm)||'', dur:str(d.duration,40), style:str(d.style,120), tags:tags.join(' · '), date:str(d.date,40),
        file:str(d.file,20)||'mp3', track:str(d.track,80), preview:/^https:\/\//.test(d.preview||'')?str(d.preview,300):'', soon:status==='soon', st0, pre, release, upcoming, energy:ENERGY.includes(d.energy)?d.energy:'' },
      c:[col(d.c1)||'#9272E8', col(d.c2)||'#DFD3FB'], ext:normExt(d.ext) };
  }
  /* Extrait audio d'un produit : morceaux base64 stockés en assets (l'hébergement refuse l'audio brut) */
  function normExt(e){ if(!e||!Array.isArray(e.chunks)) return null; const ch=e.chunks.map(String).filter(x=>/^[\w.-]+$/.test(x)).slice(0,200); if(!ch.length) return null;
    return { chunks:ch, mime:/^audio\/[\w.+-]+$/.test(e.mime||'')?e.mime:'audio/mpeg', name:str(e.name,120), dur:Math.max(0,num(e.dur)), at:Math.max(0,num(e.at)), peaks:Array.isArray(e.peaks)?e.peaks.slice(0,400).map(num):[] }; }
  const list = () => P.filter(p=>p.status!=='hidden');
  const bySlug = s => P.find(p=>p.slug===s);
  function ready(fn){ subs.push(fn); try{ applySales(); }catch{} fn(); }
  /* Cycle de vie d'une page : ce qui doit être arrêté quand on la quitte sans recharger */
  let pageGen=0; const leaves=[]; const leave=fn=>{ leaves.push(fn); };
  /* Prix barrés : promotions « sale » (automatiques, sans code) appliquées directement au prix affiché */
  /* Prix barré : promos « Prix barré » et promos automatiques sans minimum d'achat ni limite d'articles (elles valent pour chaque article) */
  const isSale = pr => pr.type!=='pack' && (pr.kind==='sale' || (pr.kind==='auto' && !pr.minTotal && !pr.maxItems));
  function applySales(){ const S=PROMOS.filter(x=>isSale(x)&&live(x)&&inArea(x,'shop'));
    for(const p of P){ if(p.base===undefined) p.base=p.price; const b=p.base; let best=0,who=null;
      for(const pr of S){ if(!eligible(pr,{...p,price:b})) continue; const d=pr.type==='percent'?b*Math.min(100,pr.value)/100:Math.min(b,pr.value); if(d>best){ best=d; who=pr; } }
      best=Math.round(best*100)/100; p.price=Math.max(0,Math.round((b-best)*100)/100); p.sale=best>0?{pct:Math.round(best/b*100),amount:best,name:who.name,end:who.end,stack:who.stack}:null; } }
  const priceHtml = (p,cls='price') => p.sale?`<span class="${cls} onsale"><s>${eur(p.base)}</s><b>${eur(p.price)}</b><em>−${p.sale.pct} %</em></span>`:`<span class="${cls}">${eur(p.price)}</span>`;
  let liveSig='', RAWP=null, dayP='';
  /* un nouveau jour : les mix dont c'est la date de sortie passent en vente */
  setInterval(()=>{ if(RAWP&&dayP&&(today()!==dayP||P.some(p=>p.info.upcoming&&(p.info.release.length>10?p.info.release:p.info.release+'T00:00')<=nowS()))){ dayP=today(); P=RAWP.map(([i,d])=>normalize(i,d)).sort((a,b)=>a.i-b.i||a.name.localeCompare(b.name,'fr')); notify(); } },30000);
  setInterval(()=>{ const sg=PROMOS.filter(x=>live0(x)).map(x=>x.id).join(','); if(sg!==liveSig){ const first=!liveSig&&!sg; liveSig=sg; if(!first) notify(); } },20000);
  const notify = () => { try{ preShop(); }catch{} try{ applySales(); }catch(e){ console.error(e); } subs.forEach(f=>{ try{ f(); }catch(e){ console.error(e); } }); try{ badge(); }catch{} };
  /* Promotions : packs, promos automatiques et codes (gérés dans l'espace admin) */
  const PACKS_SEED = [
    {id:'pack-3',name:'Small pack',kind:'auto',type:'pack',packQty:3,packPrice:47.9,scope:'price',scopeValue:'17.9',active:true},
    {id:'pack-5',name:'Medium pack',kind:'auto',type:'pack',packQty:5,packPrice:71.9,scope:'price',scopeValue:'17.9',active:true},
    {id:'pack-10',name:'Big pack',kind:'auto',type:'pack',packQty:10,packPrice:119.9,scope:'price',scopeValue:'17.9',active:true}];
  let PROMOS = PACKS_SEED;
  /* Sections visées par une promo : boutique, Custom Mix, événements, ebooks & formations (anciennes promos : boutique, + Custom Mix si coché) */
  const AREAS = {shop:'Boutique',cmix:'Custom Mix',events:'Événements',learn:'Ebooks & formations'};
  const promoAreas = d => { const a=Array.isArray(d.areas)?d.areas.filter(x=>AREAS[x]):[]; if(a.length) return [...new Set(a)]; if(d.scope==='cmix') return ['cmix']; return d.cmix?['shop','cmix']:['shop']; };
  const inArea = (pr,a) => Array.isArray(pr.areas)&&pr.areas.includes(a);
  const normPromo = (id,d) => ({ id, name:str(d.name,60)||id, kind:['code','sale'].includes(d.kind)?d.kind:'auto', type:['percent','amount','pack'].includes(d.type)?d.type:'percent',
    value:num(d.value), packQty:Math.max(0,Math.floor(num(d.packQty))), packPrice:num(d.packPrice), code:str(d.code,30).toUpperCase(),
    minTotal:num(d.minTotal), scope:['all','collection','type','product','price','cmix'].includes(d.scope)?d.scope:'all', scopeValue:str(d.scopeValue,80),
    start:str(d.start,16), end:str(d.end,16), active:d.active!==false,
    ambassadorId:str(d.ambassadorId,80), role:str(d.role,20), maxUses:Math.max(0,Math.floor(num(d.maxUses))), uses:Math.max(0,Math.floor(num(d.uses))), maxItems:Math.max(0,Math.floor(num(d.maxItems))), pausePacks:!!d.pausePacks, stack:d.stack!==false, cmix:!!d.cmix, ticketId:str(d.ticketId,80), eventId:str(d.eventId,80), areas:promoAreas(d) });
  const today = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
  /* Dates des promos : « AAAA-MM-JJ » (journée entière) ou « AAAA-MM-JJTHH:MM » (heure précise), heure locale */
  const nowS = () => { const d=new Date(); return today()+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
  const live0 = pr => { const n=nowS(), st=pr.start?(pr.start.length>10?pr.start:pr.start+'T00:00'):'', en=pr.end?(pr.end.length>10?pr.end:pr.end+'T23:59'):''; return pr.active && (!st || st<=n) && (!en || en>=n); };
  const fmtWhen = v => { const m=String(v||'').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/); if(!m) return ''; return `${m[3]}/${m[2]}/${m[1]}`+(m[4]?` à ${m[4]}h${m[5]}`:''); };
  /* Packs mis en pause pendant une promo qui le demande (ex. Black Friday) : ils reviennent tout seuls à la fin de cette promo */
  const packsPausedBy = () => PROMOS.find(x=>x.pausePacks&&x.type!=='pack'&&live0(x))||null;
  const live = pr => live0(pr) && !(pr.type==='pack' && packsPausedBy());
  const eligible = (pr,p) => pr.scope==='all' || (pr.scope==='collection' && p.col===pr.scopeValue) || (pr.scope==='type' && p.type===pr.scopeValue)
    || (pr.scope==='product' && pr.scopeValue.split(',').map(x=>x.trim()).includes(p.slug)) || (pr.scope==='price' && p.price===num(pr.scopeValue));
  const C = (window.claude && typeof window.claude.use === 'function') ? window.claude : null;
  const TKUSED = new Set();
  /* Charge un script une seule fois (QR code, billets) */
  const APPV=((document.querySelector('script[src*="assets/app.js"]')||{}).src||'').split('?v=')[1]||''; const libs = {}; const lib = src => libs[src] || (libs[src] = new Promise((ok,ko)=>{ const s=document.createElement('script'); s.src=src+(APPV&&!src.includes('?')?'?v='+APPV:''); s.onload=ok; s.onerror=()=>{ delete libs[src]; ko(new Error('lib')); }; document.head.appendChild(s); }));
  const rawDbP = C ? C.use('db').catch(()=>null) : Promise.resolve(null);
  /* Les pages reçoivent une base dont les écoutes (onSnapshot) s'arrêtent quand on quitte la page */
  const bindAll=(o,over)=>{ const w={}, seen=new Set(Object.keys(over)); for(let p=o; p&&p!==Object.prototype; p=Object.getPrototypeOf(p)) for(const k of Object.getOwnPropertyNames(p)){ if(seen.has(k)||k==='constructor') continue; seen.add(k); let v; try{ v=o[k]; }catch{ continue; }
      Object.defineProperty(w,k,typeof v==='function'?{value:v.bind(o),enumerable:true}:{get:()=>o[k],enumerable:true}); }
    for(const k in over) Object.defineProperty(w,k,{value:over[k],enumerable:true}); return w; };
  const tracked=ref=>{ if(!ref||typeof ref!=='object') return ref; const over={};
    if(typeof ref.onSnapshot==='function') over.onSnapshot=(...a)=>{ const g=pageGen; const un=ref.onSnapshot(...a.map(f=>typeof f==='function'?(...x)=>{ if(g===pageGen) return f(...x); }:f)); leave(()=>{ try{ if(typeof un==='function') un(); }catch{} }); return un; };
    for(const k of ['doc','collection']) if(typeof ref[k]==='function') over[k]=(...a)=>tracked(ref[k](...a));
    return bindAll(ref,over); };
  const dbP = rawDbP.then(db=>{ if(!db) return db; try{ return (location.pathname.split('/').pop()==='admin.html')?db:tracked(db); }catch{ return db; } });
  const userP = C ? C.use('user').catch(()=>null) : Promise.resolve(null);
  if (C) {
    rawDbP.then(db=>{
      if(!db) return;
      db.collection('promos').onSnapshot(snap=>{
        if(snap.empty) return;
        PROMOS = snap.docs.map(d=>normPromo(d.id,d.data())); notify();
      }, ()=>{});
      db.collection('tkused').onSnapshot(snap=>{ TKUSED.clear(); snap.docs.forEach(d=>{ const c=d.data()&&d.data().codes; if(Array.isArray(c)) c.forEach(x=>TKUSED.add(String(x))); }); notify(); }, ()=>{});
      db.collection('products').onSnapshot(snap=>{
        if(snap.empty) return;
        RAWP = snap.docs.map(d=>[d.id,d.data()]); dayP = today();
        P = RAWP.map(([i,d])=>normalize(i,d)).sort((a,b)=>a.i-b.i||a.name.localeCompare(b.name,'fr'));
        fromDb = true; try{ const c=read(), k=Object.keys(c).filter(s=>!P.some(p=>p.slug===s)); if(k.length){ k.forEach(s=>delete c[s]); write(c); } }catch{} notify();
      }, ()=>{});
    });
  }
  /* Compte client : inscription / connexion par e-mail + mot de passe.
     data/users/<uid>/auth = {email, salt, hash} (PBKDF2-SHA256, mot de passe jamais stocké en clair), data/users/<uid>/profile = fiche ; session dans localStorage. */
  let acct=null, prof=null, auth=null, acctRef=null, authRef=null, acctDone; const acctP=new Promise(r=>acctDone=r);
  if(!C) acctDone();
  /* Site hébergé : comptes Supabase (assets/sb.js) ; dans la preview, SB est null */
  const SB = C && C.sb ? C.sb : null;
  const sbReload = () => { if(/(compte|custom-mix|evenements|panier|admin|ambassadeur)\.html$/.test(location.pathname)) setTimeout(()=>location.reload(),700); };
  const lsStr = k => { try{ return localStorage.getItem(k)||''; }catch{ return ''; } };
  const hex = b => [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  async function pwHash(pw,salt){ const e=new TextEncoder(); const k=await crypto.subtle.importKey('raw',e.encode(pw),'PBKDF2',false,['deriveBits']); return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:e.encode(salt),iterations:150000,hash:'SHA-256'},k,256)); }
  function login(){ try{ localStorage.setItem('vybz-sess',UID); }catch{} acct=prof; loadUser(); notify(); badge(); }
  async function logout(){ try{ localStorage.removeItem('vybz-sess'); }catch{} try{ setRole({}); }catch{} if(SB){ await Promise.race([SB.signOut().catch(()=>{}),new Promise(r=>setTimeout(r,4000))]); try{ Object.keys(localStorage).filter(k=>k.startsWith('vybz-sb')).forEach(k=>localStorage.removeItem(k)); }catch{} UID=null; acctRef=null; authRef=null; prof=null; auth=null; } acct=null; unsub.forEach(f=>{ try{ f(); }catch{} }); unsub=[]; wishRef=null; owned.clear(); wishS.clear(); lsSet('vybz-owned',[]); lsSet('vybz-wish',[]); notify(); badge(); toast('Tu es déconnecté'); go('index.html'); }
  async function saveAcct(d){ if(!acctRef) throw new Error('hors ligne'); const v={...(prof||{}),...d}; await acctRef.set(v); prof=v; if(acct) acct=v; notify(); return v; }
  async function setAuthEmail(em){ if(SB) return; if(authRef&&auth&&em){ auth={...auth,email:String(em).trim().toLowerCase()}; await authRef.set(auth); } }
  /* Prénom : majuscule au début de chaque partie (Jean-Pierre, Marie Claire, D'Artagnan) ; nom en majuscules ; e-mail en minuscules */
  const fmtFirst = v => String(v).toLocaleLowerCase('fr').replace(/(^|[\s\-'’])(\p{L})/gu,(m,a,b)=>a+b.toLocaleUpperCase('fr'));
  const fmtLast = v => String(v).toLocaleUpperCase('fr');
  const fmtMail = v => String(v).trim().toLowerCase();
  function fmtInputs(root,map){ for(const [id,f] of Object.entries(map)){ const el=root.querySelector(id); if(!el) continue; const ap=()=>{ const a=el.selectionStart,b=el.selectionEnd,v=f===fmtMail?String(el.value).toLowerCase():f(el.value); if(v!==el.value){ el.value=v; try{ el.setSelectionRange(a,b); }catch{} } }; el.addEventListener('input',ap); el.addEventListener('blur',()=>{ el.value=f(el.value).trim(); }); } }
  const EYE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const pwField = (id,label,ac) => `<div class="field"><label for="${id}">${label}</label><div class="pwf"><input id="${id}" type="password" autocomplete="${ac}" required><button type="button" class="pwe" data-eye="${id}" aria-label="Afficher le mot de passe">${EYE}</button></div></div>`;
  /* Langue du site : gardée sur l'appareil (vybz-lang) et dans le profil (lang) */
  const LANGS = window.VYBZ_LANGS || [['fr','Français']]; const LANG = window.VYBZ_LANG || 'fr';
  const langSel = (id,cur=LANG) => `<select id="${id}" class="notranslate" translate="no">${LANGS.map(([c,n])=>`<option value="${c}"${c===cur?' selected':''} lang="${c}">${n}</option>`).join('')}</select>`;
  function setLang(c,{save=true,reload=true}={}){ if(!LANGS.some(x=>x[0]===c)) return; try{ localStorage.setItem('vybz-lang',c); }catch{} if(save&&acctRef&&prof&&prof.lang!==c) saveAcct({lang:c}).catch(()=>{}); if(reload&&c!==LANG) setTimeout(()=>location.reload(),save?350:0); }
  /* Mot de passe oublié : e-mail Supabase avec un lien ; au retour (type=recovery), choix du nouveau mot de passe */
  async function recover(b,tab,er,go,close){ const ok=b.querySelector('#auOk'); er.textContent=''; if(ok) ok.textContent='';
    if(!SB){ er.textContent='Disponible sur la version en ligne du site.'; return; }
    const lbl=go.textContent; go.disabled=true;
    try{
      if(tab==='forgot'){ const em=b.querySelector('#auEm').value.trim().toLowerCase(); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ er.textContent='Adresse e-mail invalide.'; return; }
        go.textContent='Envoi…';
        try{ await SB.reset(em); }catch(x){ const ms=String(x&&(x.code||x.message)); er.textContent=/rate|limit|seconds/i.test(ms)?'Trop de demandes : attends quelques minutes avant de réessayer.':"L'e-mail n'a pas pu être envoyé. Réessaie plus tard."; return; }
        ok.textContent=`C'est envoyé ! Si un compte existe avec ${em}, tu vas recevoir un e-mail avec un lien. Pense à regarder dans tes spams.`; return; }
      const pw=b.querySelector('#auPw').value; if(pw.length<8){ er.textContent='Le mot de passe doit faire au moins 8 caractères.'; return; } if(pw!==b.querySelector('#auPw2').value){ er.textContent='Les deux mots de passe ne correspondent pas.'; return; }
      go.textContent='Enregistrement…';
      try{ await SB.newPassword(pw); }catch(x){ const ms=String(x&&x.message); er.textContent=/different|same/i.test(ms)?"Choisis un mot de passe différent de l'ancien.":/session|expired|missing/i.test(ms)?'Le lien a expiré : refais une demande de mot de passe oublié.':/weak|password/i.test(ms)?'Ce mot de passe est trop faible.':'Une erreur est survenue, réessaie.'; return; }
      try{ sessionStorage.removeItem('vybz-recov'); }catch{} login(); close(); toast('Ton mot de passe est changé, tu es connecté.');
    } finally { go.disabled=false; if(go.textContent!==lbl) go.textContent=lbl; } }
  function authBox(why,fn,mode){ let m=document.getElementById('auth');
    if(!m){ m=document.createElement('div'); m.id='auth'; m.className='atc'; m.innerHTML='<div class="atcp aup" role="dialog" aria-modal="true" aria-labelledby="auT" tabindex="-1"></div>'; document.body.appendChild(m);
      m.addEventListener('mousedown',e=>{ if(e.target===m) close(); }); m.addEventListener('click',e=>{ if(e.target.closest('[data-aux]')) close(); const ey=e.target.closest('[data-eye]'); if(ey){ const i=document.getElementById(ey.dataset.eye); i.type=i.type==='password'?'text':'password'; ey.classList.toggle('on',i.type==='text'); } });
      m.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); }); }
    function close(){ m.classList.remove('show'); m.hidden=true; document.documentElement.style.overflow=''; }
    const b=m.firstChild; let tab=mode||(SB||auth?'login':'signup');
    const draw=()=>{ b.innerHTML=`<button type="button" class="aux" data-aux aria-label="Fermer">✕</button><div class="aus">
      <div class="aulogo" aria-hidden="true">VYBZ</div>
      <h3 id="auT">${{login:'Bon retour parmi nous',signup:'Crée ton compte VYBZ',forgot:'Mot de passe oublié',newpw:'Choisis un nouveau mot de passe'}[tab]}</h3>${why&&tab!=='forgot'&&tab!=='newpw'?`<p class="muted">${esc(why)}</p>`:''}
      ${tab==='forgot'?`<p class="muted">Indique l'adresse e-mail de ton compte : tu vas recevoir un lien pour choisir un nouveau mot de passe.</p><form id="auF" novalidate>
        <div class="field"><label for="auEm">E-mail</label><input id="auEm" type="email" autocomplete="email" required></div>
        <button class="btn fill" type="submit" id="auGo">Recevoir le lien</button>
        <p class="auerr" id="auErr" role="alert"></p><p class="auok" id="auOk" role="status"></p>
        <p class="ausw"><button type="button" data-at="login">Retour à la connexion</button></p></form>`
      :tab==='newpw'?`<form id="auF" novalidate>
        ${pwField('auPw','Nouveau mot de passe (8 caractères minimum)','new-password')}
        ${pwField('auPw2','Confirme le mot de passe','new-password')}
        <button class="btn fill" type="submit" id="auGo">Enregistrer</button>
        <p class="auerr" id="auErr" role="alert"></p></form>`:`
      <div class="autabs" role="tablist"><button type="button" role="tab" data-at="login" aria-selected="${tab==='login'}">Se connecter</button><button type="button" role="tab" data-at="signup" aria-selected="${tab==='signup'}">Créer un compte</button></div>
      ${tab==='login'?`<form id="auF" novalidate>
        <div class="field"><label for="auEm">E-mail</label><input id="auEm" type="email" autocomplete="email" required></div>
        ${pwField('auPw','Mot de passe','current-password')}
        <button type="button" class="aufg" data-at="forgot">Mot de passe oublié ?</button>
        <button class="btn fill" type="submit" id="auGo">Se connecter</button>
        <p class="auerr" id="auErr" role="alert"></p>
        <p class="ausw">Pas encore de compte ? <button type="button" data-at="signup">Inscris-toi</button></p></form>`
      :`<form id="auF" novalidate>
        <div class="row2"><div class="field"><label for="auFn">Prénom</label><input id="auFn" autocomplete="given-name" required></div><div class="field"><label for="auLn">Nom</label><input id="auLn" autocomplete="family-name"></div></div>
        <div class="field"><label for="auEm">E-mail</label><input id="auEm" type="email" autocomplete="email" required></div>
        ${pwField('auPw','Mot de passe (8 caractères minimum)','new-password')}
        ${pwField('auPw2','Confirme le mot de passe','new-password')}
        <div class="field"><label for="auLg">Langue du site</label>${langSel('auLg')}</div>
        <label class="nlbox"><input type="checkbox" id="auNl"><span class="nlt"><b>Recevoir la newsletter VYBZ</b><small>Reçois ton mix gratuitement</small></span><i class="nlv" aria-hidden="true"></i></label>
        <button class="btn fill" type="submit" id="auGo">Créer mon compte</button>
        <p class="auerr" id="auErr" role="alert"></p>
        <p class="ausw">Déjà un compte ? <button type="button" data-at="login">Connecte-toi</button></p></form>
      <ul class="auben"><li>Tes mix achetés, retéléchargeables à vie</li><li>Ta liste de souhaits sur tous tes appareils</li><li>Tes commandes et tes Custom Mix suivis</li></ul>`}`}</div>`;
      b.querySelectorAll('[data-at]').forEach(x=>x.onclick=()=>{ const e0=b.querySelector('#auEm'), em=e0?e0.value:''; tab=x.dataset.at; draw(); const e1=b.querySelector('#auEm'); if(e1&&em) e1.value=em; });
      const em0=(auth&&auth.email)||(prof&&prof.email)||'', emI=b.querySelector('#auEm'); if(em0&&emI) emI.value=em0;
      if(tab==='signup'&&prof){ b.querySelector('#auFn').value=prof.firstName||''; b.querySelector('#auLn').value=prof.lastName||''; }
      fmtInputs(b,{'#auFn':fmtFirst,'#auLn':fmtLast,'#auEm':fmtMail});
      b.querySelector('#auF').onsubmit=async e=>{ e.preventDefault(); const er=b.querySelector('#auErr'), go=b.querySelector('#auGo');
        if(tab==='forgot'||tab==='newpw') return recover(b,tab,er,go,close);
        const v=id=>b.querySelector(id).value.trim().slice(0,120), pw=b.querySelector('#auPw').value;
        const em=v('#auEm').toLowerCase(); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ er.textContent='Adresse e-mail invalide.'; return; }
        if(!acctRef&&!SB){ er.textContent="La connexion fonctionne sur la version en ligne du site."; return; }
        const lbl=go.textContent; go.disabled=true; er.textContent='';
        try{
          if(SB){ const nm=tab==='signup'?v('#auFn'):'';
            if(tab==='login'){ if(!pw){ er.textContent='Indique ton mot de passe.'; return; } go.textContent='Connexion…';
              try{ await SB.signIn(em,pw); }catch(x){ er.textContent=/confirm/i.test(String(x&&x.message))?"Confirme d'abord ton adresse e-mail.":'E-mail ou mot de passe incorrect.'; return; }
              await initAcct(); close(); toast(`Content de te revoir ${esc((prof&&prof.firstName)||'')} !`); if(fn) fn(); sbReload(); return; }
            if(!nm){ er.textContent='Indique ton prénom.'; return; } if(pw.length<8){ er.textContent='Le mot de passe doit faire au moins 8 caractères.'; return; } if(pw!==b.querySelector('#auPw2').value){ er.textContent='Les deux mots de passe ne correspondent pas.'; return; }
            go.textContent='Création…';
            try{ await SB.signUp(em,pw,{name:fmtFirst(nm)}); }catch(x){ const ms=String(x&&x.message);
              if(/registered|exists/i.test(ms)){ er.innerHTML='Tu as déjà un compte. <button type="button" class="aulink" data-at2>Connecte-toi</button>'; er.querySelector('[data-at2]').onclick=()=>{ tab='login'; draw(); b.querySelector('#auEm').value=em; }; }
              else er.textContent=x&&x.code==='confirm'?"Ton compte est créé : confirme ton adresse e-mail puis connecte-toi.":/password/i.test(ms)?'Ce mot de passe est trop faible.':'Une erreur est survenue, réessaie.'; return; }
            await initAcct(); const lg=b.querySelector('#auLg').value; await saveAcct({firstName:fmtFirst(nm),lastName:fmtLast(v('#auLn')),email:em,newsletter:b.querySelector('#auNl').checked,lang:lg,createdAt:Date.now()}); acct=prof; notify(); badge(); setLang(lg,{save:false});
            close(); toast(`Bienvenue ${esc(fmtFirst(nm))}, ton compte est créé`); if(fn) fn(); sbReload(); return; }
          if(tab==='login'){ if(!pw){ er.textContent='Indique ton mot de passe.'; return; } go.textContent='Connexion…';
            if(!auth){ er.innerHTML='Aucun compte trouvé avec cet e-mail. <button type="button" class="aulink" data-at2>Crée ton compte</button>'; er.querySelector('[data-at2]').onclick=()=>{ tab='signup'; draw(); b.querySelector('#auEm').value=em; }; return; }
            if(auth.email!==em||await pwHash(pw,auth.salt)!==auth.hash){ er.textContent='E-mail ou mot de passe incorrect.'; return; }
            login(); close(); toast(`Content de te revoir ${esc((prof&&prof.firstName)||'')} !`); if(fn) fn();
          } else {
            if(auth){ er.innerHTML='Tu as déjà un compte. <button type="button" class="aulink" data-at2>Connecte-toi</button>'; er.querySelector('[data-at2]').onclick=()=>{ tab='login'; draw(); b.querySelector('#auEm').value=em; }; return; }
            if(!v('#auFn')){ er.textContent='Indique ton prénom.'; return; } if(pw.length<8){ er.textContent='Le mot de passe doit faire au moins 8 caractères.'; return; } if(pw!==b.querySelector('#auPw2').value){ er.textContent='Les deux mots de passe ne correspondent pas.'; return; }
            go.textContent='Création…'; const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
            const a={email:em,salt,hash:await pwHash(pw,salt),at:Date.now()};
            const lg=b.querySelector('#auLg').value; await saveAcct({firstName:fmtFirst(v('#auFn')),lastName:fmtLast(v('#auLn')),email:em,newsletter:b.querySelector('#auNl').checked,lang:lg,createdAt:(prof&&prof.createdAt)||Date.now()}); setLang(lg,{save:false});
            await authRef.set(a); auth=a; login(); close(); toast(`Bienvenue ${esc(fmtFirst(v('#auFn')))}, ton compte est créé`); if(fn) fn(); }
        }catch{ er.textContent='Une erreur est survenue, réessaie.'; }
        finally{ go.disabled=false; go.textContent=lbl; } };
    };
    draw(); m.hidden=false; requestAnimationFrame(()=>m.classList.add('show')); document.documentElement.style.overflow='hidden'; b.focus(); }
  async function needAcct(why,fn){ if(!acct) await Promise.race([acctP,new Promise(r=>setTimeout(r,2500))]); if(acct) fn(); else authBox(why,fn); }
  /* Compte : mix achetés (commandes) et liste de souhaits, chargés seulement quand le client est connecté */
  let UID=null, DB=null, unsub=[];
  function loadUser(){ const db=DB, uid=UID; if(!db||!uid) return; unsub.forEach(f=>{ try{ f(); }catch{} }); unsub=[];
    let adm0=false; userP.then(u=>u&&u.canEdit()).then(v=>{ adm0=!!v; setRole({...ROLE,admin:adm0||!!ROLE.adm1}); }).catch(()=>{});
    const offR=db.doc('roles/'+uid).onSnapshot(s=>{ const d=s.exists?s.data()||{}:{}; setRole({admin:adm0||d.admin===true,adm1:d.admin===true,amb:d.amb||null,ambKey:d.ambKey||null,partner:d.partner||null}); },()=>{}); if(typeof offR==='function') unsub.push(offR);
    const off=db.doc('orders/'+uid).onSnapshot(s=>{ const L=s.exists&&Array.isArray(s.data().orders)?s.data().orders:[]; owned.clear(); L.forEach(o=>(o&&Array.isArray(o.items)?o.items:[]).forEach(i=>i&&i.slug&&owned.add(String(i.slug)))); lsSet('vybz-owned',[...owned]); badge(); notify(); },()=>{}); if(typeof off==='function') unsub.push(off);
    wishRef=db.doc('data/users/'+uid+'/wish');
    wishRef.get().then(s=>{ const L=s.exists&&Array.isArray(s.data().slugs)?s.data().slugs.map(String):null; if(L){ const loc=[...wishS]; wishS.clear(); L.forEach(x=>wishS.add(x)); if(loc.some(x=>!wishS.has(x))){ loc.forEach(x=>wishS.add(x)); wishSave(); } lsSet('vybz-wish',[...wishS]); notify(); } else if(wishS.size) wishSave(); }).catch(()=>{}); }
  async function initAcct(){ const [db,u]=await Promise.all([rawDbP,userP]); if(!db||!u){ acctDone(); return; } let uid=null; try{ uid=await u.id(); }catch{} if(!uid){ acctDone(); return; }
    UID=uid; DB=db; acctRef=db.doc('data/users/'+uid+'/profile'); authRef=db.doc('data/users/'+uid+'/auth');
    if(SB){ try{ const ps=await acctRef.get(); prof=ps.exists?ps.data():null; }catch{} let me=null; try{ me=await u.me(); }catch{} auth={email:(me&&me.email)||''}; acct=prof||{email:auth.email}; }
    else { try{ const [ps,as]=await Promise.all([acctRef.get(),authRef.get()]); prof=ps.exists?ps.data():null; auth=as.exists?as.data():null; }catch{}
      acct = prof&&auth&&lsStr('vybz-sess')===uid ? prof : null; }
    if(acct) loadUser(); else { owned.clear(); wishS.clear(); lsSet('vybz-owned',[]); lsSet('vybz-wish',[]); }
    if(acct&&prof&&prof.lang&&prof.lang!==LANG&&!/admin\.html$/.test(location.pathname)) setLang(prof.lang,{save:false});
    acctDone(); notify(); badge(); }
  if (C) initAcct().catch(()=>acctDone());
  acctP.then(()=>{ let r='',x=''; try{ r=sessionStorage.getItem('vybz-recov'); x=sessionStorage.getItem('vybz-recov-err'); sessionStorage.removeItem('vybz-recov-err'); }catch{}
    if(x&&!r){ toast('Ce lien a expiré ou a déjà servi : refais une demande.'); authBox('',null,'forgot'); return; } if(!r) return; if(SB&&UID) authBox('',null,'newpw'); else try{ sessionStorage.removeItem('vybz-recov'); }catch{} });
  /* Espace ambassadeur : clé dérivée de l'identifiant et du mot de passe (PBKDF2) */
  const ambKey = async (login,pass) => { const e=new TextEncoder(); const k=await crypto.subtle.importKey('raw',e.encode(String(login).trim().toLowerCase()+'\n'+String(pass)),'PBKDF2',false,['deriveBits']);
    const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:e.encode('vybz-ambassadeur-v1'),iterations:200000,hash:'SHA-256'},k,256);
    return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); };
  const cHash = s => { let h=5381; for(const ch of String(s)) h=((h*33)^ch.charCodeAt(0))>>>0; return h.toString(36); };
  const eur = n => n.toFixed(2).replace('.',',')+' €';
  const esc = s => String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const imgUrl = (p,w=600) => !p.img ? '' : /^(https:\/\/|\/_blob\/)/.test(p.img) ? p.img : /^[0-9a-f]{32}~mv2\.\w+$/.test(p.img) ? `${W}${p.img}/v1/fill/w_${w},h_${w},al_c,q_85/${p.slug}.jpg` : '';
  const short = p => p.name.replace(/ ?- ?SUMMER MIX/,'').replace('FINAL ','');

  const lum = h => { const m=String(h).match(/^#?([0-9a-f]{6})$/i); if(!m) return 0; const v=[0,2,4].map(i=>{ const c=parseInt(m[1].slice(i,i+2),16)/255; return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4); }); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
  /* 5 palettes de la cover par défaut, aux couleurs VYBZ, attribuées par article (ordre de la boutique, pour que deux voisins diffèrent) : [fond, disque, étiquette] */
  const PAL = [['#9272E8','#17213C','#DFD3FB'],['#17213C','#9272E8','#DFD3FB'],['#DFD3FB','#9272E8','#17213C'],['#2a2350','#DFD3FB','#9272E8'],['#17213C','#111118','#b9a6f5']];
  const cvar = p => { if(Number.isFinite(+p.i)) return ((+p.i%5)+5)%5; let h=0; for(const ch of String(p.slug)) h=(h*31+ch.charCodeAt(0))>>>0; return h%5; };
  const ccol = p => { const v=cvar(p); return [...PAL[v],v]; };
  /* Pochettes sans clignotement : tant que la photo charge, on montre un fond uni (pas le vinyle dessiné, qui serait remplacé d'un coup), puis un seul fondu.
     Une photo déjà vue dans la session s'affiche directement, sans fondu. */
  const IMGS = new Set(); try{ JSON.parse(sessionStorage.getItem('vybz-img')||'[]').forEach(x=>IMGS.add(x)); }catch{}
  const imgOk = im => { im.classList.add('ld'); const u=im.getAttribute('src'); if(u&&!IMGS.has(u)){ IMGS.add(u); try{ sessionStorage.setItem('vybz-img',JSON.stringify([...IMGS].slice(-300))); }catch{} } };
  /* Préchargement : les pochettes de la boutique sont chargées en arrière-plan, 4 à la fois, dès que la page est calme (accueil compris).
     Au survol d'un mix, sa grande pochette (fiche article) est chargée d'avance. Rien si l'économie de données est activée. */
  const PRE = new Set(); let preQ=[], preN=0, preT=0;
  const preRun = () => { while(preN<4&&preQ.length){ const u=preQ.shift(), im=new Image(); preN++; im.decoding='async'; im.onload=()=>{ IMGS.add(u); try{ sessionStorage.setItem('vybz-img',JSON.stringify([...IMGS].slice(-300))); }catch{} preN--; preRun(); }; im.onerror=()=>{ preN--; preRun(); }; im.src=u; } };
  const preload = (u,first) => { if(!u||PRE.has(u)||IMGS.has(u)) return; const c=navigator.connection; if(c&&(c.saveData||/2g/.test(c.effectiveType||''))) return; PRE.add(u); first?preQ.unshift(u):preQ.push(u); preRun(); };
  const preShop = () => { clearTimeout(preT); preT=setTimeout(()=>{ const go=()=>{ try{ list().filter(p=>p.status==='on').slice(0,24).forEach(p=>preload(imgUrl(p,500))); }catch{} }; window.requestIdleCallback?requestIdleCallback(go,{timeout:3000}):go(); },1200); };
  document.addEventListener('pointerover',e=>{ const a=e.target.closest&&e.target.closest('a[href^="produit.html#"]'); if(!a||a._pre) return; a._pre=1; const p=bySlug(decodeURIComponent(a.getAttribute('href').split('#')[1]||'')); if(p) preload(imgUrl(p,900),true); },{passive:true});
  const cover = (p,w) => { const [k1,k2,k3,v]=ccol(p), u=imgUrl(p,w), seen=u&&IMGS.has(u); return `<div class="cover cv${v}${p.type==='Final'?' isfin':''}${u?' wi':''}" style="--c1:${esc(k1)};--c2:${esc(k2)};--c3:${esc(k3)};--ct:${lum(k1)>.45?'#17213C':'#fff'};--ln:${lum(k1)>.45?'rgba(23,33,60,.13)':'rgba(255,255,255,.07)'};--n:${Math.max(4,...short(p).split(/\s+/).map(x=>x.length))}">
    <div class="art"><em>VYBZ${p.type==='Final'?(p.info&&p.info.bpm?' · '+esc(p.info.bpm)+' BPM':''):p.col?' · '+esc(p.col):''}</em><b>${p.type==='Final'?'<small class="fl">FINAL</small>':''}${esc(short(p))}</b></div>
    ${u?`<img src="${esc(u)}" alt="Pochette ${esc(p.name)}"${seen?' class="ld nf"':' loading="lazy"'} decoding="async" onload="VYBZ.imgOk(this)" onerror="this.parentNode.classList.remove('wi');this.remove()">`:''}
    ${p.rib?`<span class="ribbon">${esc(p.rib)}</span>`:''}${owned.has(p.slug)?'<span class="bought"><i aria-hidden="true">✓</i>ACHETÉ</span>':''}</div>`; };

  /* Styles musicaux d'un mix : tags + champ « style » de l'admin */
  const styles = p => [...new Set([...(p.tags||[]),...String(p.info&&p.info.style||'').split(/[\/·,;]+/)].map(x=>x.trim()).filter(x=>x&&x.length<=30))];
  /* Mix achetés et liste de souhaits (liés au compte, copie locale en secours) */
  const owned = new Set(), wishS = new Set();
  const lsGet = k => { try{ return JSON.parse(localStorage.getItem(k))||[]; }catch{ return []; } };
  const lsSet = (k,v) => { try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} };
  lsGet('vybz-owned').forEach(x=>owned.add(x)); lsGet('vybz-wish').forEach(x=>wishS.add(x));
  let wishRef = null;
  const wishSave = () => { lsSet('vybz-wish',[...wishS]); if(wishRef) wishRef.set({slugs:[...wishS].slice(0,300),at:Date.now()}).catch(()=>{}); };
  const wish = {
    has: s => wishS.has(s)&&!owned.has(s), list: () => [...wishS].filter(s=>!owned.has(s)),
    toggle(s){ wishS.has(s)?wishS.delete(s):wishS.add(s); wishSave(); const on=wishS.has(s);
      /* mise à jour sur place : redessiner la page ferait clignoter toutes les covers */
      document.querySelectorAll('[data-wish]').forEach(x=>{ if(x.dataset.wish!==s) return; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); const l=x.getAttribute('aria-label'); if(l) x.setAttribute('aria-label',l.replace(/^(Retirer de|Ajouter à)/,on?'Retirer de':'Ajouter à')); });
      if(here==='compte.html') notify(); return on; },
    remove(arr){ let ch=false; for(const s of arr) if(wishS.delete(s)) ch=true; if(ch){ wishSave(); notify(); } } };
  const heart = p => owned.has(p.slug) ? '' : `<button type="button" class="wish${wishS.has(p.slug)?' on':''}" data-wish="${esc(p.slug)}" aria-pressed="${wishS.has(p.slug)}" aria-label="${wishS.has(p.slug)?'Retirer de':'Ajouter à'} ma liste de souhaits : ${esc(p.name)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg></button>`;
  /* Bouton d'ajout des cartes : « Dans ton panier » (ouvre le panier) quand le mix y est déjà */
  const ICK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const addBtn = p => cart.has(p.slug)?`<button class="btn add incart" data-add="${esc(p.slug)}" aria-label="${esc(p.name)} est dans ton panier, voir le panier">${ICK}<span>Dans ton panier</span></button>`:`<button class="btn fill add" data-add="${esc(p.slug)}">Ajouter au panier</button>`;
  window.addEventListener('vybz-cart',()=>{ document.querySelectorAll('button.add[data-add]:not(.own):not([disabled])').forEach(b=>{ const p=bySlug(b.dataset.add); if(!p) return; const t=document.createElement('div'); t.innerHTML=addBtn(p); const nb=t.firstChild; if(nb.className!==b.className) b.replaceWith(nb); }); });
  const card = p => { const s=player.state(), on=!!(p.ext&&s.playing&&s.track&&s.track.slug===p.slug&&s.track.keep==='prod'); return `<article class="card">
    <div class="cw"><a href="produit.html#${esc(p.slug)}" aria-label="${esc(p.name)}">${cover(p,500)}</a>${heart(p)}${p.ext?`<button type="button" class="cplay${on?' on':''}" data-play="${esc(p.slug)}" data-n="${esc(p.name)}" aria-label="${on?'Mettre en pause':'Écouter'} l'extrait de ${esc(p.name)}">${IC}</button>`:''}</div>
    <div class="meta"><h3><a href="produit.html#${esc(p.slug)}">${esc(p.name)}</a></h3><small>${esc([p.type,p.col].filter(Boolean).join(' · '))}</small>${priceHtml(p)}</div>
    ${owned.has(p.slug)?`<button class="btn ghost add own" data-add="${esc(p.slug)}">✓ Déjà acheté</button>`:(p.info.soon?`<button class="btn ghost add" data-add="${esc(p.slug)}" disabled>${p.info.upcoming?'Sortie le '+fmtWhen(String(p.info.release).slice(0,10)).replace(/\/\d{4}/,''):'Bientôt disponible'}</button>`:addBtn(p))}</article>`; };

  /* PANIER (stocké dans le navigateur) */
  const KEY = 'vybz-cart';
  let mem = {};
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return mem; } };
  const write = c => { mem = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} badge(); try{ window.dispatchEvent(new Event('vybz-cart')); }catch{} };
  const cart = {
    get: read,
    add(slug){ if(owned.has(slug)) return; const c=read(); c[slug]=1; write(c); },
    set(slug,q){ const c=read(); if(q>0) c[slug]=1; else delete c[slug]; write(c); },
    has(slug){ return !!read()[slug]; },
    clear(){ write({}); },
    count(){ return cart.lines().length; },
    lines(){ return Object.keys(read()).filter(s=>!owned.has(s)).map(s=>[bySlug(s),1]).filter(x=>x[0]&&x[0].status==='on'); },
    // Remises : packs, puis promos automatiques, puis code promo
    totals(code){
      const L=cart.lines(); const sub=L.reduce((a,[p,q])=>a+p.price*q,0); const disc=[]; let rest=sub;
      const promos=PROMOS.filter(x=>live(x)&&(inArea(x,'shop')||x.type==='pack'));
      /* Offres non cumulables : un article en prix barré non cumulable n'a droit à rien d'autre ; une remise non cumulable ne se combine avec aucune autre */
      const excl=new Set(L.filter(([p])=>p.sale&&p.sale.stack===false).map(([p])=>p.slug));
      const elig=(pr,p)=>!excl.has(p.slug)&&eligible(pr,p);
      const can=pr=>!disc.some(d=>d.id!==pr.id&&(d.solo||!pr.stack)); const pk={};
      // packs : on regroupe les unités éligibles, la plus grande formule d'abord
      for(const pr of promos.filter(x=>x.kind==='auto'&&x.type==='pack'&&x.packQty>1).sort((a,b)=>b.packQty-a.packQty)){
        if(!can(pr)) continue;
        const units=L.filter(([p])=>elig(pr,p)).flatMap(([p,q])=>Array(q).fill({s:p.slug,v:p.price})).sort((a,b)=>b.v-a.v);
        const used=disc.filter(d=>d.pack&&d.scope===pr.scope+pr.scopeValue).reduce((a,d)=>a+d.units,0);
        let avail=units.slice(used); let k=0;
        while(avail.length>=pr.packQty){ const grp=avail.splice(0,pr.packQty), tot=grp.reduce((a,b)=>a+b.v,0); const save=tot-pr.packPrice; if(save<=0) break; k++; grp.forEach(g=>{ pk[g.s]=Math.round((g.v-save*g.v/tot)*100)/100; }); disc.push({id:pr.id,label:pr.name+' ('+pr.packQty+')',amount:save,pack:true,units:pr.packQty,scope:pr.scope+pr.scopeValue,solo:!pr.stack}); }
      }
      rest=sub-disc.reduce((a,d)=>a+d.amount,0);
      const apply=pr=>{ const u=L.filter(([p])=>elig(pr,p)).flatMap(([p,q])=>Array(q).fill(p.price)).sort((a,b)=>b-a); const base=(pr.maxItems?u.slice(0,pr.maxItems):u).reduce((a,b)=>a+b,0); if(!base||sub<pr.minTotal) return 0;
        const amt=pr.type==='percent'?Math.min(base,rest)*pr.value/100:Math.min(pr.value,base,rest); return Math.max(0,Math.round(amt*100)/100); };
      for(const pr of promos.filter(x=>x.kind==='auto'&&x.type!=='pack'&&!isSale(x))){ if(!can(pr)) continue; const amt=apply(pr); if(amt>0){ disc.push({id:pr.id,label:pr.name,amount:amt,solo:!pr.stack}); rest-=amt; } }
      /* jusqu'à 2 codes promo (texte séparé par des virgules ou tableau) */
      const CL=[...new Set((Array.isArray(code)?code:String(code||'').split(',')).map(c=>String(c).trim().toUpperCase()).filter(Boolean))].slice(0,2);
      const codes=[], msgs={};
      for(const c of CL){ const pr=promos.find(x=>x.kind==='code'&&x.code===c); let m='';
        if(!pr) m=/^EVT-/i.test(c)?'Ce code s\'active quand ton billet est scanné à l\'entrée de l\'événement.':'Code invalide ou expiré.';
        else if(pr.maxUses && pr.uses>=pr.maxUses) m='Ce code a atteint son nombre maximum d\'utilisations.';
        else if(pr.ticketId && TKUSED.has(pr.code)) m='Ce code a déjà été utilisé.';
        else if(!can(pr)) m=pr.stack?'Ce code n\'est pas cumulable avec la réduction déjà appliquée.':'Ce code n\'est pas cumulable avec les réductions déjà appliquées.';
        else { const amt=apply(pr); if(amt>0){ disc.push({id:pr.id,label:'Code '+pr.code,amount:amt,code:pr.code,solo:!pr.stack}); rest-=amt; codes.push(pr.code); } else m=excl.size&&L.some(([p])=>eligible(pr,p))?'Ce code n\'est pas cumulable avec le prix barré.':sub<pr.minTotal?`Ce code demande ${eur(pr.minTotal)} d'achat minimum.`:'Ce code ne s\'applique à aucun article du panier.'; }
        if(m) msgs[c]=m; }
      const d=Math.round(disc.reduce((a,x)=>a+x.amount,0)*100)/100;
      return {sub, disc:d, lines:disc, total:Math.max(0,Math.round((sub-d)*100)/100), code:codes[0]||null, codes, msgs, codeMsg:Object.values(msgs)[0]||'', pk};
    }
  };

  /* Custom Mix : promos qui incluent le Custom Mix (case « Inclure le Custom Mix ») */
  const AREA_TO = {cmix:'au Custom Mix',events:'aux événements',learn:'aux ebooks et formations',shop:'à la boutique'};
  function cmixPrice(items, code){ return areaPrice('cmix', items, code); }
  /* Prix d'une section hors boutique (Custom Mix, billets, ebooks, formations) : prix barrés, promos automatiques, puis un code */
  function areaPrice(area, items, code){
    const r2=x=>Math.round(x*100)/100, promos=PROMOS.filter(x=>inArea(x,area)&&x.type!=='pack'&&live0(x));
    const its=items.map(it=>{ let best=0, who=null; for(const pr of promos.filter(isSale)){ const d=pr.type==='percent'?it.price*Math.min(100,pr.value)/100:Math.min(it.price,pr.value); if(d>best){best=d;who=pr;} } return {...it, base:it.price, price:r2(it.price-best), sale:who}; });
    const sub=its.reduce((a,i)=>a+i.price,0), excl=its.some(i=>i.sale&&i.sale.stack===false), disc=[]; let rest=sub;
    const can=pr=>!excl&&!disc.some(d=>d.id!==pr.id&&(d.solo||!pr.stack)) && !(its.some(i=>i.sale)&&!pr.stack);
    const apply=pr=>{ if(!rest||sub<pr.minTotal) return 0; return Math.max(0,r2(pr.type==='percent'?rest*Math.min(100,pr.value)/100:Math.min(pr.value,rest))); };
    for(const pr of promos.filter(x=>x.kind==='auto'&&!isSale(x))){ if(!can(pr)) continue; const a=apply(pr); if(a>0){ disc.push({id:pr.id,label:pr.name,amount:a,solo:!pr.stack}); rest-=a; } }
    let codeOk=null, codeMsg='';
    if(code){ const c=String(code).trim().toUpperCase(), pr=promos.find(x=>x.kind==='code'&&x.code===c);
      if(!pr) codeMsg=PROMOS.some(x=>x.kind==='code'&&x.code===c&&live0(x))?'Ce code ne s\'applique pas '+(AREA_TO[area]||'ici')+'.':'Code invalide ou expiré.';
      else if(pr.maxUses&&pr.uses>=pr.maxUses) codeMsg='Ce code a atteint son nombre maximum d\'utilisations.';
      else if(!can(pr)) codeMsg='Ce code n\'est pas cumulable avec la réduction déjà appliquée.';
      else { const a=apply(pr); if(a>0){ disc.push({id:pr.id,label:'Code '+pr.code,amount:a,code:pr.code,solo:!pr.stack}); rest-=a; codeOk=pr.code; } else codeMsg=sub<pr.minTotal?`Ce code demande ${eur(pr.minTotal)} d'achat minimum.`:'Ce code ne s\'applique pas.'; } }
    const d=r2(disc.reduce((a,x)=>a+x.amount,0));
    return {items:its, base:r2(its.reduce((a,i)=>a+i.base,0)), sub:r2(sub), disc:d, lines:disc, total:Math.max(0,r2(sub-d)), code:codeOk, codeMsg, hasCode:promos.some(x=>x.kind==='code')};
  }
  const badge = () => { const b=document.getElementById('cartN'); if(b){ const n=cart.count(); b.textContent=n; b.hidden=!n; } };

  /* Offres pack : progression et suggestions */
  function packInfo(){
    const packs=PROMOS.filter(p=>live(p)&&p.kind==='auto'&&p.type==='pack'&&p.packQty>1).sort((a,b)=>a.packQty-b.packQty);
    if(!packs.length) return null;
    const ref=packs[0], tiers=packs.filter(p=>p.scope===ref.scope&&p.scopeValue===ref.scopeValue), c=cart.get();
    const n=cart.lines().filter(([p])=>eligible(ref,p)).reduce((a,[,q])=>a+q,0);
    const next=tiers.find(t=>t.packQty>n), cur=[...tiers].reverse().find(t=>t.packQty<=n);
    const save=cart.totals().lines.filter(l=>l.pack).reduce((a,l)=>a+l.amount,0);
    const sugg=list().filter(p=>p.status==='on'&&!p.info.soon&&eligible(ref,p)&&!c[p.slug]);
    return {ref,tiers,n,next,cur,save,sugg};
  }
  const packWidget = (k=4) => { const pi=packInfo(); if(!pi) return '';
    const {tiers,n,next,cur,save}=pi, max=tiers[tiers.length-1].packQty, pct=Math.min(100,n/max*100);
    const e0=v=>Number.isInteger(v)?v+' €':eur(v), offer=t=>`${t.packQty} mix pour ${e0(t.packPrice)}`;
    const msg = !n ? `Profite des packs : ${tiers.map(offer).join(', ')} <small style="opacity:.7">(mix uniquement, hors finaux)</small>.`
      : next ? `${cur?`<span class="ok">✓ ${esc(cur.name)} activé, −${eur(save)}.</span> `:''}Plus que <b>${next.packQty-n} mix</b> pour le ${esc(next.name)} : ${offer(next)}.`
      : `<span class="ok">✓ ${esc(cur.name)} activé :</span> tu économises <b>${eur(save)}</b>.`;
    const sg = next ? pi.sugg.slice(0,k) : [];
    return `<div class="pkw"><p class="pkm">${msg}</p>
      <div class="pkt" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${Math.min(n,max)}" aria-label="Mix éligibles aux packs"><i style="width:${pct.toFixed(1)}%"></i>${tiers.map(t=>`<span class="${n>=t.packQty?'on':''}" style="left:${(t.packQty/max*100).toFixed(1)}%"><b>${t.packQty}</b><small>${e0(t.packPrice)}</small></span>`).join('')}</div>
      ${sg.length?`<p class="pks">Ajoute un mix pour avancer :</p><div class="pkg">${sg.map(p=>`<div class="pkc"><a href="produit.html#${esc(p.slug)}">${cover(p,160)}</a><div><strong>${esc(p.name)}</strong><small>${eur(p.price)}</small></div><button type="button" class="pka" data-padd="${esc(p.slug)}" aria-label="Ajouter ${esc(p.name)}">+</button></div>`).join('')}</div>`:''}</div>`; };
  function atc(p,q){ let m=document.getElementById('atc');
    if(!m){ m=document.createElement('div'); m.id='atc'; m.className='atc'; m.innerHTML='<div class="atcp" role="dialog" aria-modal="true" aria-labelledby="atcT" tabindex="-1"></div>'; document.body.appendChild(m);
      m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('[data-atcx]')) closeAtc(); });
      document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!m.hidden) closeAtc(); }); }
    const box=m.firstChild; m.dataset.slug=p.slug; m.dataset.q=q;
    const draw=()=>{ const t=cart.totals(); box.innerHTML=`<button type="button" class="atx" data-atcx aria-label="Fermer">✕</button>
      <div class="atcv">${cover(p,320)}<span class="atci" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span></div>
      <h3 id="atcT">Ajouté au panier</h3><p class="atcn"><strong>${esc(p.name)}</strong> · ${priceHtml(p,'atpr')}</p>
      ${packWidget(2)}
      <div class="atcs"><span>${cart.count()} article${cart.count()>1?'s':''} · <b>${eur(t.total)}</b></span></div>
      <div class="atcb"><button type="button" class="btn ghost" data-atcx>Continuer</button><button type="button" class="btn fill" data-cdo>Voir mon panier</button></div>`; };
    clearTimeout(m._o); m.classList.remove('out'); m._draw=draw; draw(); m.hidden=false; requestAnimationFrame(()=>m.classList.add('show')); document.documentElement.style.overflow='hidden'; box.focus();
    /* se ferme tout seul après 5 s (en pause tant que la souris est dessus ou qu'un bouton a le focus clavier) */
    clearTimeout(m._t); m._left=5000; const arm=()=>{ clearTimeout(m._t); m._since=Date.now(); box.classList.remove('hold'); m._t=setTimeout(closeAtc,m._left); };
    const hold=()=>{ if(box.classList.contains('hold')) return; clearTimeout(m._t); m._left=Math.max(300,m._left-(Date.now()-m._since)); box.classList.add('hold'); };
    if(!m._hov){ m._hov=1; box.addEventListener('pointermove',e=>{ if(e.pointerType==='mouse'&&Date.now()-m._open>400&&(Math.abs(e.movementX)+Math.abs(e.movementY))>0) m._hold(); }); box.addEventListener('mouseleave',()=>{ if(!m.hidden) m._arm(); }); }
    m._open=Date.now();
    m._hold=hold; m._arm=arm; box.classList.remove('run','hold'); void box.offsetWidth; box.classList.add('run'); arm(); }
  /* Panier latéral : s'ouvre avec l'icône panier du menu */
  function cdr(){ let m=document.getElementById('cdr');
    if(!m){ m=document.createElement('div'); m.id='cdr'; m.className='cdr'; m.hidden=true; m.innerHTML='<aside class="cdp" role="dialog" aria-modal="true" aria-labelledby="cdT" tabindex="-1"></aside>'; document.body.appendChild(m);
      m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('[data-cdx]')) closeCdr(); const rm=e.target.closest('[data-cdrm]'); if(rm){ cart.set(rm.dataset.cdrm,0); } const rc=e.target.closest('[data-cdrc]'); if(rc){ m._msg=''; cSave(cList().filter(x=>x!==rc.dataset.cdrc)); m._draw(); } if(e.target.closest('.cdp a[href]')) closeCdr(); });
      m.addEventListener('submit',e=>{ if(e.target.id!=='cdcf') return; e.preventDefault(); const c=e.target.querySelector('input').value.trim().toUpperCase(); if(!c) return; const L=cList(); m._msg='';
        if(L.includes(c)) m._msg='Ce code est déjà appliqué.'; else if(L.length>=2) m._msg='2 codes maximum par commande.'; else { const t=cart.totals([...L,c]); if(t.codes.includes(c)) cSave([...L,c]); else m._msg=t.msgs[c]||'Ce code ne s\'applique pas.'; }
        m._draw(); const i=m.querySelector('#cdci'); if(i&&m._msg){ i.value=c; i.focus(); } });
      document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!m.hidden) closeCdr(); }); }
    const box=m.firstChild;
    m._draw=()=>{ const L=cart.lines(), C=cList(), t=cart.totals(C), n=L.length, pw=n?packWidget(1):'';
      box.innerHTML=`<div class="cdh"><div><small>VYBZ</small><h3 id="cdT">Ton panier</h3></div>${n?`<span class="cdn">${n} article${n>1?"s":""}</span>`:''}<button type="button" class="atx" data-cdx aria-label="Fermer">✕</button></div>
      ${n?`<div class="cdl">${pw?`<div class="cdpk">${pw}</div>`:''}${L.map(([p])=>`<div class="cdi"><a href="produit.html#${esc(p.slug)}" class="cdc">${cover(p,160)}</a><div class="cdm"><a href="produit.html#${esc(p.slug)}"><strong>${esc(p.name)}</strong></a><small>${esc([p.type,p.col].filter(Boolean).join(' · '))}</small>${t.pk[p.slug]!=null?`<span class="cdpr"><s>${eur(p.price)}</s><b>${eur(t.pk[p.slug])}</b></span>`:priceHtml(p,'cdpr')}</div><button type="button" class="cdrm" data-cdrm="${esc(p.slug)}" aria-label="Retirer ${esc(p.name)}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button></div>`).join('')}</div>
      <div class="cdf"><details class="cdcd"${m._msg||m._cdo?' open':''} ontoggle="this.closest('.cdr')._cdo=this.open"><summary>${C.length?'Code promo':'J\'ai un code promo'}</summary>
        ${C.length?`<div class="cdcc">${C.map(c=>`<span class="${t.codes.includes(c)?'':'bad'}"><b>${esc(c)}</b>${t.codes.includes(c)?'':`<small>${esc(t.msgs[c]||'')}</small>`}<button type="button" data-cdrc="${esc(c)}" aria-label="Retirer le code ${esc(c)}">✕</button></span>`).join('')}</div>`:''}
        ${C.length<2?`<form id="cdcf" class="cdcf"><label for="cdci" style="position:absolute;left:-9999px">Code promo</label><input id="cdci" placeholder="Code promo" autocomplete="off"><button type="submit" class="btn ghost">OK</button></form>`:''}
        ${m._msg?`<p class="cdcm" role="status">${esc(m._msg)}</p>`:''}</details>${t.lines.map(d=>`<p class="cdd"><span>${esc(d.label)}</span><b>−${eur(d.amount)}</b></p>`).join('')}<p class="cdt"><span>Total</span><b>${eur(t.total)}</b></p>
      <a class="btn fill cdgo" href="panier.html">Commander<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a><button type="button" class="cdk" data-cdx>Continuer mes achats</button></div>`
      :`<div class="cde"><div class="cdv" aria-hidden="true"></div><p><strong>Ton panier est vide</strong>Trouve le mix qui va faire bouger ta séance.</p><a class="btn fill" href="boutique.html">Voir la boutique</a></div>`}`; };
    m._draw(); m.hidden=false; requestAnimationFrame(()=>m.classList.add('show')); document.documentElement.style.overflow='hidden'; box.focus(); }
  const cList=()=>{ let v=''; try{ v=sessionStorage.getItem('vybz-code')||''; }catch{} return v.split(',').map(x=>x.trim()).filter(Boolean).slice(0,2); };
  const cSave=L=>{ try{ sessionStorage.setItem('vybz-code',L.slice(0,2).join(',')); }catch{} };
  function closeCdr(){ const m=document.getElementById('cdr'); if(!m||m.hidden) return; m.classList.remove('show'); document.documentElement.style.overflow=''; setTimeout(()=>{ if(!m.classList.contains('show')) m.hidden=true; },280); }
  window.addEventListener('vybz-cart',()=>{ const m=document.getElementById('cdr'); if(m&&!m.hidden&&m._draw) m._draw(); });
  function closeAtc(){ const m=document.getElementById('atc'); if(!m||m.hidden) return; clearTimeout(m._t); document.documentElement.style.overflow='';
    /* sortie : le pop-up rétrécit et file vers l'icône du panier */
    const box=m.firstChild, cb=document.getElementById('cartBtn'), rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(rm||!cb||!cb.offsetParent){ m.classList.remove('show'); m.hidden=true; return; }
    const a=box.getBoundingClientRect(), c=cb.getBoundingClientRect();
    box.style.setProperty('--fx',(c.left+c.width/2-(a.left+a.width/2))+'px'); box.style.setProperty('--fy',(c.top+c.height/2-(a.top+a.height/2))+'px');
    m.classList.add('out'); m.classList.remove('show'); clearTimeout(m._o);
    m._o=setTimeout(()=>{ m.classList.remove('out'); m.hidden=true; box.style.removeProperty('--fx'); box.style.removeProperty('--fy'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); },480); }
  window.addEventListener('vybz-cart',()=>{ const m=document.getElementById('atc'); if(m&&!m.hidden&&m._draw) m._draw(); });
  let tt;
  const toast = html => { let t=document.getElementById('toast'); if(!t){ t=document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML=html; t.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('show'),2800); };

  function confirmBox(title,text,yes,fn){ let m=document.getElementById('cfm');
    if(!m){ m=document.createElement('div'); m.id='cfm'; m.className='atc'; m.innerHTML='<div class="atcp cfp" role="alertdialog" aria-modal="true" aria-labelledby="cfmT" aria-describedby="cfmD" tabindex="-1"></div>'; document.body.appendChild(m);
      m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('[data-cfx]')||e.target.closest('#cfmD a')) close(); });
      m.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); }); }
    function close(){ m.classList.remove('show'); m.hidden=true; document.documentElement.style.overflow=''; }
    const b=m.firstChild; b.innerHTML=`<div class="cfi" aria-hidden="true">!</div><h3 id="cfmT">${title}</h3><p id="cfmD">${text}</p><div class="atcb"><button type="button" class="btn ghost" data-cfx>Annuler</button><button type="button" class="btn fill" id="cfmY">${esc(yes)}</button></div>`;
    b.querySelector('#cfmY').onclick=()=>{ close(); fn(); };
    m.hidden=false; requestAnimationFrame(()=>m.classList.add('show')); document.documentElement.style.overflow='hidden'; b.querySelector('#cfmY').focus(); }

  const NAV = [['index.html','Accueil'],['boutique.html','Boutique','shop'],['custom-mix.html','Custom Mix','cmix'],['evenements.html','Événements','events'],['formations.html','Formations','learn'],['contact.html','Contact']];
  /* Sections activables dans l'admin (onglet « Sections du site ») : settings/modules {shop, cmix, events, learn} */
  const MOD_PAGE = {'boutique.html':'shop','produit.html':'shop','panier.html':'shop','custom-mix.html':'cmix','evenements.html':'events','formations.html':'learn'};
  /* Chaque section : {all, amb, adm} = visible par tout le monde, par les ambassadeurs, par les admins. La boutique est toujours active. */
  const modV = v => v===false?{all:false,amb:false,adm:false}:(v&&typeof v==='object')?{all:v.all!==false,amb:!!v.amb,adm:!!v.adm}:{all:true,amb:true,adm:true};
  let MODS = (()=>{ try{ return {...JSON.parse(localStorage.getItem('vybz-mods')||'{}')}; }catch{ return {}; } })();
  /* Rôle du compte connecté : roles/<uid> {amb, ambKey, partner, admin} écrit par l'admin (onglet Membres) */
  let ROLE={admin:false,amb:null,ambKey:null,partner:null};
  const modOn = k => { if(!k||k==='shop') return true; const v=modV(MODS[k]); return v.all||(v.adm&&ROLE.admin)||(v.amb&&!!ROLE.amb); };
  function applyMods(){
    if(here==='admin.html') return;
    document.querySelectorAll('[data-mod]').forEach(el=>{ el.hidden=!modOn(el.dataset.mod); });
    const pg=MOD_PAGE[here]; const main=document.querySelector('main'); const off=document.getElementById('modOff');
    if(pg&&!modOn(pg)&&main){ main.hidden=true; if(!off){ const d=document.createElement('section'); d.id='modOff'; d.className='modoff'; d.innerHTML=`<div class="wrap"><div class="mo"><span aria-hidden="true">⏸</span><h1>Bientôt de retour</h1><p>Cette partie du site est momentanément indisponible. Reviens un peu plus tard !</p><a class="btn fill" href="index.html">Retour à l'accueil</a></div></div>`; main.after(d); } }
    else if(off){ off.remove(); if(main) main.hidden=false; } }
  const setMods = d => { MODS={...(d||{})}; try{ localStorage.setItem('vybz-mods',JSON.stringify(MODS)); }catch{} applyMods(); };
  const setRole = r => { ROLE={admin:false,amb:null,ambKey:null,partner:null,...r}; setTimeout(()=>{ try{ document.dispatchEvent(new Event('vybz:role')); }catch{} },0); document.documentElement.classList.toggle('is-admin',!!ROLE.admin); document.documentElement.classList.toggle('is-amb',!!ROLE.amb); document.documentElement.classList.toggle('is-partner',!!ROLE.partner); applyMods(); notify(); };
  let here = (location.pathname.split('/').pop() || 'index.html');

  function header(){
    const h=document.createElement('header'); h.className='nav';
    h.innerHTML=`<div class="wrap">
      <a href="index.html" class="logo" id="logo" aria-label="VYBZ, accueil"><img src="${LOGO}" alt="VYBZ" onerror="this.remove();document.getElementById('logo').classList.add('noimg')"><span class="word">VYBZ</span></a>
      <nav class="menu" id="menu" aria-label="Navigation principale">${NAV.map(([u,l,m])=>`<a href="${u}" class="${u===here?'on':''}"${m?` data-mod="${m}"`:''}>${l}</a>`).join('')}</nav>
      <a href="compte.html" class="icon-btn" id="acctBtn" aria-label="Mon compte"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></a>
      <a href="panier.html" class="icon-btn" id="cartBtn" aria-label="Panier"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 3.5h2.2l2.4 11.1a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.5 7.5H5.6"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><b id="cartN" hidden>0</b></a>
      <button class="icon-btn burger" id="burger" aria-label="Menu" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>`;
    document.body.prepend(h);
    h.querySelector('#acctBtn').addEventListener('click',e=>{ if(acct) return; e.preventDefault(); e.stopPropagation(); needAcct('Il te faut un compte pour accéder à ton espace client.',()=>go('compte.html')); });
    const b=h.querySelector('#burger'), m=h.querySelector('#menu');
    b.onclick=()=>{ const o=m.classList.toggle('open'); b.setAttribute('aria-expanded',o); };
  }

  const SOC = {
    instagram:['Instagram',v=>/^https?:/.test(v)?v:'https://instagram.com/'+v.replace(/^@/,''),'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'],
    tiktok:['TikTok',v=>/^https?:/.test(v)?v:'https://www.tiktok.com/@'+v.replace(/^@/,''),'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.3 1.9 3.9 4.4 4.1v3.3c-1.6.1-3-.4-4.3-1.3v6.3c0 3.6-2.6 6.1-6 6.1-3.5 0-5.9-2.6-5.9-5.8 0-3.6 3-6.2 6.9-5.7v3.4c-1.8-.4-3.4.6-3.4 2.3 0 1.4 1 2.4 2.4 2.4 1.5 0 2.5-1 2.5-2.9V3z"/></svg>'],
    soundcloud:['SoundCloud',v=>v,'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11 8v9h8a3 3 0 0 0 .4-6A5 5 0 0 0 11 8Zm-2 1h1v8H9zm-2 2h1v6H7zm-2 1h1v5H5zm-2 1h1v3H3z"/></svg>'],
    youtube:['YouTube',v=>v,'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15V9l5.2 3z"/></svg>']};
  const SOC_DEF = {soundcloud:'https://soundcloud.com/kylian-760833061'};
  /* Instagram et TikTok sont toujours affichés ; les autres seulement s'ils sont renseignés dans l'admin (onglet Réseaux) */
  const socHtml = d => Object.entries(SOC).map(([k,[n,u,ic]])=>{ const v=String(d[k]||'').trim(); const url=v?u(v):'';
    if(url&&/^https:\/\/[^\s"'<>]+$/.test(url)) return `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="VYBZ sur ${n}">${ic}</a>`;
    return (k==='instagram'||k==='tiktok')?`<span class="soff" role="img" aria-label="${n} : bientôt" title="${n} : bientôt">${ic}</span>`:''; }).join('');
  function footer(){
    const f=document.createElement('footer');
    f.innerHTML=`<div class="fword" aria-hidden="true">VYBZ</div><div class="wrap">
      <div class="ftop">
        <div class="fbrand"><a href="index.html" class="word" aria-label="VYBZ, accueil">VYBZ</a>
          <p>Des mix fitness et freestyle pensés par et pour les coachs.</p>
          <div class="soc" id="fsoc">${socHtml(SOC_DEF)}</div>
        </div>
        <nav class="fcols" aria-label="Pied de page">
          <div><h4>Les mix</h4><ul><li data-mod="shop"><a href="boutique.html">Boutique</a></li><li data-mod="cmix"><a href="custom-mix.html">Custom Mix</a></li><li data-mod="events"><a href="evenements.html">Événements</a></li><li data-mod="learn"><a href="formations.html">Ebooks &amp; formations</a></li><li data-mod="shop"><a href="panier.html">Panier</a></li><li><a href="compte.html">Mon compte</a></li></ul></div>
          <div><h4>VYBZ</h4><ul><li><a href="a-propos.html">À propos</a></li><li><a href="ambassadeurs.html">Ambassadeurs &amp; partenaires</a></li><li class="fr-amb"><a href="ambassadeur.html">Espace ambassadeur</a></li><li class="fr-par"><a href="partenaire.html">Espace partenaire</a></li><li class="fr-adm"><a href="admin.html">Espace admin</a></li></ul></div>
          <div><h4>Aide</h4><ul><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
        </nav>
      </div>
      <div class="legal"><span>© ${new Date().getFullYear()} VYBZ. Tous droits réservés.</span><div>
        <a href="cgv.html">CGV</a><i aria-hidden="true">·</i><a href="mentions-legales.html">Mentions légales</a><i aria-hidden="true">·</i><a href="confidentialite.html">Confidentialité</a><i aria-hidden="true">·</i><a href="cookies.html">Cookies</a></div></div>
      </div>`;
    document.body.appendChild(f);
    rawDbP.then(db=>{ if(!db) return; db.doc('settings/social').get().then(s=>{ if(!s.exists) return; const d=s.data()||{}; const h=socHtml({...SOC_DEF,...d}); const el=document.getElementById('fsoc'); if(el) el.innerHTML=h; }).catch(()=>{}); });
  }

  /* LECTEUR : un seul son pour tout le site, qui continue quand on change de page */
  const fmtT = t => isFinite(t)&&t>=0 ? Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0') : '';
  const okPk = pk => Array.isArray(pk)&&pk.length>=20&&pk.length<=400;
  const RM = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const trackOf = p => p&&p.ext ? {id:'p:'+p.slug+':'+p.ext.chunks[0], slug:p.slug, name:p.name, chunks:p.ext.chunks, mime:p.ext.mime, peaks:p.ext.peaks, dur:p.ext.dur||0, keep:'prod'} : null;
  const player = (() => {
    const a = document.createElement('audio'); a.preload='none';
    let fade=0, T=null, url='', loading=false, failed=false, viz=null, peaks=null, pendSec=0, pendFrac=null, gen=0, lastSave=0;
    const L=new Set(), emit=()=>L.forEach(f=>{ try{ f(); }catch(e){ console.error(e); } });
    const SK='vybz-play';
    const save=()=>{ try{ if(!T){ sessionStorage.removeItem(SK); return; } const d=isFinite(a.duration)?a.duration:T.dur; sessionStorage.setItem(SK,JSON.stringify({t:{...T,dur:d||0},at:url?a.currentTime:pendSec})); }catch{} };
    const valid=t=>t&&typeof t==='object'&&typeof t.id==='string'&&Array.isArray(t.chunks)&&t.chunks.length&&t.chunks.every(x=>/^[\w.-]+$/.test(String(x)));
    const meta=()=>{ if(!('mediaSession' in navigator)) return; try{ const p=T&&bySlug(T.slug), u=p&&imgUrl(p,300);
      navigator.mediaSession.metadata = T ? new MediaMetadata({title:T.name||'Extrait', artist:'VYBZ', album:'Extrait', artwork:u&&/^\/_blob\//.test(u)?[{src:new URL(u,location.href).href}]:[]}) : null; }catch{} };
    const loadViz=()=>new Promise((res,rej)=>{ if(window.VYBZ&&VYBZ.audio) return res(); let s=document.querySelector('script[src="assets/viz.js"]');
      if(!s){ s=document.createElement('script'); s.src='assets/viz.js'; document.head.appendChild(s); } s.addEventListener('load',()=>res()); s.addEventListener('error',rej); setTimeout(()=>window.VYBZ&&VYBZ.audio?res():rej(new Error('viz')),8000); });
    async function fetchBlob(t){ const parts=[]; for(const id of t.chunks){ const r=await fetch('/_blob/'+id); if(!r.ok) throw new Error('http '+r.status); const bin=atob((await r.text()).trim()); const u=new Uint8Array(bin.length); for(let j=0;j<bin.length;j++) u[j]=bin.charCodeAt(j); parts.push(u); }
      return new Blob(parts,{type:t.mime||'audio/mpeg'}); }
    /* Forme d'onde calculée chez un visiteur admin : enregistrée pour que tout le monde la voie avant de lancer le son */
    async function keep(t,pk){ try{ const [db,u]=await Promise.all([rawDbP,userP]); if(!db||!u||!(await u.canEdit())) return;
      if(t.keep==='home'){ const s=await db.doc('settings/home').get(); const d=s.exists?s.data():null; if(d&&Array.isArray(d.chunks)&&d.chunks.join()===t.chunks.join()&&!okPk(d.peaks)) await db.doc('settings/home').set({...d,peaks:pk}); }
      else if(t.keep==='prod'){ const s=await db.doc('products/'+t.slug).get(); const d=s.exists?s.data():null; if(d&&d.ext&&Array.isArray(d.ext.chunks)&&d.ext.chunks.join()===t.chunks.join()&&!okPk(d.ext.peaks)) await db.doc('products/'+t.slug).set({...d,ext:{...d.ext,peaks:pk}}); } }catch{} }
    function analyse(b,g){ const spec=!RM()&&b.size<=5*1048576, need=!okPk(T.peaks)&&b.size<=8*1048576; if(!spec&&!need) return;
      loadViz().then(()=>VYBZ.audio.analyse(b,{bands:spec?16:0,fps:30,peaks:60})).then(r=>{ if(g!==gen) return; if(r.n) viz=r; if(!okPk(T.peaks)){ peaks=r.peaks; emit(); keep(T,r.peaks); } }).catch(()=>{}); }
    function set(t){ if(T&&t&&T.id===t.id) return; if(fade){ clearInterval(fade); fade=0; a.volume=1; } a.pause(); if(url){ a.removeAttribute('src'); a.load(); URL.revokeObjectURL(url); }
      url=''; full=null; evicted=false; viz=null; peaks=null; failed=false; loading=false; pendSec=0; pendFrac=null; T=t?{...t}:null; gen++; save(); meta(); emit(); }
    async function ensure(){ if(url||!T) return !!url; if(loading) return false; const g=gen; loading=true; failed=false; emit();
      const whole=async()=>{ const b=await fetchBlob(T); if(g!==gen) return; url=URL.createObjectURL(b); a.src=url; analyse(b,g); };
      try{ if(canStream(T)){ try{ await stream(T,g); }catch(e){ if(g!==gen) return false; if(url){ a.removeAttribute('src'); a.load(); URL.revokeObjectURL(url); url=''; } await whole(); } } else await whole(); }
      catch{ if(g===gen){ failed=true; if(url){ a.removeAttribute('src'); a.load(); URL.revokeObjectURL(url); url=''; } } }
      if(g!==gen) return false; loading=false; emit(); return !!url&&!failed; }
    /* MP3 : lecture pendant le téléchargement (MediaSource). Le son démarre dès les premiers ~200 Ko. Sinon, fichier entier. */
    let full=null, evicted=false;
    const MS=window.MediaSource||window.ManagedMediaSource;
    const canStream=t=>{ try{ return !!(MS&&MS.isTypeSupported('audio/mpeg')&&/^audio\/(mpeg|mp3)$/.test(t.mime||'audio/mpeg')&&window.ReadableStream); }catch{ return false; } };
    const b64u8=s=>{ const bin=atob(s); const u=new Uint8Array(bin.length); for(let j=0;j<bin.length;j++) u[j]=bin.charCodeAt(j); return u; };
    function stream(t,g){ return new Promise((resolve,reject)=>{
      const ms=new MS(); if(!window.MediaSource) a.disableRemotePlayback=true; url=URL.createObjectURL(ms); a.src=url; full=null; evicted=false; let started=false;
      const go=()=>{ if(!started){ started=true; resolve(); } };
      ms.addEventListener('sourceopen',async()=>{ try{
        const sb=ms.addSourceBuffer('audio/mpeg'); try{ sb.mode='sequence'; }catch{}
        if(t.dur>0) try{ ms.duration=t.dur; }catch{}
        const wait=()=>new Promise((res,rej)=>{ const ok=()=>{ off(); res(); }, ko=()=>{ off(); rej(new Error('append')); }, off=()=>{ sb.removeEventListener('updateend',ok); sb.removeEventListener('error',ko); }; sb.addEventListener('updateend',ok); sb.addEventListener('error',ko); });
        const app=async u=>{ for(;;){ if(g!==gen) return; try{ const w=wait(); sb.appendBuffer(u); await w; return; }
          catch(e){ if(!e||e.name!=='QuotaExceededError') throw e; const cut=a.currentTime-10; if(cut>1){ evicted=true; const w=wait(); sb.remove(0,cut); await w; } else await new Promise(r=>setTimeout(r,1000)); } } };
        const parts=[]; let pend=[], len=0;
        const flush=async force=>{ if(!len||(!force&&len<196608)) return; const u=new Uint8Array(len); let o=0; for(const x of pend){ u.set(x,o); o+=x.length; } pend=[]; len=0; parts.push(u); await app(u); go(); };
        for(const id of t.chunks){ const r=await fetch('/_blob/'+id); if(!r.ok) throw new Error('http '+r.status); if(g!==gen) return;
          const rd=r.body.getReader(), dec=new TextDecoder(); let carry='';
          for(;;){ const {done,value}=await rd.read(); if(g!==gen){ try{ rd.cancel(); }catch{} return; }
            const s2=(carry+(done?dec.decode():dec.decode(value,{stream:true}))).replace(/\s+/g,''); const n=done?s2.length:s2.length-s2.length%4;
            if(n){ const u=b64u8(s2.slice(0,n)); pend.push(u); len+=u.length; } carry=s2.slice(n); await flush(false); if(done) break; } }
        await flush(true); if(g!==gen) return;
        try{ ms.endOfStream(); }catch{}
        go(); full=new Blob(parts,{type:t.mime||'audio/mpeg'}); analyse(full,g);
      }catch(e){ if(!started) reject(e); else if(g===gen){ failed=true; emit(); } } },{once:true});
      setTimeout(()=>{ if(!started&&g===gen) reject(new Error('timeout')); },60000);
    }); }
    async function play(t,frac){ if(t) set(t); if(!T) return; if(frac!=null){ pendFrac=Math.min(1,Math.max(0,frac)); if(url&&isFinite(a.duration)){ a.currentTime=pendFrac*a.duration; pendFrac=null; } }
      if(!(await ensure())) return; a.play().catch(()=>emit()); }
    const playing=()=>!!url&&!a.paused&&!a.ended;
    function toggle(t){ if(t&&(!T||T.id!==t.id)) return play(t); if(playing()) a.pause(); else play(); }
    function seek(f){ if(!T) return; if(url&&isFinite(a.duration)){ a.currentTime=Math.min(1,Math.max(0,f))*a.duration; emit(); save(); } else play(null,f); }
    function skip(sec){ if(url&&isFinite(a.duration)){ a.currentTime=Math.min(a.duration,Math.max(0,a.currentTime+sec)); emit(); } }
    function state(){ const d=isFinite(a.duration)&&a.duration>0?a.duration:(T&&T.dur)||NaN; const t=url?a.currentTime:(pendFrac!=null&&isFinite(d)?pendFrac*d:pendSec);
      return {track:T, playing:playing(), loading, failed, t, d, peaks:T&&okPk(T.peaks)?T.peaks:peaks}; }
    function levels(){ if(!viz||!T||!url) return null; const f=Math.min(viz.n-1,Math.max(0,Math.round(a.currentTime*viz.fps))); return {data:viz.data.subarray(f*viz.nb,f*viz.nb+viz.nb), bass:viz.bass[f]}; }
    a.addEventListener('play',()=>{ emit(); save(); });
    a.addEventListener('pause',()=>{ emit(); save(); });
    a.addEventListener('ended',()=>{ if(evicted&&full){ const u=URL.createObjectURL(full); URL.revokeObjectURL(url); url=u; a.src=u; evicted=false; } else try{ a.currentTime=0; }catch{} emit(); save(); });
    a.addEventListener('loadedmetadata',()=>{ if(pendFrac!=null){ a.currentTime=pendFrac*a.duration; pendFrac=null; } else if(pendSec){ a.currentTime=Math.min(pendSec,a.duration); pendSec=0; } if(T) T.dur=a.duration; emit(); save(); });
    a.addEventListener('timeupdate',()=>{ emit(); const n=Date.now(); if(n-lastSave>2000){ lastSave=n; save(); } });
    a.addEventListener('error',()=>{ if(url){ failed=true; emit(); } });
    addEventListener('pagehide',save);
    try{ const ms=navigator.mediaSession; ms.setActionHandler('play',()=>play()); ms.setActionHandler('pause',()=>a.pause()); ms.setActionHandler('seekto',d=>{ if(url&&d.seekTime!=null) a.currentTime=d.seekTime; }); }catch{}
    try{ const r=JSON.parse(sessionStorage.getItem(SK)||'null'); if(r&&valid(r.t)){ T={...r.t, chunks:r.t.chunks.map(String), name:String(r.t.name||''), slug:String(r.t.slug||'')}; pendSec=Math.max(0,+r.at||0); meta(); } }catch{}
    /* Fermer : le son baisse progressivement (environ 1 s) avant de s'arrêter */
    function close(){ if(fade) return; if(!playing()){ set(null); return; } const v0=a.volume||1, t0=Date.now(); emit();
      fade=setInterval(()=>{ const k=Math.min(1,(Date.now()-t0)/1000); try{ a.volume=v0*Math.pow(1-k,2); }catch{} if(k>=1){ clearInterval(fade); fade=0; set(null); try{ a.volume=v0; }catch{} } },30); emit(); }
    return { play, toggle, seek, skip, close, get closing(){ return !!fade; }, state, levels, pause:()=>a.pause(),
      on(fn,persist){ L.add(fn); if(!persist) leave(()=>L.delete(fn)); return ()=>L.delete(fn); } };
  })();

  /* Bloc de lecture (bouton, forme d'onde, minuteur) relié au lecteur unique. Utilisé sur l'accueil et les fiches produit. */
  const IC = `<svg class="i-play" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg><svg class="i-pause" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>`;
  const LIVE = '<span class="live" aria-hidden="true"><i></i><i></i><i></i></span>';
  function pui(host,track,o={}){
    const NW=60, NB=16, st=[host,o.stage].filter(Boolean), tint=t=>'rgb('+[[133,98,230],[223,211,251]].reduce((x,y)=>x.map((v,k)=>Math.round(v+(y[k]-v)*t))).join(',')+')';
    const bars=Array.from({length:NW},(_,i)=>`<span style="--i:${i};--c:${tint(i/(NW-1))}"></span>`).join('');
    host.classList.add('pui');
    host.innerHTML=`<button class="play" type="button" aria-label="Écouter l'extrait">${IC}</button>
      <div class="pmeta"><small>${LIVE}<span class="plbl" aria-live="polite"></span></small><strong>${o.title||''}</strong></div>
      <span class="tm"></span>
      <div class="wave" role="slider" tabindex="-1" aria-label="Position dans l'extrait" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="l" aria-hidden="true">${bars}</div><div class="l on" aria-hidden="true">${bars}</div></div>`;
    const btn=host.querySelector('.play'), lbl=host.querySelector('.plbl'), tm=host.querySelector('.tm'), wave=host.querySelector('.wave');
    const eq=o.eq, lev=new Float32Array(NB); let dead=false, raf=0, beat=0, lastPk;
    let spans=[]; if(eq){ eq.innerHTML='<span></span>'.repeat(NB*2); spans=[...eq.children]; }
    const band=j=>j<NB?NB-1-j:j-NB;
    const mine=s=>!!(track&&s.track&&s.track.id===track.id);
    const setPeaks=pk=>{ for(const l of wave.children) [...l.children].forEach((s,i)=>s.style.setProperty('--h',pk?Math.max(8,Math.min(100,Math.round(+pk[Math.floor(i*pk.length/NW)])||8)):14)); };
    const paint=()=>{ spans.forEach((s,j)=>{ s.style.height=(8+lev[band(j)]*92).toFixed(1)+'%'; }); if(o.halo) o.halo.style.setProperty('--beat',beat.toFixed(3)); };
    const pseudo=(b,ms)=>{ const x=ms/1000; return (.12+.8*Math.pow(.5+.5*Math.sin(x*(3.1+b*.37)+b*1.7)*Math.sin(x*(1.3+b*.11)+b),2))*(1-b/(NB*1.5)); };
    function tick(now){ raf=0; if(dead||!host.isConnected) return; const s=player.state(); if(!(mine(s)&&s.playing)) return;
      const lv=player.levels(); for(let b=0;b<NB;b++){ const t=lv?lv.data[b]/255:pseudo(b,now); lev[b]+=(t>lev[b]?.6:.16)*(t-lev[b]); }
      const tb=lv?lv.bass/255:(lev[0]+lev[1])/2; beat+=(tb>beat?.55:.09)*(tb-beat); paint(); raf=requestAnimationFrame(tick); }
    function up(){ if(dead) return; if(!host.isConnected){ destroy(); return; }
      const s=player.state(), m=mine(s), on=m&&s.playing;
      for(const e of st){ e.classList.toggle('playing',on); e.classList.toggle('loading',m&&s.loading); e.classList.toggle('noext',!track); }
      btn.disabled=!track; btn.setAttribute('aria-label',on?"Mettre l'extrait en pause":"Écouter l'extrait");
      const pk=m&&okPk(s.peaks)?s.peaks:track&&okPk(track.peaks)?track.peaks:null; if(pk!==lastPk){ lastPk=pk; setPeaks(pk); }
      const d=m?s.d:NaN, t=m?s.t:0, ok=isFinite(d)&&d>0;
      wave.style.setProperty('--p',(ok?Math.min(100,t/d*100):0).toFixed(2)+'%'); wave.classList.toggle('seen',ok);
      wave.tabIndex=track?0:-1; wave.setAttribute('aria-disabled',String(!track)); wave.setAttribute('aria-valuenow',ok?Math.round(t/d*100):0);
      if(ok) wave.setAttribute('aria-valuetext',fmtT(t)+' sur '+fmtT(d)); else wave.removeAttribute('aria-valuetext');
      const tx=ok?`<b>${fmtT(t)}</b> / ${fmtT(d)}`:''; if(tm.innerHTML!==tx) tm.innerHTML=tx;
      const lt=!track?(o.none||'Bientôt en écoute'):m&&s.loading?'Chargement':m&&s.failed?'Lecture impossible':on?'En écoute':m&&s.t>0?'En pause':(o.idle||'Extrait à écouter');
      if(lbl.textContent!==lt) lbl.textContent=lt;
      if(eq){ if(on&&RM()){ for(let b=0;b<NB;b++) lev[b]=.12+.6*Math.exp(-b*b/50); beat=0; paint(); } else if(on&&!raf) raf=requestAnimationFrame(tick); else if(!on){ beat=0; if(o.halo) o.halo.style.setProperty('--beat','0'); } } }
    btn.onclick=()=>{ if(track) player.toggle(track); };
    const fracOf=e=>{ const r=wave.getBoundingClientRect(); return Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)); };
    const seek=f=>{ if(!track) return; if(mine(player.state())) player.seek(f); else player.play(track,f); };
    wave.onpointerdown=e=>{ if(!track||e.button) return; try{ wave.setPointerCapture(e.pointerId); }catch{} wave.classList.add('drag'); seek(fracOf(e)); };
    wave.onpointermove=e=>{ if(wave.classList.contains('drag')&&mine(player.state())) player.seek(fracOf(e)); };
    wave.onpointerup=wave.onpointercancel=()=>wave.classList.remove('drag');
    wave.onkeydown=e=>{ if(!mine(player.state())) return; const k={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,Home:-1e6,End:1e6}[e.key]; if(!k) return; e.preventDefault(); player.skip(k); };
    const off=player.on(up);
    function destroy(){ dead=true; off(); if(raf) cancelAnimationFrame(raf); raf=0; }
    up(); return {destroy, update:up};
  }

  /* Barre de lecture fixe (en bas à gauche), visible dès qu'un extrait a été lancé, sur toutes les pages */
  function dock(){
    const d=document.createElement('div'); d.className='dock'; d.id='dock'; d.hidden=true; d.setAttribute('role','region'); d.setAttribute('aria-label','Lecteur audio');
    d.innerHTML=`<a class="dkc" tabindex="-1" aria-hidden="true"></a><div class="dkm"><strong><a class="dkn"></a></strong><small>${LIVE}<span class="dkt"></span></small></div>
      <button type="button" class="dkp" aria-label="Lecture">${IC}</button><button type="button" class="dkx" aria-label="Fermer le lecteur"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="dkb" aria-hidden="true"><i></i></div>`;
    document.body.appendChild(d);
    const cov=d.querySelector('.dkc'), nm=d.querySelector('.dkn'), tx=d.querySelector('.dkt'), pb=d.querySelector('.dkp'), bar=d.querySelector('.dkb'); let cur='';
    pb.onclick=()=>player.toggle(); d.querySelector('.dkx').onclick=()=>player.close();
    bar.onclick=e=>{ const r=bar.getBoundingClientRect(); player.seek((e.clientX-r.left)/r.width); };
    const up=()=>{ const s=player.state(), T=s.track; d.hidden=!T; d.classList.toggle('closing',player.closing); document.documentElement.classList.toggle('has-dock',!!T); if(!T){ cur=''; return; }
      if(cur!==T.id+'|'+fromDb){ cur=T.id+'|'+fromDb; const p=bySlug(T.slug), href=p?`produit.html#${encodeURIComponent(p.slug)}`:'boutique.html';
        cov.innerHTML=p?cover(p,120):''; cov.href=href; nm.href=href; nm.textContent=T.name||(p&&p.name)||'Extrait'; }
      d.classList.toggle('playing',s.playing); pb.setAttribute('aria-label',s.playing?'Pause':'Lecture');
      const ok=isFinite(s.d)&&s.d>0, t=(s.loading?'Chargement':s.failed?'Lecture impossible':s.playing?'En écoute':'En pause')+(ok?` · ${fmtT(s.t)} / ${fmtT(s.d)}`:'');
      if(tx.textContent!==t) tx.textContent=t; bar.firstChild.style.width=(ok?Math.min(100,s.t/s.d*100):0).toFixed(2)+'%'; };
    player.on(up,true); up();
    /* les boutons play des cartes suivent l'état du lecteur */
    player.on(()=>{ const s=player.state(); document.querySelectorAll('[data-play]').forEach(b=>{ const on=!!(s.playing&&s.track&&s.track.slug===b.dataset.play&&s.track.keep==='prod'); if(b.classList.contains('on')!==on){ b.classList.toggle('on',on); b.setAttribute('aria-label',(on?'Mettre en pause':'Écouter')+' l\'extrait'+(b.dataset.n?' de '+b.dataset.n:'')); } }); },true);
    return up;
  }

  /* NAVIGATION SANS RECHARGEMENT : seulement quand un extrait est lancé, pour que le son ne s'arrête pas */
  let curPath=location.pathname, navSeq=0, dockUp=null;
  const swipes=()=>{ document.querySelectorAll('.swipe-m').forEach(el=>{ if(el._sd) return; el._sd=1; const d=document.createElement('div'); d.className='sdots'; d.setAttribute('aria-hidden','true'); const kids=[...el.children]; d.innerHTML=kids.map(()=>'<i></i>').join(''); el.after(d);
    const upd=()=>{ const r=el.getBoundingClientRect(), c=r.left+r.width/2; let k=0,b=1e9; kids.forEach((x,i)=>{ const q=x.getBoundingClientRect(), m=Math.abs(q.left+q.width/2-c); if(m<b){b=m;k=i;} }); d.querySelectorAll('i').forEach((x,i)=>x.classList.toggle('on',i===k)); };
    el.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true}); upd();
    const hot=el.querySelector('.hot,.plan.top'); if(hot&&matchMedia('(max-width:640px)').matches) requestAnimationFrame(()=>{ const a=el.getBoundingClientRect(),b=hot.getBoundingClientRect(); el.scrollLeft+=b.left-a.left-(a.width-b.width)/2; upd(); }); }); };
  const reveal=()=>{ const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }),{threshold:.1}); document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el)); };
  const loadScript=src=>new Promise(res=>{ const s=document.createElement('script'); s.src=src; s.onload=s.onerror=()=>res(); document.body.appendChild(s); });
  function runInline(code,seq){ const W=window.addEventListener, D=document.addEventListener, mk=(t,orig)=>function(type,fn,opt){ leave(()=>t.removeEventListener(type,fn,opt)); return orig.call(this,type,fn,opt); };
    window.addEventListener=mk(window,W); document.addEventListener=mk(document,D);
    try{ const s=document.createElement('script'); s.textContent=code+'\n;window.__vybzRan='+seq+';'; document.body.appendChild(s); s.remove(); }
    finally{ window.addEventListener=W; document.addEventListener=D; }
    return window.__vybzRan===seq; }
  const spaOn=u=>{ const f=u.pathname.split('/').pop()||'index.html'; return !!player.state().track && u.origin===location.origin && /\.html$|\/$/.test(u.pathname) && f!=='admin.html'; };
  async function go(href,push=true){
    const u=new URL(href,location.href);
    if(!spaOn(u)){ if(push) location.href=u.href; else location.reload(); return; }
    if(u.pathname===curPath&&u.search===location.search){ if(push){ if(u.hash!==location.hash) location.hash=u.hash; else scrollTo({top:0}); } return; }
    const my=++navSeq; document.documentElement.classList.add('navving'); let html;
    try{ const r=await fetch(u.pathname+u.search,{credentials:'same-origin'}); if(!r.ok) throw new Error('http'); html=await r.text(); }catch{ location.href=u.href; return; }
    if(my!==navSeq) return;
    const doc=new DOMParser().parseFromString(html,'text/html'), nm=doc.querySelector('main'); if(!nm){ location.href=u.href; return; }
    { const nv=((html.match(/assets\/app\.js\?v=([0-9a-z]+)/)||[])[1])||''; if(nv!==APPV){ location.href=u.href; return; } }
    leaves.splice(0).forEach(f=>{ try{ f(); }catch{} }); subs.length=0; pageGen++; closeAtc();
    const menu=document.getElementById('menu'); if(menu) menu.classList.remove('open');
    if(push) history.pushState({vybz:1},'',u.href);
    curPath=u.pathname; here=u.pathname.split('/').pop()||'index.html';
    document.title=window.VYBZ_T?window.VYBZ_T(doc.title):doc.title;
    document.querySelectorAll('head style[data-pg]').forEach(x=>x.remove()); doc.querySelectorAll('head style[data-pg]').forEach(x=>document.head.appendChild(document.importNode(x,true)));
    const om=document.querySelector('main'), im=document.importNode(nm,true); om.replaceWith(im); applyMods();
    document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===here));
    scrollTo({top:0,behavior:'instant'});
    for(const s of doc.querySelectorAll('body script')){ const src=s.getAttribute('src');
      if(src){ if(/app\.js$/.test(src)||document.querySelector(`script[src="${src}"]`)) continue; await loadScript(src); continue; }
      if(!runInline(s.textContent,my)){ location.reload(); return; } }
    reveal(); swipes(); badge();
    if(u.hash){ const el=document.getElementById(decodeURIComponent(u.hash.slice(1))); if(el) el.scrollIntoView(); }
    im.setAttribute('tabindex','-1'); im.focus({preventScroll:true});
    document.documentElement.classList.remove('navving');
  }
  addEventListener('popstate',()=>{ if(location.pathname===curPath) return; go(location.href,false); });

  /* Pochette en image (JPEG) : image du produit si lisible, sinon pochette générée aux couleurs du mix */
  async function coverBlob(p,size=800){
    const cv=document.createElement('canvas'); cv.width=cv.height=size; const x=cv.getContext('2d'); const [k1,k2,k3]=ccol(p);
    const g=x.createLinearGradient(0,0,size,size); g.addColorStop(0,k1); g.addColorStop(1,k2); x.fillStyle=g; x.fillRect(0,0,size,size);
    let drawn=false; const u=imgUrl(p,size);
    if(u){ try{ const r=await fetch(u); if(r.ok){ const bm=await createImageBitmap(await r.blob()); const k=Math.max(size/bm.width,size/bm.height); x.drawImage(bm,(size-bm.width*k)/2,(size-bm.height*k)/2,bm.width*k,bm.height*k); drawn=true; } }catch{} }
    const ink=lum(k1)>.45?'#17213C':'#fff';
    if(!drawn){ x.fillStyle=k1; x.fillRect(0,0,size,size); const cx=size*.7,cy=size*.25,R=size*.32, arc=(r,f)=>{ x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); if(f){ x.fillStyle=f; x.fill(); } };
      x.strokeStyle=lum(k1)>.45?'rgba(23,33,60,.13)':'rgba(255,255,255,.07)'; x.lineWidth=size/400; for(let r=size*.05;r<size*1.2;r+=size*.05){ x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.stroke(); }
      x.save(); x.shadowColor='rgba(0,0,0,.4)'; x.shadowBlur=size*.04; x.shadowOffsetY=size*.015; arc(R,k2); x.restore();
      x.strokeStyle=lum(k2)<.05?'rgba(255,255,255,.06)':'rgba(0,0,0,.09)'; x.lineWidth=size/330; for(let r=R*.36;r<R*.95;r+=R*.065){ x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.stroke(); }
      x.save(); x.beginPath(); x.arc(cx,cy,R,0,Math.PI*2); x.clip(); x.fillStyle='rgba(255,255,255,.06)'; x.beginPath(); x.moveTo(cx,cy); x.arc(cx,cy,R,-1.3,-.8); x.fill(); x.beginPath(); x.moveTo(cx,cy); x.arc(cx,cy,R,1.85,2.3); x.fill(); x.restore();
      arc(R*.3,k3); x.strokeStyle='rgba(255,255,255,.35)'; x.lineWidth=size/300; x.beginPath(); x.arc(cx,cy,R*.3,0,Math.PI*2); x.stroke(); arc(R*.045,k1);
      x.fillStyle=ink; x.font=`700 ${size*.035}px Montserrat, sans-serif`; x.fillText('VYBZ'+(p.col?' · '+p.col:''),size*.06,size*.08);
      const t=short(p).toUpperCase(); let fs=size*.16; x.font=`italic 900 ${fs}px Poppins, sans-serif`; while(x.measureText(t).width>size*.88&&fs>20){ fs-=4; x.font=`italic 900 ${fs}px Poppins, sans-serif`; } x.fillText(t,size*.06,size*.92); }
    if(p.type==='Final'&&!drawn){ x.fillStyle=k1; x.fillRect(0,0,size*.6,size*.12); x.fillStyle=ink; x.font=`800 ${size*.045}px Montserrat, sans-serif`; x.fillText('F I N A L',size*.06,size*.74);
      x.font=`800 ${size*.04}px Montserrat, sans-serif`; x.textAlign='left'; x.fillText('VYBZ',size*.06,size*.08); if(p.info&&p.info.bpm){ x.fillText('· '+p.info.bpm+' BPM',size*.06+x.measureText('VYBZ ').width,size*.08); } x.textAlign='left'; }
    return await new Promise(r=>cv.toBlob(r,'image/jpeg',.9)); }
  /* Ajoute la pochette (et le titre) dans un MP3 : balise ID3v2.3 placée au début du fichier */
  async function tagMp3(parts,p){
    const first=parts[0]; let skip=0;
    if(first&&first.length>10&&first[0]===73&&first[1]===68&&first[2]===51){ skip=10+((first[6]&127)<<21|(first[7]&127)<<14|(first[8]&127)<<7|(first[9]&127))+((first[5]&16)?10:0); }
    let img=null; try{ img=new Uint8Array(await (await coverBlob(p,800)).arrayBuffer()); }catch{}
    const enc=new TextEncoder(), u16=t=>{ const a=new Uint8Array(3+t.length*2); a[0]=1; a[1]=0xFF; a[2]=0xFE; for(let i=0;i<t.length;i++){ const c=t.charCodeAt(i); a[3+i*2]=c&255; a[4+i*2]=c>>8; } return a; };
    const frame=(id,body)=>{ const h=new Uint8Array(10); h.set(enc.encode(id),0); const n=body.length; h[4]=n>>>24&255; h[5]=n>>>16&255; h[6]=n>>>8&255; h[7]=n&255; const f=new Uint8Array(10+n); f.set(h); f.set(body,10); return f; };
    const fr=[frame('TIT2',u16(p.name)),frame('TPE1',u16('VYBZ')),frame('TALB',u16(p.col?p.col+' · VYBZ':'VYBZ'))];
    if(img){ const m=enc.encode('image/jpeg'); const b=new Uint8Array(1+m.length+1+1+1+img.length); let o=0; b[o++]=0; b.set(m,o); o+=m.length; b[o++]=0; b[o++]=3; b[o++]=0; b.set(img,o); fr.push(frame('APIC',b)); }
    const size=fr.reduce((a,f)=>a+f.length,0)+1024, hd=new Uint8Array(10); hd.set(enc.encode('ID3'),0); hd[3]=3; hd[4]=0; hd[5]=0; hd[6]=size>>>21&127; hd[7]=size>>>14&127; hd[8]=size>>>7&127; hd[9]=size&127;
    const out=[hd,...fr,new Uint8Array(1024)]; let rest=skip;
    for(const part of parts){ if(rest>=part.length){ rest-=part.length; continue; } out.push(rest?part.subarray(rest):part); rest=0; }
    return out; }

  /* Bandeau promo : réglé dans l'admin › Promotions, affiché sous le menu sur toutes les pages */
  function promoBar(){ if(here==='admin.html') return; const bar=document.createElement('div'); bar.className='pbar'; bar.id='pbar'; bar.hidden=true; const hd=document.querySelector('header.nav'); hd?hd.after(bar):document.body.prepend(bar); let tm=null,bd=null;
  const pad=n=>String(n).padStart(2,'0');
  function tick(){if(!bd)return;const ms=new Date(bd.end).getTime()-Date.now();if(!(ms>0)){bar.hidden=true;clearInterval(tm);tm=null;return}
    const s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),x=s%60;
    const c=bar.querySelector('.pcd');if(c){const U=(v,l)=>`<span class="u"><b>${v}</b><small>${l}</small></span>`,S='<span class="sep" aria-hidden="true">:</span>';c.innerHTML=(d?U(d,d>1?'jours':'jour')+S:'')+U(pad(h),'heures')+S+U(pad(m),'min')+S+U(pad(x),'sec')}}
  function show(d){clearInterval(tm);tm=null;bd=d;if(!d||!d.on||!d.text||!d.end||!(new Date(d.end).getTime()>Date.now())){bar.hidden=true;return}
    const V='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="currentColor" opacity=".25"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>';
    const t=`<span>${esc(d.text)}${V}</span>`,rep=Math.max(4,Math.ceil(2400/(d.text.length*14+60)))*2;
    const link=d.link&&/^([a-z0-9-]+\.html(#[\w%.-]*)?|https:\/\/\S+)$/i.test(d.link)?d.link:'boutique.html';
    bar.innerHTML=`<div class="pbm" aria-hidden="true"><div class="pbt" style="--d:${Math.max(18,rep*d.text.length*.18)}s">${t.repeat(rep)}${t.repeat(rep)}</div></div>
      <div class="pbr"><div class="pcd" role="timer" aria-label="Temps restant"></div><a class="btn" href="${esc(link)}">${esc(d.cta||"J'en profite")}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div><span class="sr-only" style="position:absolute;left:-9999px">${esc(d.text)}</span>`;
    bar.hidden=false;tick();tm=setInterval(tick,1000)}
  rawDbP.then(db=>{if(!db)return;db.doc('settings/banner').onSnapshot(x=>show(x.exists?x.data():null),()=>{})}) }
  /* Fichiers volumineux : l'audio et les zip sont découpés en morceaux base64 (text/plain), les images envoyées telles quelles */
  const UPCH=1536*1024, okId=x=>typeof x==="string"&&/^[A-Za-z0-9_.-]{8,64}$/.test(x);
  const toB64=blob=>new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(String(r.result).split(',')[1]||''); r.onerror=rej; r.readAsDataURL(blob); });
  /* Envoi : morceaux de 1,5 Mo, 6 en parallèle, progression lissée (octets envoyés + estimation des morceaux en cours) */
  async function upFile(file,{onPct,isCancel}={}){ const as=C?await C.use('assets'):null; if(!as) throw Object.assign(new Error('assets'),{code:'noassets'});
    const total=file.size||1, t0=Date.now(), fly=new Map(); let doneB=0, ms=0, nDone=0, last=0, tm=null;
    const tick=()=>{ const now=Date.now(), avg=nDone?ms/nDone:2500; let est=doneB; for(const v of fly.values()) est+=v.size*Math.min(.92,(now-v.t)/avg);
      const tg=Math.min(99,est/total*100), pct=tg>last?Math.min(tg,last+Math.max(.4,(tg-last)*.22)):last; last=pct; const sp=est/Math.max(1,now-t0); onPct&&onPct(Math.floor(pct),{sent:total*pct/100,total,eta:sp>0&&now-t0>1500?Math.ceil((total-est)/sp/1000):null}); };
    const start=()=>{ if(onPct&&!tm){ tick(); tm=setInterval(tick,120); } }, stop=()=>{ clearInterval(tm); tm=null; };
    if(/^image\/(png|jpe?g|webp|gif)$/.test(file.type)&&file.size<19*1024*1024){ fly.set(0,{t:Date.now(),size:file.size}); start(); try{ const a=await as.upload(file); stop(); onPct&&onPct(100,{sent:total,total,eta:0}); return {name:file.name.slice(0,140),size:file.size,mime:file.type,img:a.id,at:Date.now()}; }finally{ stop(); } }
    const n=Math.max(1,Math.ceil(file.size/UPCH)), ids=new Array(n); let next=0;
    const work=async()=>{ while(next<n){ if(isCancel&&isCancel()) return; const k=next++, part=file.slice(k*UPCH,(k+1)*UPCH); const t=await toB64(part); const t1=Date.now(); fly.set(k,{t:t1,size:part.size});
      const a=await as.upload(new Blob([t],{type:'text/plain'})); ids[k]=a.id; fly.delete(k); doneB+=part.size; ms+=Date.now()-t1; nDone++; } };
    start();
    try{ await Promise.all(Array.from({length:Math.min(6,n)},work)); }catch(e){ stop(); ids.filter(Boolean).forEach(id=>as.delete(id).catch(()=>{})); throw e; }
    stop(); if(isCancel&&isCancel()){ ids.filter(Boolean).forEach(id=>as.delete(id).catch(()=>{})); return null; }
    onPct&&onPct(100,{sent:total,total,eta:0}); return {name:file.name.slice(0,140),size:file.size,mime:file.type||'',chunks:ids,at:Date.now()}; }
  const upTxt = (p,i) => !i ? p+' %' : p+' % · '+fmtSize(i.sent)+' / '+fmtSize(i.total)+(i.eta!=null&&p<100?' · encore ~'+(i.eta>=60?Math.ceil(i.eta/60)+' min':Math.max(1,i.eta)+' s'):'');
  const normFile = f => !f||typeof f!=='object' ? null : okId(f.img) ? {name:str(f.name,140)||'image',size:num(f.size),mime:str(f.mime,60),img:String(f.img),at:num(f.at),cat:str(f.cat,30)}
    : Array.isArray(f.chunks)&&f.chunks.length&&f.chunks.every(okId) ? {name:str(f.name,140)||'fichier',size:num(f.size),mime:str(f.mime,60),chunks:f.chunks.map(String).slice(0,400),at:num(f.at),cat:str(f.cat,30)} : null;
  async function dlFile(f,onPct){ const dl=C?await C.use('downloads'):null; if(!dl) throw Object.assign(new Error('dl'),{code:'nodl'});
    let blob; if(f.img){ blob=await (await fetch('/_blob/'+f.img)).blob(); }
    else { const parts=[]; for(let k=0;k<f.chunks.length;k++){ onPct&&onPct(Math.round(k/f.chunks.length*100)); const r=await fetch('/_blob/'+f.chunks[k]); if(!r.ok) throw new Error('http'); const bin=atob((await r.text()).trim()); const u=new Uint8Array(bin.length); for(let j=0;j<bin.length;j++) u[j]=bin.charCodeAt(j); parts.push(u); }
      blob=new Blob(parts,{type:f.mime||'application/octet-stream'}); }
    await dl.save({filename:f.name,data:blob}); }
  /* Facture PDF d'une commande (générée dans le navigateur, sans bibliothèque) */
  const SELLER = { name:'VYBZ', legal:'', addr:'', siret:'', mail:'vybz.std@gmail.com', web:'www.vybz-studio.com', vat:'TVA non applicable, article 293 B du CGI' };
  const pdfW = (()=>{ const R='278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584'.split(',').map(Number),
      B='278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584'.split(',').map(Number);
    const base=c=>c.normalize('NFD')[0];
    return (s,b,sz)=>{ let w=0; for(const ch of String(s)){ const k=(base(ch)||' ').charCodeAt(0); w+=(k>=32&&k<=126?(b?B:R)[k-32]:556); } return w*sz/1000; }; })();
  const CP={'€':0x80,'‚':0x82,'„':0x84,'…':0x85,'‘':0x91,'’':0x92,'“':0x93,'”':0x94,'•':0x95,'–':0x96,'—':0x97,'œ':0x9C,'Œ':0x8C,'−':0x2D,' ':0x20,' ':0x20};
  const pdfStr = s => { let o=''; for(const ch of String(s)){ let c=CP[ch]!=null?CP[ch]:ch.charCodeAt(0); if(c>255) c=63; const x=String.fromCharCode(c); o+=(x==='('||x===')'||x==='\\')?'\\'+x:x; } return '('+o+')'; };
  function invoicePdf(o,buyer){ buyer=buyer||{}; let ops=[]; const pages=[ops]; const newPage=()=>{ ops=[]; pages.push(ops); }; const H=842, L=44, R=551, W=R-L, K=.5523;
    const col=h=>{ const n=parseInt(h.slice(1),16); return [(n>>16)/255,(n>>8&255)/255,(n&255)/255].map(v=>v.toFixed(3)).join(' '); };
    const F={r:'F1',b:'F2',i:'F3'};
    const T=(x,y,s,{f='r',sz=10,c='#17213C',al='l',cs=0}={})=>{ s=String(s); const w=pdfW(s,f!=='r',sz)+cs*Math.max(0,s.length-1); const xx=al==='r'?x-w:al==='c'?x-w/2:x; ops.push(`BT ${col(c)} rg /${F[f]} ${sz} Tf ${cs} Tc ${xx.toFixed(2)} ${(H-y).toFixed(2)} Td ${pdfStr(s)} Tj ET`); };
    const rr=(x,y,w,h,r,fill,stroke,lw=.8)=>{ const X=x,Y=H-y-h; r=Math.min(r,w/2,h/2); const k=r*K;
      ops.push(`${fill?col(fill)+' rg ':''}${stroke?col(stroke)+' RG '+lw+' w ':''}${X+r} ${Y} m ${X+w-r} ${Y} l ${X+w-r+k} ${Y} ${X+w} ${Y+r-k} ${X+w} ${Y+r} c ${X+w} ${Y+h-r} l ${X+w} ${Y+h-r+k} ${X+w-r+k} ${Y+h} ${X+w-r} ${Y+h} c ${X+r} ${Y+h} l ${X+r-k} ${Y+h} ${X} ${Y+h-r+k} ${X} ${Y+h-r} c ${X} ${Y+r} l ${X} ${Y+r-k} ${X+r-k} ${Y} ${X+r} ${Y} c h ${fill&&stroke?'B':fill?'f':'S'}`); };
    const circ=(cx,cy,r,fill,stroke,lw=1)=>{ const Y=H-cy,k=r*K; ops.push(`${fill?col(fill)+' rg ':''}${stroke?col(stroke)+' RG '+lw+' w ':''}${cx+r} ${Y} m ${cx+r} ${Y+k} ${cx+k} ${Y+r} ${cx} ${Y+r} c ${cx-k} ${Y+r} ${cx-r} ${Y+k} ${cx-r} ${Y} c ${cx-r} ${Y-k} ${cx-k} ${Y-r} ${cx} ${Y-r} c ${cx+k} ${Y-r} ${cx+r} ${Y-k} ${cx+r} ${Y} c h ${fill&&stroke?'B':fill?'f':'S'}`); };
    const hl=(x1,x2,y,c='#ECE6FC',lw=.8)=>ops.push(`${col(c)} RG ${lw} w ${x1} ${H-y} m ${x2} ${H-y} l S`);
    const wrap=(s,w,b,sz)=>{ const out=[]; let cur=''; for(const wd of String(s).split(/\s+/)){ const t=cur?cur+' '+wd:wd; if(pdfW(t,b,sz)>w&&cur){ out.push(cur); cur=wd; } else cur=t; } if(cur) out.push(cur); return out.length?out:['']; };
    const d=new Date(o.date), ds=isNaN(d)?'':d.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'}), dl=isNaN(d)?'':d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
    const NAVY='#17213C', V='#9272E8', LAV='#DFD3FB', SOFT='#F5F1FE', LINE='#E7E0FB', MUTE='#6B7390';
    /* En-tête : bandeau marine et vinyle */
    ops.push(`${col(NAVY)} rg 0 ${H-168} 595 168 re f`);
    circ(512,46,128,'#1D2849'); [118,106,94,82,70,58].forEach(r=>circ(512,46,r,null,'#27335A',.7)); circ(512,46,34,V); circ(512,46,24,null,'#B39CF0',.8); circ(512,46,5,NAVY);
    T(L,72,'VYBZ',{f:'i',sz:36,c:V}); T(L+2,92,'STUDIO  ·  MIX FITNESS & FREESTYLE',{f:'b',sz:7.5,c:LAV,cs:1.2});
    T(L,138,'Facture',{f:'b',sz:26,c:'#FFFFFF'});
    rr(L+pdfW('Facture',true,26)+14,121,62,22,11,'#2B6B4F'); T(L+pdfW('Facture',true,26)+45,135.5,'PAYÉE',{f:'b',sz:8.5,c:'#BFF3D8',al:'c',cs:.8});
    /* Infos clés */
    let y=196; const cw=(W-20)/3;
    [['N° DE FACTURE',o.id],['DATE',dl||ds],['TOTAL PAYÉ',eur(+o.total||0)]].forEach(([k,v],i)=>{ const x=L+i*(cw+10); rr(x,y,cw,50,12,SOFT); T(x+16,y+20,k,{f:'b',sz:7,c:V,cs:1}); T(x+16,y+38,v,{f:'b',sz:12,c:NAVY}); });
    /* Vendeur / client */
    y=270; const pw=(W-14)/2;
    const sl=[SELLER.legal||SELLER.name, SELLER.legal&&SELLER.name?'Nom commercial : '+SELLER.name:'', SELLER.addr, SELLER.siret?'SIRET : '+SELLER.siret:'', SELLER.mail, SELLER.web].filter(Boolean);
    const cl=[buyer.name, buyer.email||o.email].filter(Boolean); if(!cl.length) cl.push('Client');
    const ph=Math.max(sl.length,cl.length)*15+46;
    [['DE',sl],['POUR',cl]].forEach(([k,ls],i)=>{ const x=L+i*(pw+14); rr(x,y,pw,ph,12,null,LINE,1); T(x+18,y+24,k,{f:'b',sz:7,c:V,cs:1.2}); ls.forEach((s,j)=>T(x+18,y+44+j*15,s,{f:j===0?'b':'r',sz:j===0?11:9.5,c:j===0?NAVY:MUTE})); });
    /* Articles */
    y+=ph+28; const cQ=372, cU=452, cT=R-16;
    rr(L,y,W,30,10,NAVY); T(L+16,y+19,'ARTICLE',{f:'b',sz:7.5,c:LAV,cs:1}); T(cQ,y+19,'QTÉ',{f:'b',sz:7.5,c:LAV,al:'r',cs:1}); T(cU,y+19,'PRIX',{f:'b',sz:7.5,c:LAV,al:'r',cs:1}); T(cT,y+19,'TOTAL',{f:'b',sz:7.5,c:LAV,al:'r',cs:1});
    const thead=()=>{ rr(L,y,W,30,10,NAVY); T(L+16,y+19,'ARTICLE',{f:'b',sz:7.5,c:LAV,cs:1}); T(cQ,y+19,'QTÉ',{f:'b',sz:7.5,c:LAV,al:'r',cs:1}); T(cU,y+19,'PRIX',{f:'b',sz:7.5,c:LAV,al:'r',cs:1}); T(cT,y+19,'TOTAL',{f:'b',sz:7.5,c:LAV,al:'r',cs:1}); y+=30; };
    y+=30; (o.items||[]).forEach((it,n)=>{ const q=+it.qty||1, pu=+it.price||0; const nm=wrap(it.name||it.slug||'Article',280,true,10.5); const sub=[it.type,it.collection].filter(Boolean).join(' · ');
      const h=Math.max(40,nm.length*13+(sub?12:0)+18); if(y+h>790){ newPage(); y=50; thead(); } if(n%2) rr(L,y,W,h,8,'#FBF9FF');
      nm.forEach((s,i)=>T(L+16,y+19+i*13,s,{f:'b',sz:10.5,c:NAVY})); if(sub) T(L+16,y+19+nm.length*13,sub,{sz:8.5,c:MUTE});
      T(cQ,y+19,q,{sz:10,c:NAVY,al:'r'}); T(cU,y+19,eur(pu),{sz:10,c:NAVY,al:'r'}); T(cT,y+19,eur(pu*q),{f:'b',sz:10,c:NAVY,al:'r'}); y+=h; hl(L,R,y); });
    /* Totaux et paiement */
    y+=22; { const th0=34+(o.discounts||[]).length*18+50; if(y+Math.max(th0,120)>724){ newPage(); y=50; } }
    const sub=o.sub!=null?+o.sub:(o.items||[]).reduce((a,i)=>a+(+i.price||0)*(+i.qty||1),0), dc=(o.discounts||[]);
    const tx=330, tw=R-tx, th=34+dc.length*18+50; rr(tx,y,tw,th,14,SOFT);
    let ty=y+26; T(tx+18,ty,'Sous-total',{sz:10,c:MUTE}); T(R-18,ty,eur(sub),{sz:10,c:NAVY,al:'r'});
    dc.forEach(x=>{ ty+=18; T(tx+18,ty,String(x.label||'Remise').slice(0,34),{sz:10,c:V}); T(R-18,ty,'−'+eur(+x.amount||0),{sz:10,c:V,al:'r'}); });
    rr(tx+8,y+th-50,tw-16,42,10,V); T(tx+22,y+th-24,'TOTAL PAYÉ',{f:'b',sz:8,c:'#FFFFFF',cs:1}); T(R-22,y+th-22.5,eur(+o.total||0),{f:'b',sz:17,c:'#FFFFFF',al:'r'});
    let ny=y+8; T(L,ny+18,'PAIEMENT',{f:'b',sz:7,c:V,cs:1.2}); T(L,ny+35,'Payé en ligne le '+(dl||ds),{sz:9.5,c:NAVY});
    if(o.code) T(L,ny+50,'Code promo : '+o.code,{sz:9.5,c:NAVY});
    T(L,ny+(o.code?74:59),'MENTIONS',{f:'b',sz:7,c:V,cs:1.2}); wrap(SELLER.vat+'. '+(o.note||'Produits numériques livrés par téléchargement dans l\'espace client.'),250,false,8.5).forEach((s,i)=>T(L,ny+(o.code?90:75)+i*12,s,{sz:8.5,c:MUTE}));
    /* Pied */
    rr(L,738,W,58,14,NAVY); circ(R-30,767,15,V); circ(R-30,767,4,NAVY);
    T(L+20,762,'Merci pour ta confiance !',{f:'i',sz:13,c:LAV}); T(L+20,779,'Une question sur ta commande ? '+SELLER.mail,{sz:8.5,c:'#AEB4CF'});
    T(297.5,816,SELLER.web.toUpperCase(),{f:'b',sz:7,c:'#A9A3C4',al:'c',cs:1.5});
    if(pages.length>1) pages.forEach((p,i)=>{ ops=p; T(R,816,'Page '+(i+1)+' / '+pages.length,{sz:7.5,c:'#A9A3C4',al:'r'}); if(i) T(L,816,'Facture '+o.id,{sz:7.5,c:'#A9A3C4'}); });
    const N=pages.length, objs=['<< /Type /Catalog /Pages 2 0 R >>',`<< /Type /Pages /Kids [${pages.map((_,i)=>(7+2*i)+' 0 R').join(' ')}] /Count ${N} >>`,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-BoldOblique /Encoding /WinAnsiEncoding >>', `<< /Title ${pdfStr('Facture '+o.id)} /Producer (VYBZ) >>`];
    pages.forEach((p,i)=>{ const st=p.join('\n'); objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${8+2*i} 0 R >>`, `<< /Length ${st.length} >>\nstream\n${st}\nendstream`); });
    let out='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'; const off=[]; objs.forEach((b,i)=>{ off.push(out.length); out+=`${i+1} 0 obj\n${b}\nendobj\n`; });
    const xr=out.length; out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objs.length+1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xr}\n%%EOF`;
    const u=new Uint8Array(out.length); for(let i=0;i<out.length;i++) u[i]=out.charCodeAt(i)&255; return new Blob([u],{type:'application/pdf'}); }
  async function saveInvoice(o,buyer){ const blob=invoicePdf(o,buyer), name='Facture-VYBZ-'+String(o.id).replace(/[^\w-]/g,'')+'.pdf';
    const dl=C?await C.use('downloads').catch(()=>null):null; if(dl){ try{ await dl.save({filename:name,data:blob}); return; }catch(e){ if(e&&e.code==='declined') return; } }
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },4000); }
  const fmtSize = n => n>=1048576 ? (n/1048576).toFixed(n>=104857600?0:1).replace('.',',')+' Mo' : Math.max(1,Math.round(n/1024))+' Ko';
  /* Custom Mix */
  const CMIX = { plans:{o:['VYBZ Original',149.9],s:['VYBZ Signature',179.9],p:['VYBZ Premium',199.9],n:['Options seules',0]}, opts:{com:['Pack communication',29.9],fin:['Final pack',49.9],trk:['Mix piste par piste',4.9]},
    st:{new:'En attente des fichiers',sent:'Fichiers reçus',pay:'Paiement en attente',prod:'En création',done:'Prêt à télécharger',retouch:'Retouche en cours',final:'Finalisé'},
    cats:{mix:'Mix',finaux:'Finaux',com:'Pack communication',pistes:'Pistes',cover:'Cover',autre:'Autre'} };
  function boot(){
    if(location.hash==='#admin' && here!=='admin.html'){ location.replace('admin.html'); return; }
    if(location.hash==='#ambassadeur' && here!=='ambassadeur.html'){ location.replace('ambassadeur.html'); return; }
    header(); promoBar(); footer(); badge(); if(here!=='admin.html') dockUp=dock();
    applyMods(); rawDbP.then(db=>{ if(db) db.doc('settings/modules').onSnapshot(x=>setMods(x.exists?x.data():null),()=>{}); });
    document.addEventListener('click',e=>{
      const co=e.target.closest('#cartBtn,[data-cdo]'); if(co&&here!=='panier.html'&&location.pathname.split('/').pop()!=='panier.html'){ e.preventDefault(); e.stopPropagation(); closeAtc(); cdr(); return; }
      const pl=e.target.closest('[data-play]'); if(pl){ e.preventDefault(); const t=trackOf(bySlug(pl.dataset.play)); if(t) player.toggle(t); return; }
      const pa=e.target.closest('[data-padd]'); if(pa&&!acct){ e.preventDefault(); needAcct('Il te faut un compte pour acheter des mix.',()=>pa.click()); return; } if(pa){ cart.add(pa.dataset.padd,1); const pp=bySlug(pa.dataset.padd); const am=document.getElementById('atc'); if(pp&&(!am||am.hidden)) toast(`${esc(pp.name)} ajouté au panier`); return; }
      const w=e.target.closest('[data-wish]'); if(w){ e.preventDefault(); const sl=w.dataset.wish; const pop=()=>document.querySelectorAll('[data-wish]').forEach(x=>{ if(x.dataset.wish!==sl) return; x.classList.remove('pop'); void x.offsetWidth; x.classList.add('pop'); clearTimeout(x._pt); x._pt=setTimeout(()=>x.classList.remove('pop'),600); });
        if(!acct&&!wishS.has(sl)){ needAcct('Il te faut un compte pour enregistrer tes mix préférés dans ta liste de souhaits.',()=>{ if(!wishS.has(sl)){ wish.toggle(sl); pop(); } }); return; } wish.toggle(sl); pop(); return; }
      const a=e.target.closest('[data-add]'); if(!a||a.disabled) return;
      const p=bySlug(a.dataset.add); if(!p) return; e.preventDefault();
      if(!a.dataset.then&&acct&&cart.has(p.slug)&&!owned.has(p.slug)){ if(here==='panier.html') return; cdr(); return; }
      const go2=()=>{ cart.add(p.slug); if(a.dataset.then){ go(a.dataset.then); return; } atc(p,1); };
      if(owned.has(p.slug)) confirmBox(`Tu as déjà acheté ${esc(p.name)}`,'Un mix ne s\'achète qu\'une fois : il t\'attend dans ton compte, rubrique <a href="compte.html#mix" style="text-decoration:underline">Mes mix</a>. Un souci avec ce mix ? Écris-nous.','Contacter VYBZ',()=>go('contact.html#rachat-'+encodeURIComponent(p.slug))); else needAcct('Il te faut un compte pour acheter des mix et les retrouver à tout moment.',go2);
    });
    reveal(); swipes();
    /* liens internes : chargés sans recharger la page tant qu'un extrait est lancé */
    document.addEventListener('click',e=>{ if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
      const a=e.target.closest('a[href]'); if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download')) return;
      const h=a.getAttribute('href'); if(!h||/^(mailto:|tel:|javascript:)/i.test(h)) return;
      const u=new URL(h,location.href); if(!spaOn(u)) return;
      if(u.pathname===location.pathname&&u.search===location.search&&u.hash&&u.hash!==location.hash) return;
      e.preventDefault(); go(u.href); });
  }
  document.readyState==='loading' ? document.addEventListener('DOMContentLoaded',boot) : boot();

  return {imgOk, LANGS, LANG, langSel, setLang, invoicePdf, saveInvoice, lib, TKUSED, upTxt, cmixPrice, areaPrice, AREAS, inArea, get MODS(){return MODS}, modOn, modV, get role(){return ROLE}, applyMods, upFile, dlFile, normFile, fmtSize, CMIX, ENERGY, relISO, isSale, fmtWhen, nowS, packsPausedBy, live0, priceHtml, applySales, fmtFirst, fmtLast, fmtMail, fmtInputs, get acct(){return acct}, get hasAuth(){return !!auth}, acctP, needAcct, authBox, saveAcct, setAuthEmail, logout, styles, owned, wish, heart, confirmBox, coverBlob, tagMp3, player, pui, trackOf, go, fmtT, okPk, onLeave:leave, get P(){return P}, get PROMOS(){return PROMOS}, PACKS_SEED, normPromo, ambKey, cHash, packInfo, packWidget, live, eligible, dbP, userP, today, list, ready, normalize, SEED, get fromDb(){return fromDb}, bySlug, eur, esc, cover, card, cart, toast, imgUrl, W, badge};
})();
