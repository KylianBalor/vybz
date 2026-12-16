/* VYBZ : traduction du site. Le français est la langue source.
   assets/i18n/<code>.json = { "Texte français": "Traduction", "Bienvenue {*}, ton compte est créé": "Welcome {}, ..." }
   {} = nombre, {*} = texte libre (nom, date).
   Les textes et les attributs (placeholder, title, aria-label, alt) sont remplacés à l'affichage, y compris le contenu ajouté ensuite. */
(function(){
  const L=window.VYBZ_LANG; if(!L||L==='fr') return;
  const ATTR=['placeholder','title','aria-label','alt'];
  let D=null, P=[]; const done=new WeakSet();
  const norm=s=>s.replace(/\s+/g,' ').trim();
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  function compile(dict){ D=new Map(); P=[];
    for(const [k,v] of Object.entries(dict||{})){ if(!v) continue; const n=norm(k);
      if(/\{\*?\}/.test(n)){ const parts=n.split(/(\{\*?\})/); P.push([new RegExp('^'+parts.map(x=>x==='{}'?'(\\d[\\d\\s.,:]*?)':x==='{*}'?'(.+?)':esc(x)).join('')+'$'),v]); } else D.set(n,v); } }
  function tr(s){ const n=norm(s); if(!n) return null; const v=D.get(n); if(v!=null) return v;
    for(const [re,t] of P){ const m=n.match(re); if(m){ let i=1; return t.replace(/\{\}/g,()=>{ const c=m[i++]||''; return (/\D/.test(c)&&D.get(c))||c; }); } }
    if(n.includes(' · ')){ const parts=n.split(' · '); const out=parts.map(x=>D.get(x)??x); if(out.some((x,i)=>x!==parts[i])) return out.join(' · '); }
    return null; }
  const skip=el=>!el||el.closest('script,style,code,textarea,[translate="no"],.notranslate');
  const skipA=el=>!el||el.closest('script,style,code,[translate="no"],.notranslate');
  function node(t){ const p=t.parentElement; if(skip(p)) return; const s=t.nodeValue; if(!s||!/[A-Za-zÀ-ÿ]/.test(s)) return;
    if(t.__vz===s) return; const v=tr(s); if(v!=null){ const a=s.match(/^\s*/)[0], b=s.match(/\s*$/)[0]; t.nodeValue=a+v+b; t.__vz=t.nodeValue; } }
  function attrs(el){ if(skipA(el)) return; for(const a of ATTR){ const s=el.getAttribute&&el.getAttribute(a); if(s&&el['__vz_'+a]!==s){ const v=tr(s); if(v!=null){ el.setAttribute(a,v); el['__vz_'+a]=v; } } }
    if(el.tagName==='INPUT'&&/^(submit|button)$/.test(el.type)&&el.value){ const v=tr(el.value); if(v!=null) el.value=v; } }
  function walk(root){ if(root.nodeType===3){ node(root); return; } if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11) return;
    if(root.nodeType===1) attrs(root);
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT); let n; while((n=w.nextNode())){ if(n.nodeType===3) node(n); else attrs(n); } }
  function title(){ const v=tr(document.title); if(v!=null) document.title=v; }
  const mo=new MutationObserver(ms=>{ for(const m of ms){ if(m.type==='characterData') node(m.target); else if(m.type==='attributes') attrs(m.target); else m.addedNodes.forEach(walk); } });
  const start=()=>{ walk(document.body); title(); mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR}); document.documentElement.classList.remove('i18n-wait'); };
  window.VYBZ_T=s=>D?(tr(s)??s):s;
  const v=(document.querySelector('script[src*="assets/i18n.js"]')||{}).src||''; const q=v.includes('?')?v.slice(v.indexOf('?')):'';
  fetch(new URL('i18n/'+L+'.json'+q,v||location.href)).then(r=>r.ok?r.json():{}).catch(()=>({})).then(d=>{ compile(d); if(document.body) start(); else document.addEventListener('DOMContentLoaded',start); });
})();
