/* VYBZ : base de données Supabase pour le site hébergé (Vercel).
   Dans la preview Claude, window.claude existe déjà : ce fichier ne fait rien.
   Ailleurs, il fournit window.claude.use('db' | 'user' | 'assets' | 'downloads') au-dessus de Supabase,
   avec la même forme que la base de la preview (collection/doc, get/set/delete, onSnapshot). */
(function(){
  if (window.claude) return;
  if (/claude|localhost|127\.0\.0\.1/.test(location.hostname) || location.protocol === 'file:') return;
  const SB_URL = 'https://ofvkuazvtkvbbqvjgkju.supabase.co';
  const SB_KEY = 'sb_publishable_R36LlHpiz0CHIHrBCEDjYQ_HnB2tYJo';
  const BUCKET = 'assets';
  const here = (document.currentScript && document.currentScript.src) || location.href;
  /* Lien reçu par e-mail (mot de passe oublié) : jetons dans l'adresse. On les garde puis on les retire de l'adresse tout de suite. */
  const H0 = /access_token=/.test(location.hash) ? new URLSearchParams(location.hash.slice(1)) : null;
  /* Lien de l'e-mail au format token_hash (?token_hash=…&type=recovery) : vérifié ici, pas par un simple clic, pour résister aux antivirus et au suivi des liens */
  const Q0 = new URLSearchParams(location.search), TH = Q0.get('token_hash') ? { token_hash: Q0.get('token_hash'), type: Q0.get('type') || 'recovery' } : null;
  if (TH) { try { if (TH.type === 'recovery') sessionStorage.setItem('vybz-recov', '1'); Q0.delete('token_hash'); Q0.delete('type'); const q = Q0.toString(); history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch (e) {} }
  if (!H0 && /error_code=/.test(location.hash)) { try { sessionStorage.setItem('vybz-recov-err', '1'); history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }
  if (H0) { try { if (H0.get('type') === 'recovery') sessionStorage.setItem('vybz-recov', '1'); } catch (e) {} try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }
  let clientP = null;
  const client = () => clientP || (clientP = new Promise((ok, ko) => {
    const done = async () => { try { const c = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'vybz-sb', detectSessionInUrl: false } });
      if (H0 && H0.get('access_token') && H0.get('refresh_token')) { try { await c.auth.setSession({ access_token: H0.get('access_token'), refresh_token: H0.get('refresh_token') }); } catch (e) {} }
      if (TH) { try { const { error } = await c.auth.verifyOtp(TH); if (error) throw error; } catch (e) { try { sessionStorage.removeItem('vybz-recov'); sessionStorage.setItem('vybz-recov-err', '1'); } catch (x) {} } }
      ok(c); } catch (e) { ko(e); } };
    if (window.supabase && window.supabase.createClient) return done();
    const s = document.createElement('script'); s.src = new URL('supabase.js', here).href; s.onload = done; s.onerror = () => { clientP = null; ko(new Error('supabase')); };
    document.head.appendChild(s);
  }));

  const clean = p => String(p).split('/').filter(Boolean).join('/');
  const clone = v => v == null ? v : JSON.parse(JSON.stringify(v));
  const rid = () => { const b = crypto.getRandomValues(new Uint8Array(10)); return [...b].map(x => x.toString(36).padStart(2, '0')).join('').slice(0, 20); };

  /* Temps réel : un seul canal, chaque écoute est relancée quand un document qui la concerne change */
  const listeners = new Set(); let chan = null;
  async function ensureChannel(){ if (chan) return; const sb = await client(); if (chan) return;
    chan = sb.channel('vybz-docs').on('postgres_changes', { event: '*', schema: 'public', table: 'docs' }, pl => {
      const p = (pl.new && pl.new.path) || (pl.old && pl.old.path) || ''; const par = p.split('/').slice(0, -1).join('/');
      listeners.forEach(l => { if (!p || l.match(p, par)) l.kick(); });
    }).subscribe(); }
  function listen(match, load, cb, err){ let alive = true, t = null, busy = false, again = false;
    const run = async () => { if (busy) { again = true; return; } busy = true;
      try { const v = await load(); if (alive) cb(v); } catch (e) { if (alive && typeof err === 'function') err(e); }
      busy = false; if (again && alive) { again = false; run(); } };
    const l = { match, kick: () => { clearTimeout(t); t = setTimeout(run, 120); } };
    listeners.add(l); run(); ensureChannel().catch(() => {});
    return () => { alive = false; clearTimeout(t); listeners.delete(l); }; }
  /* Après connexion ou déconnexion, toutes les écoutes se rechargent */
  const kickAll = () => listeners.forEach(l => l.kick());

  const docSnap = (path, row) => { const id = path.split('/').pop(); const d = row ? row.data : undefined;
    return { id, exists: !!row, data: () => clone(d), get: k => d ? clone(d[k]) : undefined, ref: docRef(path) }; };
  const qSnap = rows => { const docs = rows.map(r => docSnap(r.path, r)); return { docs, empty: !docs.length, size: docs.length, forEach: f => docs.forEach(f) }; };
  async function getDoc(path){ const sb = await client(); const { data, error } = await sb.from('docs').select('path,data').eq('path', path).maybeSingle(); if (error) throw error; return docSnap(path, data); }
  async function getColl(path){ const sb = await client(); let all = [], from = 0;
    for(;;){ const { data, error } = await sb.from('docs').select('path,data').eq('parent', path).order('path').range(from, from + 999); if (error) throw error; all = all.concat(data || []); if (!data || data.length < 1000) break; from += 1000; }
    return all; }
  async function setDoc(path, value, opts){ const sb = await client(); let v = clone(value) || {};
    if (opts && opts.merge) { const cur = await getDoc(path); if (cur.exists) v = { ...cur.data(), ...v }; }
    const segs = path.split('/'); const { error } = await sb.from('docs').upsert({ path, parent: segs.slice(0, -1).join('/'), id: segs[segs.length - 1], data: v, updated_at: new Date().toISOString() });
    if (error) throw error; kickPath(path); }
  async function delDoc(path){ const sb = await client(); const { error } = await sb.from('docs').delete().eq('path', path); if (error) throw error; kickPath(path); }
  const kickPath = p => { const par = p.split('/').slice(0, -1).join('/'); listeners.forEach(l => { if (l.match(p, par)) l.kick(); }); };

  function docRef(p){ const path = clean(p);
    return { id: path.split('/').pop(), path,
      get: () => getDoc(path),
      set: (v, o) => setDoc(path, v, o),
      update: v => setDoc(path, v, { merge: true }),
      delete: () => delDoc(path),
      collection: sub => collRef(path + '/' + clean(sub)),
      onSnapshot: (cb, err) => listen((q) => q === path, () => getDoc(path), cb, err) }; }
  function collRef(p, mods){ const path = clean(p); const M = mods || [];
    const apply = rows => { let r = rows; for (const m of M) r = m(r); return r; };
    const val = (row, k) => k === '__name__' ? row.path.split('/').pop() : (row.data || {})[k];
    const ops = { '==': (a, b) => a === b, '!=': (a, b) => a !== b, '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b,
      'in': (a, b) => Array.isArray(b) && b.includes(a), 'array-contains': (a, b) => Array.isArray(a) && a.includes(b) };
    return { id: path.split('/').pop(), path,
      doc: id => docRef(path + '/' + (id == null ? rid() : clean(id))),
      add: async v => { const r = docRef(path + '/' + rid()); await r.set(v); return r; },
      where: (k, op, v) => collRef(path, [...M, rows => rows.filter(r => (ops[op] || ops['=='])(val(r, k), v))]),
      orderBy: (k, dir) => collRef(path, [...M, rows => [...rows].sort((a, b) => { const x = val(a, k), y = val(b, k); const c = x < y ? -1 : x > y ? 1 : 0; return dir === 'desc' ? -c : c; })]),
      limit: n => collRef(path, [...M, rows => rows.slice(0, n)]),
      get: async () => qSnap(apply(await getColl(path))),
      onSnapshot: (cb, err) => listen((q, par) => par === path, async () => qSnap(apply(await getColl(path))), cb, err) }; }

  /* Tous les documents qui portent ce nom, où qu'ils soient (ex. 'profile' : un par membre). Lisible par l'admin seulement. */
  async function getGroup(id){ const sb = await client(); let all = [], from = 0;
    for(;;){ const { data, error } = await sb.from('docs').select('path,data').eq('id', id).order('path').range(from, from + 999); if (error) throw error; all = all.concat(data || []); if (!data || data.length < 1000) break; from += 1000; }
    return all; }
  const db = { collection: p => collRef(p), doc: p => docRef(p), collectionGroup: id => ({ get: async () => qSnap(await getGroup(clean(id))) }) };

  /* Compte : Supabase Auth (e-mail + mot de passe) */
  async function session(){ const sb = await client(); const { data } = await sb.auth.getSession(); return data && data.session; }
  let adminP = null;
  const isAdmin = async () => { const s = await session(); if (!s) return false; return adminP || (adminP = (async () => { const sb = await client(); const { data, error } = await sb.rpc('is_admin'); const ok = !error && data === true; if (!ok) setTimeout(() => { adminP = null; }, 0); return ok; })()); };
  const user = {
    id: async () => { const s = await session(); return s ? s.user.id : null; },
    me: async () => { const s = await session(); if (!s) return null; const m = s.user.user_metadata || {}; return { id: s.user.id, email: s.user.email, name: m.name || '' }; },
    canEdit: () => isAdmin(),
    isOwner: () => isAdmin()
  };
  const auth = {
    signIn: async (email, password) => { const sb = await client(); const { data, error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; adminP = null; kickAll(); return data.user; },
    signUp: async (email, password, meta) => { const sb = await client(); const { data, error } = await sb.auth.signUp({ email, password, options: { data: meta || {} } }); if (error) throw error;
      if (!data.session) throw Object.assign(new Error('confirm'), { code: 'confirm' }); adminP = null; kickAll(); return data.user; },
    signOut: async () => { const sb = await client(); try { await sb.auth.signOut(); } catch (e) {} try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {} adminP = null; kickAll(); },
    reset: async email => { const sb = await client(); const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/compte.html' }); if (error) throw error; },
    newPassword: async password => { const sb = await client(); const { error } = await sb.auth.updateUser({ password }); if (error) throw error; },
    /* Dépôt sans compte (contact, newsletter) : ajout simple, le visiteur ne peut pas relire */
    post: async (coll, data) => { const sb = await client(); const id = rid(); const { error } = await sb.from('docs').insert({ path: coll + '/' + id, parent: coll, id, data }); if (error) throw error; return id; },
    onRecovery: async fn => { const sb = await client(); sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') fn(); }); },
    /* Version des règles de la base (supabase/schema.sql). 0 = base plus ancienne que cette fonction ; null = inconnu (réseau). */
    schema: async () => { try { const sb = await client(); const { data, error } = await sb.rpc('schema_version'); if (error) return (error.code === 'PGRST202' || /schema_version|not find|404/i.test(String(error.message || '') + String(error.status || ''))) ? 0 : null; return +data || 0; } catch { return null; } },
    sqlUrl: 'https://supabase.com/dashboard/project/' + SB_URL.replace(/^https?:\/\//, '').split('.')[0] + '/sql/new'
  };

  /* Fichiers : stockage Supabase, servis en /_blob/<id> (réécriture Vercel) */
  const assets = {
    upload: async (blob, opts) => { const sb = await client(); const type = (opts && opts.type) || blob.type || 'application/octet-stream';
      const id = crypto.randomUUID ? crypto.randomUUID() : rid();
      const { error } = await sb.storage.from(BUCKET).upload(id, blob, { contentType: type, cacheControl: '31536000', upsert: false }); if (error) throw error;
      return { id, url: '/_blob/' + id }; },
    delete: async id => { const sb = await client(); const { error } = await sb.storage.from(BUCKET).remove([String(id).replace(/^\/_blob\//, '')]); if (error) throw error; },
    url: id => '/_blob/' + id
  };
  const downloads = {
    save: async ({ filename, data }) => { const blob = data instanceof Blob ? data : new Blob([data]); const u = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = u; a.download = filename || 'fichier'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
  };

  const NS = { db, user, assets, downloads };
  window.claude = Object.freeze({ use: async name => { if (!(name in NS)) return null; if (name !== 'downloads') await client(); return NS[name]; }, sb: auth });
})();
