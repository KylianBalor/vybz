/* VYBZ : langue du site (choisie à l'inscription ou dans l'espace perso, gardée sur l'appareil) */
(function(){
  const LANGS=[['fr','Français'],['en','English'],['es','Español'],['de','Deutsch'],['it','Italiano'],['pl','Polski'],['uk','Українська'],['tr','Türkçe'],['ar','العربية'],['ja','日本語']];
  let L='fr'; try{ L=localStorage.getItem('vybz-lang')||'fr'; }catch{}
  if(!LANGS.some(x=>x[0]===L)) L='fr';
  window.VYBZ_LANGS=LANGS; window.VYBZ_LANG=L;
  const h=document.documentElement; h.lang=L; h.dir=L==='ar'?'rtl':'ltr';
  if(L!=='fr'){ h.classList.add('i18n-wait'); setTimeout(()=>h.classList.remove('i18n-wait'),2500);
    const me=document.currentScript, s=document.createElement('script'); s.src=new URL('i18n.js'+((me&&me.src.split('?')[1])?'?'+me.src.split('?')[1]:''),me?me.src:location.href).href; document.head.appendChild(s); }
})();
