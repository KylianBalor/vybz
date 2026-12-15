/* VYBZ - tableau de bord des ventes ambassadeur (admin et espace ambassadeur) */
(function(){
  const {esc,eur}=VYBZ;
  const DAY=864e5;
  const iso=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
  const parseLines=s=>String(s||'').split(', ').filter(Boolean).map(t=>{const m=t.match(/^(.*) ×(\d+)$/);return m?{name:m[1],qty:+m[2],price:0,col:''}:{name:t,qty:1,price:0,col:''}});
  const norm=x=>({id:String(x.id||''),date:String(x.date||''),code:String(x.code||''),role:String(x.role||''),c:String(x.c||''),total:+x.total||0,disc:+x.disc||0,
    lines:Array.isArray(x.lines)&&x.lines.length?x.lines.map(l=>({name:String(l.name||''),qty:+l.qty||1,price:+l.price||0,col:String(l.col||'')})):parseLines(x.items)});
  const PER=[['7','7 jours'],['30','30 jours'],['90','3 mois'],['365','12 mois'],['all','Depuis le début'],['custom','Personnalisée']];
  const css=`.vd .vdbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:16px}
.vd .seg{display:flex;flex-wrap:wrap;gap:6px}.vd .seg button{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:none;color:var(--ink);font:600 13px Montserrat;cursor:pointer}
.vd .seg button[aria-pressed=true]{background:var(--v);border-color:var(--v);color:#fff}
.vd .cust{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font:600 13px Montserrat;color:var(--mute)}.vd .cust[hidden]{display:none}
.vd .cust input{min-height:40px;border-radius:12px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);padding:0 10px;font:500 14px Montserrat;color-scheme:dark}
.vd .vk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:16px}
.vd .vk div{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px}
.vd .vk small{display:block;color:var(--mute);font:600 12px Montserrat}.vd .vk strong{font:800 24px Poppins;white-space:nowrap}
.vd .dl{display:block;font:700 12px Montserrat;margin-top:2px;color:var(--mute)}.vd .dl.up{color:#8ef0b8}.vd .dl.dn{color:#ffb3bd}
.vd .vb{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:20px;margin-bottom:16px;min-width:0}
.vd .vb h3{font-size:17px;margin:0}.vd .vbh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.vd .lg{display:flex;gap:14px;font:600 12px Montserrat;color:var(--mute)}.vd .lg i{display:inline-block;width:16px;height:0;border-top:2px solid #9272E8;vertical-align:middle;margin-right:6px}.vd .lg i.p{border-top:2px dashed #7d7a96}
.vd .fig{position:relative;height:260px}.vd .fig svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.vd .tip{position:absolute;pointer-events:none;background:#0b0f1d;border:1px solid var(--line);border-radius:12px;padding:8px 12px;font:600 12px Montserrat;color:var(--ink);white-space:nowrap;transform:translate(-50%,-110%);box-shadow:0 8px 24px rgba(0,0,0,.4)}
.vd .tip[hidden]{display:none}.vd .tip b{display:block;font:800 15px Poppins}
.vd .g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.vd .hb{display:grid;grid-template-columns:minmax(0,9em) minmax(0,1fr) auto;gap:12px;align-items:center;padding:6px 0;font-size:14px}
.vd .hl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vd .ht{height:10px;border-radius:0 4px 4px 0;background:rgba(223,211,251,.06);overflow:hidden}.vd .ht i{display:block;height:100%;background:#9272E8;border-radius:0 4px 4px 0}
.vd .hv{font:700 13px Montserrat;white-space:nowrap;color:var(--lav)}
.vd .tb{display:grid;gap:0}.vd .tr2{display:grid;grid-template-columns:110px minmax(0,1fr) auto 70px 90px;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line);font-size:14px}
.vd .tr2:first-child{border-top:0}.vd .tr2 .m{color:var(--mute)}.vd .tr2 .code{font:700 12px Montserrat;padding:4px 8px;border-radius:8px;background:var(--bg2);color:var(--lav)}
.vd .emp{color:var(--mute);font-size:14px;padding:10px 0}
.vd .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (max-width:760px){.vd .vk{grid-template-columns:1fr 1fr}.vd .g2{grid-template-columns:1fr}.vd .tr2{grid-template-columns:minmax(0,1fr) auto}.vd .tr2>:nth-child(1),.vd .tr2>:nth-child(3),.vd .tr2>:nth-child(4){display:none}.vd .fig{height:220px}}`;
  if(!document.getElementById('vdcss')){const st=document.createElement('style');st.id='vdcss';st.textContent=css;document.head.appendChild(st)}

  function range(st,sales){const now=new Date();const end=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
    if(st.p==='custom'){const a=st.from?new Date(st.from+'T00:00').getTime():end,b=st.to?new Date(st.to+'T00:00').getTime():end;return[Math.min(a,b),Math.max(a,b)]}
    if(st.p==='all'){const first=sales.length?Math.min(...sales.map(s=>new Date(s.date).getTime())):end;const f=new Date(first);return[Math.min(end-29*DAY,new Date(f.getFullYear(),f.getMonth(),f.getDate()).getTime()),end]}
    return[end-(+st.p-1)*DAY,end]}
  function buckets(a,b){const days=Math.round((b-a)/DAY)+1;
    if(days<=62){return{unit:'jour',list:[...Array(days)].map((_,i)=>{const t=a+i*DAY;return{k:iso(t),s:t,e:t+DAY,l:new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}})}}
    if(days<=200){const L=[];let t=a;while(t<=b){const e=Math.min(t+7*DAY,b+DAY);L.push({k:iso(t),s:t,e,l:'sem. du '+new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})});t=e}return{unit:'semaine',list:L}}
    const L=[];let d=new Date(a);d=new Date(d.getFullYear(),d.getMonth(),1);while(d.getTime()<=b){const n=new Date(d.getFullYear(),d.getMonth()+1,1);L.push({k:iso(d),s:Math.max(d.getTime(),a),e:Math.min(n.getTime(),b+DAY),l:d.toLocaleDateString('fr-FR',{month:'short',year:'2-digit'})});d=n}return{unit:'mois',list:L}}
  const MET={ca:['Chiffre d\'affaires',s=>s.total,v=>eur(v)],n:['Ventes',()=>1,v=>String(Math.round(v))],u:['Articles',s=>s.lines.reduce((a,l)=>a+l.qty,0),v=>String(Math.round(v))]};

  function render(root,raw,opts){opts=opts||{};const st=root.__vd||(root.__vd={p:'30',m:'ca',from:'',to:''});
    const all=raw.map(norm).filter(s=>s.date&&!isNaN(new Date(s.date))).sort((a,b)=>b.date.localeCompare(a.date));
    const [a,b]=range(st,all),len=b-a+DAY,inR=(s,x,y)=>{const t=new Date(s.date).getTime();return t>=x&&t<y};
    const cur=all.filter(s=>inR(s,a,b+DAY)),prev=all.filter(s=>inR(s,a-len,a));
    const k=L=>({ca:L.reduce((x,s)=>x+s.total,0),n:L.length,u:L.reduce((x,s)=>x+s.lines.reduce((y,l)=>y+l.qty,0),0),d:L.reduce((x,s)=>x+s.disc,0),c:new Set(L.map(s=>s.c).filter(Boolean)).size});
    const K=k(cur),P=k(prev),cmp=st.p!=='all';
    const delta=(x,y)=>{if(!cmp)return'';if(!y)return x?'<span class="dl up">nouveau sur la période</span>':'<span class="dl">= période précédente</span>';const r=(x-y)/y*100;return`<span class="dl ${r>=0?'up':'dn'}">${r>=0?'▲ +':'▼ '}${r.toFixed(0)} % vs période préc.</span>`};
    const B=buckets(a,b),f=MET[st.m][1],series=B.list.map(q=>cur.filter(s=>inR(s,q.s,q.e)).reduce((x,s)=>x+f(s),0)),pser=B.list.map(q=>prev.filter(s=>inR(s,q.s-len,q.e-len)).reduce((x,s)=>x+f(s),0));
    const mix={};cur.forEach(s=>s.lines.forEach(l=>{const m=mix[l.name]||(mix[l.name]={q:0,r:0,col:l.col});m.q+=l.qty;m.r+=l.price*l.qty}));
    const codes={};cur.forEach(s=>{const c=codes[s.code]||(codes[s.code]={n:0,ca:0,role:s.role});c.n++;c.ca+=s.total});
    const wd=[0,0,0,0,0,0,0];cur.forEach(s=>{wd[(new Date(s.date).getDay()+6)%7]+=s.total});
    const bars=(rows,fmt)=>rows.length?(()=>{const mx=Math.max(...rows.map(r=>r[1]),1);return rows.map(([l,v,x])=>`<div class="hb"><span class="hl" title="${esc(l)}">${esc(l)}</span><span class="ht"><i style="width:${(v/mx*100).toFixed(1)}%"></i></span><span class="hv">${fmt(v,x)}</span></div>`).join('')})():'<p class="emp">Aucune vente sur la période.</p>';
    const ROLE={communaute:'communauté',sortie:'sortie',perso:'perso'};
    root.innerHTML=`<div class="vd"><div class="vdbar"><div class="seg" role="group" aria-label="Période">${PER.map(([v,l])=>`<button type="button" data-p="${v}" aria-pressed="${st.p===v}">${l}</button>`).join('')}</div>
      <div class="cust" ${st.p==='custom'?'':'hidden'}><label>Du <input type="date" data-f="from" value="${esc(st.from)}"></label><label>au <input type="date" data-f="to" value="${esc(st.to)}"></label></div></div>
      <div class="vk">${[["CA généré",eur(K.ca),delta(K.ca,P.ca)],['Ventes',K.n,delta(K.n,P.n)],['Mix vendus',K.u,delta(K.u,P.u)],['Panier moyen',eur(K.n?K.ca/K.n:0),delta(K.n?K.ca/K.n:0,P.n?P.ca/P.n:0)],['Clients',K.c,delta(K.c,P.c)],['Remises offertes',eur(K.d),'']].map(([l,v,d])=>`<div><small>${l}</small><strong>${v}</strong>${d}</div>`).join('')}</div>
      <div class="vb"><div class="vbh"><h3>Évolution · par ${B.unit}</h3><div class="seg" role="group" aria-label="Indicateur">${Object.entries(MET).map(([m,[l]])=>`<button type="button" data-m="${m}" aria-pressed="${st.m===m}">${l}</button>`).join('')}</div></div>
        ${cmp?'<div class="lg"><span><i></i>Période</span><span><i class="p"></i>Période précédente</span></div>':''}
        <div class="fig"><svg role="img" aria-label="Évolution ${esc(MET[st.m][0])}"></svg><div class="tip" hidden></div></div></div>
      <div class="g2"><div class="vb"><div class="vbh"><h3>Mix vendus</h3></div>${bars(Object.entries(mix).sort((x,y)=>y[1].q-x[1].q||y[1].r-x[1].r).slice(0,12).map(([n,m])=>[n,m.q,m.r]),(q,r)=>`${q}${r?' · '+eur(r):''}`)}</div>
        <div class="vb"><div class="vbh"><h3>Par code</h3></div>${bars(Object.entries(codes).sort((x,y)=>y[1].ca-x[1].ca).map(([c,v])=>[c+(ROLE[v.role]?' · '+ROLE[v.role]:''),v.ca,v.n]),(ca,n)=>`${n} · ${eur(ca)}`)}
        <div class="vbh" style="margin-top:18px"><h3>Par jour de la semaine</h3></div>${cur.length?bars(['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'].map((d,i)=>[d,wd[i]]),v=>eur(v)):'<p class="emp">Aucune vente sur la période.</p>'}</div></div>
      <div class="vb"><div class="vbh"><h3>Ventes de la période (${cur.length})</h3></div><div class="tb">${cur.length?cur.slice(0,100).map(s=>`<div class="tr2"><span class="m">${new Date(s.date).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'})}</span><span>${esc(s.lines.map(l=>l.name+(l.qty>1?' ×'+l.qty:'')).join(', '))}${opts.who&&s.who?`<br><small class="m">${esc(s.who)}</small>`:''}</span><span class="code">${esc(s.code)}</span><span class="m">−${eur(s.disc)}</span><strong style="text-align:right">${eur(s.total)}</strong></div>`).join(''):'<p class="emp">Aucune vente sur la période.</p>'}</div></div></div>`;
    root.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{st.p=x.dataset.p;if(st.p==='custom'&&!st.from){st.from=iso(a);st.to=iso(b)}render(root,raw,opts)});
    root.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{st.m=x.dataset.m;render(root,raw,opts)});
    root.querySelectorAll('[data-f]').forEach(x=>x.onchange=()=>{st[x.dataset.f]=x.value;render(root,raw,opts)});
    const svg=root.querySelector('svg'),tip=root.querySelector('.tip'),fig=root.querySelector('.fig');
    const draw=()=>{const W=fig.clientWidth,H=fig.clientHeight;if(!W)return;const pl=52,pr=10,pt=12,pb=26,n=series.length,raw0=Math.max(...series,...(cmp?pser:[0]),st.m==='ca'?10:2),mag=Math.pow(10,Math.floor(Math.log10(raw0/2))),stp=[1,2,2.5,5,10].map(x=>x*mag).find(x=>raw0/x<=2.2)||10*mag,mx=stp*Math.ceil(raw0/stp);
      const X=i=>pl+(n<2?(W-pl-pr)/2:i*(W-pl-pr)/(n-1)),Y=v=>pt+(H-pt-pb)*(1-v/mx),fm=MET[st.m][2];
      const path=s=>s.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');
      const ticks=[...Array(Math.round(mx/stp)+1)].map((_,i)=>i*stp);const step=Math.max(1,Math.ceil(n/6));
      svg.innerHTML=ticks.map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${Y(t)}" y2="${Y(t)}" stroke="rgba(223,211,251,.1)"/><text x="${pl-8}" y="${Y(t)+4}" text-anchor="end" fill="#a9a6bd" font-size="11" font-family="Montserrat">${st.m==='ca'?(+t.toFixed(2))+' €':(+t.toFixed(2))}</text>`).join('')+
        B.list.map((q,i)=>i%step===0||i===n-1?`<text x="${X(i)}" y="${H-6}" text-anchor="middle" fill="#a9a6bd" font-size="11" font-family="Montserrat">${esc(q.l.replace('sem. du ',''))}</text>`:'').join('')+
        `<defs><linearGradient id="vdg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9272E8" stop-opacity=".35"/><stop offset="1" stop-color="#9272E8" stop-opacity="0"/></linearGradient></defs>`+
        `<path d="${path(series)}L${X(n-1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="url(#vdg)"/>`+(cmp?`<path d="${path(pser)}" fill="none" stroke="#7d7a96" stroke-width="2" stroke-dasharray="5 5"/>`:'')+
        `<path d="${path(series)}" fill="none" stroke="#9272E8" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`+
        `<line class="xh" y1="${pt}" y2="${H-pb}" stroke="rgba(223,211,251,.35)" visibility="hidden"/><circle class="dot" r="5" fill="#9272E8" stroke="#161d38" stroke-width="2" visibility="hidden"/>`+
        (all.length?'':`<text x="${(W+pl)/2}" y="${H/2}" text-anchor="middle" fill="#a9a6bd" font-size="14" font-family="Poppins">Aucune vente pour l'instant</text>`);
      const xh=svg.querySelector('.xh'),dot=svg.querySelector('.dot');
      fig.onpointermove=e=>{const r=fig.getBoundingClientRect(),x=e.clientX-r.left;let i=n<2?0:Math.round((x-pl)/((W-pl-pr)/(n-1)));i=Math.max(0,Math.min(n-1,i));
        xh.setAttribute('x1',X(i));xh.setAttribute('x2',X(i));xh.setAttribute('visibility','visible');dot.setAttribute('cx',X(i));dot.setAttribute('cy',Y(series[i]));dot.setAttribute('visibility','visible');
        tip.hidden=false;tip.style.left=Math.max(70,Math.min(W-70,X(i)))+'px';tip.style.top=Y(series[i])+'px';tip.innerHTML=`${esc(B.list[i].l)}<b>${fm(series[i])}</b>${cmp?`<span style="color:#a9a6bd">Préc. : ${fm(pser[i])}</span>`:''}`};
      fig.onpointerleave=()=>{tip.hidden=true;xh.setAttribute('visibility','hidden');dot.setAttribute('visibility','hidden')}};
    draw();if(root.__ro)root.__ro.disconnect();root.__ro=new ResizeObserver(draw);root.__ro.observe(fig);
  }
  VYBZ.dash=render;
})();
