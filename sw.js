// Wersję podbij przy każdej aktualizacji gry, żeby tablet pobrał nowe pliki.
const CACHE='puzzle-v6';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png',
  'img/zamek.jpg','img/ogrody.jpg','img/wierzba.jpg','img/ciezarowka.jpg','img/sol.jpg','img/niedzica.jpg','img/traktor.jpg','img/mlyn.jpg','img/gdansk.jpg','img/bacowka.jpg','img/lesniczowka.jpg','img/przebisniegi.jpg','img/motyl.jpg','img/obraz-chrystus.jpg','img/ptaki.jpg','img/morskie-oko.jpg','img/pociag.jpg','img/samochod.jpg','img/jezioro-lodka.jpg','img/latarnia-morska.jpg','img/chata-bociany.jpg','img/pasieka.jpg','img/spizarnia.jpg','img/grzyby.jpg','img/wedkarstwo.jpg','img/junak.jpg','img/kolejka.jpg','img/pchli-targ.jpg','img/gabinet-szachy.jpg','img/gramofon.jpg','img/las-zwierzeta.jpg','img/warsztat.jpg','img/zegarmistrz.jpg','img/kordonek.jpg','img/dworzec-lesny.jpg','img/miasteczko-balony.jpg','img/dwuplatowiec.jpg','img/rafa-zolw.jpg','img/piekarnia.jpg','img/targ-rynek.jpg','img/dzialka.jpg','img/sad-jablka.jpg','img/straz-pozarna.jpg','img/stacja-roztoka.jpg','img/gabinet-morski.jpg','img/kuznia.jpg','img/targ-kwiatowy.jpg','img/chata-zima.jpg','img/port-rybacki.jpg','img/biblioteka.jpg','img/dynie-jesien.jpg','img/oranzeria.jpg','img/pracownia-witrazy.jpg','img/gabinet-podroznika.jpg','img/tramwaj-jesien.jpg','img/mineraly.jpg','img/zielarnia.jpg','img/szkutnik.jpg','img/kuchnia-babci.jpg','img/zabawki.jpg','img/pasieka-wiosna.jpg','img/jarmark-swiateczny.jpg','img/strych.jpg','img/flisacy.jpg','img/pasmanteria.jpg','img/krokusy.jpg','img/fotograf.jpg','img/przystan-jesien.jpg','img/introligator.jpg','img/wenecja.jpg','img/garncarz.jpg','img/kawiarnia-ciasto.jpg','img/szewc.jpg','img/port-zachod.jpg','img/ptaki-atlas.jpg','img/szklarnia-pomidory.jpg','img/balony.jpg','img/sklep-przyprawy.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
