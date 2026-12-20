const CACHE='tmryd-answers-v2';
const ASSETS=[
 "./",
 "./index.html",
 "./style.css",
 "./manifest.webmanifest",
 "./icon-192.png",
 "./icon-512.png",
 "./icon-maskable-512.png",
 "./apple-touch-icon.png",
 "./lec/ms-preoperative.html",
 "./lec/ms-intra-post.html",
 "./lec/ms-complications.html",
 "./lec/ms-git.html",
 "./lec/ms-cirrhosis.html",
 "./lec/ms-copd.html",
 "./lec/ms-pneumonia.html",
 "./lec/ms-asthma.html",
 "./lec/ms-ihd.html",
 "./lec/ms-htn.html",
 "./lec/ms-hf.html",
 "./lec/chronic-inflammation-repair.html",
 "./lec/tuberculosis.html",
 "./lec/chronic-inflammation-bilharziasis.html",
 "./lec/non-neoplastic-growth-disorders.html",
 "./lec/neoplasia-i.html",
 "./lec/neoplasia-ii.html",
 "./lec/pre-analytical-quality.html",
 "./assets/2K77IUV6.woff2",
 "./assets/4GYMGKZM.woff2",
 "./assets/4HODS7LT.woff2",
 "./assets/5LQDONK7.woff2",
 "./assets/7B2WXXLV.woff2",
 "./assets/7KSL63JY.woff2",
 "./assets/AAIACC75.woff2",
 "./assets/AKNHXKWU.woff2",
 "./assets/DGZFXEHW.woff2",
 "./assets/ETUA542I.woff2",
 "./assets/FDC6VRGD.woff2",
 "./assets/FXQDC2BB.woff2",
 "./assets/HDFIX7LY.woff2",
 "./assets/HM5VVFOZ.woff2",
 "./assets/HRECMCAM.woff2",
 "./assets/HXTRD7MG.woff2",
 "./assets/JDN6M2QH.woff2",
 "./assets/KOSZSPED.woff2",
 "./assets/LQGKXFL7.woff2",
 "./assets/LS4CIPTS.woff2",
 "./assets/OBKC6A47.woff2",
 "./assets/P3H7OBGL.woff2",
 "./assets/PNVBXMWU.woff2",
 "./assets/R4TZYXNB.woff2",
 "./assets/RQQHSUAI.woff2",
 "./assets/THJWKVV7.woff2",
 "./assets/V6CVHTRX.woff2",
 "./assets/W2AG3YJR.woff2",
 "./assets/XJDTNQZ3.woff2",
 "./assets/XUUOQ5DA.woff2",
 "./assets/YGWWPE3O.woff2",
 "./assets/ZJNBCCQT.woff2"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>{
    if(hit)return hit;
    return fetch(req).then(res=>{
      if(res&&res.status===200&&res.type==='basic'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}
      return res;
    }).catch(()=>caches.match('./index.html'));
  }));
});
