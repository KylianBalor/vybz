/* VYBZ — Événements (conventions, stages step & aéro) : outils partagés par evenements.html, compte.html et admin.html.
   db : events/<id> (admin), tickets/<uid> {tickets[]}, checkin/<ticketId> (admin), evsales/<uid> {ev:{id:nb}}, evint/<uid> {ev:{id:{...}}} */
window.EV = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const str = (v, max = 400) => typeof v === 'string' ? v.slice(0, max) : (typeof v === 'number' ? String(v) : '');
  const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
  const isD = v => /^\d{4}-\d{2}-\d{2}$/.test(v), isT = v => /^\d{2}:\d{2}$/.test(v);
  const KINDS = { pass: 'Pass complet', day: 'Journée', half: 'Demi-journée', class: 'Au cours', other: 'Autre' };
  const STATUS = { on: 'Billetterie ouverte', soon: 'Bientôt', hidden: 'Masqué', done: 'Terminé' };
  const STYLES = ['Step', 'Aéro'];
  const uid8 = (n = 8) => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(n)); return [...r].map(x => a[x % a.length]).join(''); };

  function norm(id, d) {
    d = d || {};
    const dates = (Array.isArray(d.dates) ? d.dates : []).map(String).filter(isD);
    const plan = (Array.isArray(d.plan) ? d.plan : []).map(p => ({
      id: str(p && p.id, 40) || uid8(6), date: isD(p && p.date) ? p.date : '', start: isT(p && p.start) ? p.start : '', end: isT(p && p.end) ? p.end : '',
      kind: p && (p.kind === 'pause' || p.kind === 'open') ? p.kind : 'cours', title: str(p && p.title, 80), style: str(p && p.style, 20), coach: str(p && p.coach, 80)
    })).filter(p => p.date && p.start).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
    const tariffs = (Array.isArray(d.tariffs) ? d.tariffs : []).map(t => ({
      id: str(t && t.id, 40) || uid8(6), kind: KINDS[t && t.kind] ? t.kind : 'other', label: str(t && t.label, 60), price: Math.max(0, Math.round(num(t && t.price) * 100) / 100), desc: str(t && t.desc, 160)
    }));
    const pr = d.promo || {};
    return {
      id, name: str(d.name, 80) || 'Événement', kind: str(d.kind, 30) || 'Convention', styles: (Array.isArray(d.styles) ? d.styles : []).map(String).filter(Boolean),
      place: str(d.place, 100), city: str(d.city, 80), address: str(d.address, 160), desc: str(d.desc, 2000), poster: /^\/_blob\/[\w.-]+$/.test(d.poster || '') ? d.poster : '', mapImg: /^\/_blob\/[\w.-]+$/.test(d.mapImg || '') ? d.mapImg : '',
      dates: [...new Set(dates)].sort(), plan, tariffs, maxPer: Math.max(1, Math.floor(num(d.maxPer)) || 4), capacity: Math.max(0, Math.floor(num(d.capacity))), lowAt: Math.max(0, Math.floor(num(d.lowAt ?? 10))),
      promo: { on: !!pr.on, type: pr.type === 'amount' ? 'amount' : 'percent', value: Math.max(0, num(pr.value)), days: Math.max(0, Math.floor(num(pr.days))) },
      status: STATUS[d.status] ? d.status : 'on', at: str(d.at, 40)
    };
  }
  const dt = iso => new Date(iso + 'T12:00');
  const fmtD = (iso, o = { weekday: 'short', day: 'numeric', month: 'short' }) => { if (!isD(iso)) return ''; const r = dt(iso).toLocaleDateString('fr-FR', o); return o.weekday ? r.charAt(0).toUpperCase() + r.slice(1) : r; };
  const fmtLong = iso => fmtD(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  function range(dates) {
    if (!dates.length) return 'Dates à venir';
    if (dates.length === 1) return fmtD(dates[0], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const a = dt(dates[0]), b = dt(dates[dates.length - 1]);
    const consecutive = dates.every((x, i) => !i || (dt(x) - dt(dates[i - 1])) === 864e5);
    if (consecutive && a.getMonth() === b.getMonth()) return `${a.getDate()}${dates.length === 2 ? ' et ' : ' au '}${b.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
    return dates.map(x => fmtD(x, { day: 'numeric', month: 'short' })).join(', ') + ' ' + b.getFullYear();
  }
  const fmtH = t => t ? t.replace(':', 'h') : '';
  const last = ev => ev.dates[ev.dates.length - 1] || '';
  const past = ev => !!last(ev) && last(ev) < new Date().toLocaleDateString('sv-SE');
  const from = ev => ev.tariffs.length ? Math.min(...ev.tariffs.map(t => t.price)) : 0;

  /* Choix lié au tarif : date, demi-journée ou cours */
  function slots(ev, t) {
    if (!t) return [];
    if (t.kind === 'day') return ev.dates.map(d => ({ v: d, l: fmtLong(d) }));
    if (t.kind === 'half') return ev.dates.flatMap(d => [{ v: d + '|am', l: fmtLong(d) + ' · matin' }, { v: d + '|pm', l: fmtLong(d) + ' · après-midi' }]);
    if (t.kind === 'class') return ev.plan.filter(p => p.kind === 'cours').map(p => ({ v: p.id, l: `${fmtD(p.date)} · ${fmtH(p.start)} · ${p.title || p.style || 'Cours'}${p.coach ? ' avec ' + p.coach : ''}` }));
    return [];
  }
  function slotLabel(ev, tk) {
    const t = ev && ev.tariffs.find(x => x.id === tk.tariffId), k = t ? t.kind : tk.kind;
    if (k === 'pass') return ev ? range(ev.dates) : '';
    if (!tk.slot) return '';
    if (k === 'day') return fmtLong(tk.slot);
    if (k === 'half') { const [d, h] = tk.slot.split('|'); return fmtLong(d) + (h === 'am' ? ' · matin' : ' · après-midi'); }
    if (k === 'class' && ev) { const p = ev.plan.find(x => x.id === tk.slot); return p ? `${fmtLong(p.date)} · ${fmtH(p.start)} · ${p.title || p.style || 'Cours'}` : ''; }
    return '';
  }

  /* Places vendues : somme de evsales/<uid>.ev[id] */
  async function sold(db) {
    const m = {}; if (!db) return m;
    try { const s = await db.collection('evsales').get(); s.docs.forEach(d => { const e = d.data() && d.data().ev; if (e && typeof e === 'object') for (const k in e) m[k] = (m[k] || 0) + Math.max(0, Math.floor(num(e[k]))); }); } catch {}
    return m;
  }
  const left = (ev, s) => ev.capacity ? Math.max(0, ev.capacity - (s[ev.id] || 0)) : Infinity;

  /* QR code (assets/qr.js) en SVG */
  const qrText = (uid, tid) => `VYBZ1|${uid}|${tid}`;
  const parseQr = t => { const m = String(t || '').trim().match(/^VYBZ1\|([^|]{1,128})\|(TK-[A-Z0-9]{6,12})$/); return m ? { uid: m[1], tid: m[2] } : null; };
  async function qrSvg(text, px = 180) {
    await VYBZ.lib('assets/qr.js');
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount(), b = 2, N = n + b * 2; let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + b} ${r + b}h1v1h-1z`;
    return `<svg viewBox="0 0 ${N} ${N}" width="${px}" height="${px}" shape-rendering="crispEdges" role="img" aria-label="QR code du billet"><rect width="${N}" height="${N}" fill="#fff"/><path d="${d}" fill="#17213C"/></svg>`;
  }
  async function qrCanvas(text, px) {
    await VYBZ.lib('assets/qr.js');
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount(), cv = document.createElement('canvas'), s = Math.floor(px / (n + 4)); cv.width = cv.height = s * (n + 4);
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = '#17213C';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) g.fillRect((c + 2) * s, (r + 2) * s, s, s);
    return cv;
  }
  /* Billet en image (PNG) */
  async function ticketPng(tk, ev, uid) {
    const W = 1080, H = 1500, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    try { await document.fonts.load('900 60px Poppins'); await document.fonts.load('600 30px Montserrat'); } catch {}
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#2a2160'); gr.addColorStop(1, '#17213C'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(146,114,232,.35)'; g.beginPath(); g.arc(W - 80, 120, 260, 0, 7); g.fill();
    g.fillStyle = '#9272E8'; g.font = 'italic 900 64px Poppins'; g.fillText('VYBZ', 80, 130);
    g.fillStyle = '#DFD3FB'; g.font = '700 28px Montserrat'; g.fillText((ev ? ev.kind : 'Événement').toUpperCase() + ' · BILLET', 80, 190);
    g.fillStyle = '#fff'; g.font = '900 66px Poppins'; wrap(g, ev ? ev.name : tk.eventName, 80, 290, W - 160, 76, 2);
    g.font = '600 32px Montserrat'; g.fillStyle = '#DFD3FB';
    const lines = [slotLabel(ev, tk) || (ev ? range(ev.dates) : ''), ev ? [ev.place, ev.city].filter(Boolean).join(' · ') : ''].filter(Boolean);
    lines.forEach((l, i) => wrap(g, l, 80, 450 + i * 50, W - 160, 40, 1));
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(80, 580, W - 160, 640, 40); g.fill();
    const q = await qrCanvas(qrText(uid, tk.id), 460); g.drawImage(q, (W - q.width) / 2, 610);
    g.fillStyle = '#17213C'; g.font = '800 40px Poppins'; g.textAlign = 'center'; g.fillText(`${tk.first} ${tk.last}`, W / 2, 1130); g.font = '600 28px Montserrat'; g.fillStyle = '#555b78'; g.fillText(`${tk.tariffLabel} · ${tk.id}`, W / 2, 1180);
    g.textAlign = 'left'; g.fillStyle = '#DFD3FB'; g.font = '600 28px Montserrat';
    if (tk.promoCode) wrap(g, `Code boutique ${tk.promoCode} : activé quand ton billet est scanné à l'entrée.`, 80, 1300, W - 160, 40, 2);
    g.fillStyle = '#999997'; g.font = '500 24px Montserrat'; g.fillText('Présente ce QR code à l\'entrée · vybz-studio.com', 80, H - 70);
    return new Promise(r => cv.toBlob(r, 'image/png'));
  }
  function wrap(g, t, x, y, w, lh, max) {
    const words = String(t || '').split(/\s+/); let line = '', n = 0;
    for (let i = 0; i < words.length; i++) { const test = line ? line + ' ' + words[i] : words[i];
      if (g.measureText(test).width > w && line) { if (++n >= max) { g.fillText(line + '…', x, y); return; } g.fillText(line, x, y); y += lh; line = words[i]; } else line = test; }
    if (line) g.fillText(line, x, y);
  }
  const visual = (ev, cls = '') => ev.poster ? `<img class="${cls}" src="${esc(ev.poster)}" alt="Affiche ${esc(ev.name)}" loading="lazy">`
    : `<div class="${cls} evgen" aria-hidden="true"><b>${esc(ev.kind)}</b><strong>${esc(ev.name)}</strong><span>${esc(ev.styles.join(' & ') || 'Step & Aéro')}</span></div>`;
  return { KINDS, STATUS, STYLES, uid8, norm, fmtD, fmtLong, range, fmtH, past, from, slots, slotLabel, sold, left, qrText, parseQr, qrSvg, qrCanvas, ticketPng, visual, esc, isD, isT };
})();
