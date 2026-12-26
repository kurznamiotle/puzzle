// Przy każdej aktualizacji gry podbij numer wersji. Obrazki trzymane są w osobnej
// pamięci i pobierane są tylko te, których tablet jeszcze nie ma.
const CACHE='puzzle-v11';
const IMG='puzzle-img';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png'];
const IMAGES=['img/dworzec-lesny.jpg','img/miasteczko-balony.jpg','img/dwuplatowiec.jpg','img/rafa-zolw.jpg','img/piekarnia.jpg','img/targ-rynek.jpg','img/dzialka.jpg','img/sad-jablka.jpg','img/straz-pozarna.jpg','img/stacja-roztoka.jpg','img/gabinet-morski.jpg','img/kuznia.jpg','img/targ-kwiatowy.jpg','img/chata-zima.jpg','img/port-rybacki.jpg','img/biblioteka.jpg','img/dynie-jesien.jpg','img/oranzeria.jpg','img/pracownia-witrazy.jpg','img/gabinet-podroznika.jpg','img/tramwaj-jesien.jpg','img/mineraly.jpg','img/zielarnia.jpg','img/szkutnik.jpg','img/kuchnia-babci.jpg','img/zabawki.jpg','img/pasieka-wiosna.jpg','img/jarmark-swiateczny.jpg','img/strych.jpg','img/flisacy.jpg','img/pasmanteria.jpg','img/krokusy.jpg','img/fotograf.jpg','img/przystan-jesien.jpg','img/introligator.jpg','img/wenecja.jpg','img/garncarz.jpg','img/kawiarnia-ciasto.jpg','img/szewc.jpg','img/port-zachod.jpg','img/ptaki-atlas.jpg','img/szklarnia-pomidory.jpg','img/balony.jpg','img/sklep-przyprawy.jpg','img/kanaly-miasteczko.jpg','img/piekarnia-zwierzat.jpg','img/latajace-wyspy.jpg','img/szklarnia-zielarki.jpg','img/lodowisko-zima.jpg','img/bednarz.jpg','img/malbork-jesien.jpg','img/lutnik.jpg','img/kwiaciarnia-wiosna.jpg','img/wagon-restauracyjny.jpg','img/festyn-lesny.jpg','img/port-foki.jpg','img/warsztat-krasnali.jpg','img/stacja-zalesie.jpg','img/targ-na-drzewach.jpg','img/przedzial-pociagu.jpg','img/warsztat-syreny.jpg','img/bacowka-oscypki.jpg','img/tlocznia-jablek.jpg','img/sklep-wiejski.jpg','img/wnetrze-starego-wiatraka.jpg','img/kamienny-most-jesienia.jpg','img/dawna-poczta-i-telegraf.jpg','img/dozynki-na-rynku.jpg','img/pracownia-krawiecka.jpg','img/sredniowieczny-zamek-na-wzgorzu.jpg','img/lesna-pracownia-zegarmistrza.jpg','img/letnie-regaty-przy-latarni.jpg','img/statek-parowy-na-lesnej-rzece.jpg','img/alpejska-wioska-czekolady.jpg','img/ogrod-botaniczny-wiosna.jpg','img/drewniany-kosciol-jesienia.jpg','img/pracownia-dmuchacza-szkla.jpg','img/kolejka-linowa-w-alpach.jpg','img/gabinet-kolekcjonera-map-i-globusow.jpg','img/nocny-jarmark-z-lampionami.jpg','img/plywajaca-szklarnia-na-stawie.jpg','img/nadmorska-stacja-kolejowa.jpg','img/lesna-poczta-w-pniu-drzewa.jpg','img/letni-festyn-wiejski.jpg','img/afrykanska-sawanna-zachod-slonca.jpg','img/japonia-kwitnace-wisnie-noca.jpg','img/retro-diner-route-66.jpg','img/wrak-statku-na-rafie-koralowej.jpg','img/liniowiec-retro-na-oceanie.jpg','img/futurystyczne-zielone-miasto-solarpunk.jpg','img/starozytne-miasto-w-dzungli.jpg','img/podwodne-krolestwo-syren.jpg','img/kraina-smokow-o-zachodzie-slonca.jpg','img/kosmiczna-stacja-i-targ-pod-kopula.jpg','img/marokanski-suk-przypraw.jpg','img/proba-generalna-w-operze.jpg','img/skandynawska-wioska-rybacka-lofoty.jpg','img/wykopaliska-archeologiczne-w-egipcie.jpg','img/pracownia-czekolady-i-pralin.jpg','img/warsztat-steampunkowego-wynalazcy.jpg','img/wiezowe-obserwatorium-astronomiczne.jpg','img/tajemniczy-ogrod-fairytale.jpg','img/szlifiernia-bursztynu.jpg','img/stara-drukarnia-i-zecernia.jpg','img/poranek-w-wiejskiej-stajni.jpg','img/piwnica-winiarska.jpg','img/oranzeria-kaktusow-i-sukulentow.jpg','img/plywajace-miasteczko-kotow-i-myszy.jpg','img/lesna-biblioteka-w-debie.jpg','img/zimowa-kolejka-parowa.jpg','img/wiosenny-piknik-zwierzat.jpg','img/podniebna-wyspa-ze-sterowcami.jpg'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  await (await caches.open(CACHE)).addAll(CORE);
  const ic=await caches.open(IMG);
  for(const u of IMAGES){if(!(await ic.match(u))){try{await ic.add(u)}catch(_){}}}
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==CACHE&&k!==IMG).map(k=>caches.delete(k)));
  const ic=await caches.open(IMG);
  for(const r of await ic.keys()){if(!IMAGES.some(u=>r.url.endsWith('/'+u)))await ic.delete(r)}
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    if(res&&res.ok&&new URL(e.request.url).pathname.includes('/img/')){const copy=res.clone();caches.open(IMG).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
