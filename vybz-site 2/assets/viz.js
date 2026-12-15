/* VYBZ - analyse d'un extrait audio pour le lecteur de l'accueil.
   Calcule, dans le navigateur, la forme d'onde (barre de lecture) et le spectre image par image
   (barres de son sur la cover). Le son lui-même n'est jamais modifié ni rerouté : en cas d'échec,
   le lecteur fonctionne quand même, avec une animation générique. */
(function(){
  const SR=22050, N=1024;

  const decode=async blob=>{
    const AC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
    if(!AC) throw new Error('webaudio');
    const ab=await blob.arrayBuffer(), ctx=new AC(1,2,SR);
    return new Promise((res,rej)=>{ try{ const p=ctx.decodeAudioData(ab,res,rej); if(p&&p.then) p.then(res,rej); }catch(e){ rej(e); } });
  };

  const mono=buf=>{
    const n=buf.length, c=buf.numberOfChannels, x=new Float32Array(n);
    for(let k=0;k<c;k++){ const d=buf.getChannelData(k); for(let i=0;i<n;i++) x[i]+=d[i]; }
    if(c>1) for(let i=0;i<n;i++) x[i]/=c;
    return x;
  };

  /* Forme d'onde : n valeurs de 8 à 100. Le contraste est étiré pour que les mix très compressés
     gardent du relief (les creux et les montées restent lisibles). */
  const peaksOf=(x,n)=>{
    const r=new Float32Array(n), seg=x.length/n; let mx=0, mn=Infinity;
    for(let i=0;i<n;i++){
      const a=Math.floor(i*seg), b=Math.max(a+1,Math.floor((i+1)*seg)), st=Math.max(1,Math.floor((b-a)/2000));
      let s=0, c=0; for(let j=a;j<b&&j<x.length;j+=st){ s+=x[j]*x[j]; c++; }
      r[i]=c?Math.sqrt(s/c):0; if(r[i]>mx) mx=r[i]; if(r[i]<mn) mn=r[i];
    }
    if(mx<1e-5) return Array.from({length:n},()=>14);
    const span=mx-mn;
    return Array.from(r,v=>{ const k=span<mx*.02 ? .7 : .45*(v/mx)+.55*((v-mn)/span); return Math.round(8+92*Math.pow(k,1.15)); });
  };

  const makeFFT=()=>{
    const bits=Math.log2(N), rev=new Uint16Array(N), co=new Float32Array(N/2), si=new Float32Array(N/2);
    for(let i=0;i<N;i++){ let r=0; for(let b=0;b<bits;b++) r|=((i>>b)&1)<<(bits-1-b); rev[i]=r; }
    for(let i=0;i<N/2;i++){ co[i]=Math.cos(2*Math.PI*i/N); si[i]=Math.sin(2*Math.PI*i/N); }
    return (re,im)=>{
      for(let i=0;i<N;i++){ const r=rev[i]; if(r>i){ let t=re[i]; re[i]=re[r]; re[r]=t; t=im[i]; im[i]=im[r]; im[r]=t; } }
      for(let s=2;s<=N;s<<=1){ const h=s>>1, st=N/s;
        for(let i=0;i<N;i+=s) for(let j=0,k=0;j<h;j++,k+=st){
          const a=i+j, b=a+h, tr=re[b]*co[k]+im[b]*si[k], ti=im[b]*co[k]-re[b]*si[k];
          re[b]=re[a]-tr; im[b]=im[a]-ti; re[a]+=tr; im[a]+=ti; } }
    };
  };

  /* Spectre : pour chaque image (fps par seconde), le niveau de `bands` bandes de fréquences, des graves aux aigus. */
  const spectrum=async(x,sr,bands,fps)=>{
    const hop=sr/fps, n=Math.max(1,Math.ceil(x.length/hop)), fft=makeFFT();
    const win=new Float32Array(N); for(let i=0;i<N;i++) win[i]=.5-.5*Math.cos(2*Math.PI*i/(N-1));
    const fmin=45, fmax=Math.min(9000,sr*.45), lo=new Uint16Array(bands), hi=new Uint16Array(bands);
    for(let b=0;b<bands;b++){
      const a=Math.round(fmin*Math.pow(fmax/fmin,b/bands)*N/sr), z=Math.round(fmin*Math.pow(fmax/fmin,(b+1)/bands)*N/sr);
      lo[b]=Math.max(1,b?Math.max(a,hi[b-1]):a); hi[b]=Math.max(lo[b]+1,z);
    }
    const db=new Float32Array(n*bands), re=new Float32Array(N), im=new Float32Array(N);
    for(let f=0;f<n;f++){
      const s0=Math.round(f*hop)-N/2;
      for(let i=0;i<N;i++){ const j=s0+i; re[i]=j>=0&&j<x.length?x[j]*win[i]:0; im[i]=0; }
      fft(re,im);
      for(let b=0;b<bands;b++){
        let m=0; for(let k=lo[b];k<hi[b]&&k<N/2;k++){ const p=re[k]*re[k]+im[k]*im[k]; if(p>m) m=p; }
        db[f*bands+b]=10*Math.log10(m*16/(N*N)+1e-12)+2.5*Math.log2((lo[b]+hi[b])/2/lo[0]);
      }
      if(f%400===399) await new Promise(r=>setTimeout(r,0));
    }
    /* Normalisation par bande (chaque barre vit), sans amplifier les bandes quasi muettes. */
    const pct=(arr,q)=>{ const s=Float32Array.from(arr).sort(); return s[Math.min(s.length-1,Math.floor(q*s.length))]; };
    const g98=pct(db,.98), RANGE=36, data=new Uint8Array(n*bands), bass=new Uint8Array(n), col=new Float32Array(n);
    for(let b=0;b<bands;b++){
      for(let f=0;f<n;f++) col[f]=db[f*bands+b];
      const ref=Math.max(pct(col,.98),g98-20);
      for(let f=0;f<n;f++){ const v=Math.min(1,Math.max(0,(col[f]-(ref-RANGE))/RANGE)); data[f*bands+b]=Math.round(255*Math.pow(v,1.7)); }
    }
    const nb=Math.min(3,bands);
    for(let f=0;f<n;f++){ let s=0; for(let b=0;b<nb;b++) s+=data[f*bands+b]; bass[f]=Math.round(s/nb); }
    return {n,data,bass};
  };

  VYBZ.audio={
    /* blob : fichier ou Blob audio. Renvoie {peaks, dur, fps, nb, n, data, bass} ; n vaut 0 si le spectre n'a pas été calculé. */
    async analyse(blob,{bands=16,fps=30,peaks=60,spectrumMax=5*1048576}={}){
      const buf=await decode(blob), x=mono(buf);
      const out={peaks:peaksOf(x,peaks),dur:buf.duration,fps,nb:bands,n:0,data:null,bass:null};
      if(bands&&blob.size<=spectrumMax) Object.assign(out,await spectrum(x,buf.sampleRate,bands,fps));
      return out;
    }
  };
})();
