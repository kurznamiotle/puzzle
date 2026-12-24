// Przy każdej aktualizacji gry podbij numer wersji. Obrazki trzymane są w osobnej
// pamięci i pobierane są tylko te, których tablet jeszcze nie ma.
const CACHE='puzzle-v7';
const IMG='puzzle-img';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png'];
const IMAGES=['img/zamek.jpg','img/ogrody.jpg','img/wierzba.jpg','img/ciezarowka.jpg','img/sol.jpg','img/niedzica.jpg','img/traktor.jpg','img/mlyn.jpg','img/gdansk.jpg','img/bacowka.jpg','img/lesniczowka.jpg','img/przebisniegi.jpg','img/motyl.jpg','img/obraz-chrystus.jpg','img/ptaki.jpg','img/morskie-oko.jpg','img/pociag.jpg','img/samochod.jpg','img/jezioro-lodka.jpg','img/latarnia-morska.jpg','img/chata-bociany.jpg','img/pasieka.jpg','img/spizarnia.jpg','img/grzyby.jpg','img/wedkarstwo.jpg','img/junak.jpg','img/kolejka.jpg','img/pchli-targ.jpg','img/gabinet-szachy.jpg','img/gramofon.jpg','img/las-zwierzeta.jpg','img/warsztat.jpg','img/zegarmistrz.jpg','img/kordonek.jpg','img/dworzec-lesny.jpg','img/miasteczko-balony.jpg','img/dwuplatowiec.jpg','img/rafa-zolw.jpg','img/piekarnia.jpg','img/targ-rynek.jpg','img/dzialka.jpg','img/sad-jablka.jpg','img/straz-pozarna.jpg','img/stacja-roztoka.jpg','img/gabinet-morski.jpg','img/kuznia.jpg','img/targ-kwiatowy.jpg','img/chata-zima.jpg','img/port-rybacki.jpg','img/biblioteka.jpg','img/dynie-jesien.jpg','img/oranzeria.jpg','img/pracownia-witrazy.jpg','img/gabinet-podroznika.jpg','img/tramwaj-jesien.jpg','img/mineraly.jpg','img/zielarnia.jpg','img/szkutnik.jpg','img/kuchnia-babci.jpg','img/zabawki.jpg','img/pasieka-wiosna.jpg','img/jarmark-swiateczny.jpg','img/strych.jpg','img/flisacy.jpg','img/pasmanteria.jpg','img/krokusy.jpg','img/fotograf.jpg','img/przystan-jesien.jpg','img/introligator.jpg','img/wenecja.jpg','img/garncarz.jpg','img/kawiarnia-ciasto.jpg','img/szewc.jpg','img/port-zachod.jpg','img/ptaki-atlas.jpg','img/szklarnia-pomidory.jpg','img/balony.jpg','img/sklep-przyprawy.jpg','img/kanaly-miasteczko.jpg','img/piekarnia-zwierzat.jpg','img/latajace-wyspy.jpg','img/szklarnia-zielarki.jpg','img/lodowisko-zima.jpg','img/bednarz.jpg','img/malbork-jesien.jpg','img/lutnik.jpg','img/kwiaciarnia-wiosna.jpg','img/wagon-restauracyjny.jpg','img/festyn-lesny.jpg','img/port-foki.jpg','img/warsztat-krasnali.jpg','img/stacja-zalesie.jpg','img/targ-na-drzewach.jpg','img/przedzial-pociagu.jpg','img/warsztat-syreny.jpg','img/bacowka-oscypki.jpg','img/tlocznia-jablek.jpg','img/sklep-wiejski.jpg'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  await (await caches.open(CACHE)).addAll(CORE);
  const ic=await caches.open(IMG);
  for(const u of IMAGES){if(!(await ic.match(u))){try{await ic.add(u)}catch(_){}}}
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    if(res&&res.ok&&new URL(e.request.url).pathname.includes('/img/')){const copy=res.clone();caches.open(IMG).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
