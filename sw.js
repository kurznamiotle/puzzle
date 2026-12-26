// Przy każdej aktualizacji gry podbij numer wersji.
// Instalacja pobiera tylko pliki gry (szybko), a obrazki dociągane są w tle,
// po jednym, i tylko te, których tablet jeszcze nie ma.
const CACHE='puzzle-v13';
const IMG='puzzle-img';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png'];
const IMAGES=['img/dworzec-lesny.jpg','img/miasteczko-balony.jpg','img/dwuplatowiec.jpg','img/rafa-zolw.jpg','img/piekarnia.jpg','img/targ-rynek.jpg','img/dzialka.jpg','img/sad-jablka.jpg','img/straz-pozarna.jpg','img/stacja-roztoka.jpg','img/gabinet-morski.jpg','img/kuznia.jpg','img/targ-kwiatowy.jpg','img/chata-zima.jpg','img/port-rybacki.jpg','img/biblioteka.jpg','img/dynie-jesien.jpg','img/oranzeria.jpg','img/pracownia-witrazy.jpg','img/gabinet-podroznika.jpg','img/tramwaj-jesien.jpg','img/mineraly.jpg','img/zielarnia.jpg','img/szkutnik.jpg','img/kuchnia-babci.jpg','img/zabawki.jpg','img/pasieka-wiosna.jpg','img/jarmark-swiateczny.jpg','img/strych.jpg','img/flisacy.jpg','img/pasmanteria.jpg','img/krokusy.jpg','img/fotograf.jpg','img/przystan-jesien.jpg','img/introligator.jpg','img/wenecja.jpg','img/garncarz.jpg','img/kawiarnia-ciasto.jpg','img/szewc.jpg','img/port-zachod.jpg','img/ptaki-atlas.jpg','img/szklarnia-pomidory.jpg','img/balony.jpg','img/sklep-przyprawy.jpg','img/kanaly-miasteczko.jpg','img/piekarnia-zwierzat.jpg','img/latajace-wyspy.jpg','img/szklarnia-zielarki.jpg','img/lodowisko-zima.jpg','img/bednarz.jpg','img/malbork-jesien.jpg','img/lutnik.jpg','img/kwiaciarnia-wiosna.jpg','img/wagon-restauracyjny.jpg','img/festyn-lesny.jpg','img/port-foki.jpg','img/warsztat-krasnali.jpg','img/stacja-zalesie.jpg','img/targ-na-drzewach.jpg','img/przedzial-pociagu.jpg','img/warsztat-syreny.jpg','img/bacowka-oscypki.jpg','img/tlocznia-jablek.jpg','img/sklep-wiejski.jpg','img/wnetrze-starego-wiatraka.jpg','img/kamienny-most-jesienia.jpg','img/dawna-poczta-i-telegraf.jpg','img/dozynki-na-rynku.jpg','img/pracownia-krawiecka.jpg','img/sredniowieczny-zamek-na-wzgorzu.jpg','img/lesna-pracownia-zegarmistrza.jpg','img/letnie-regaty-przy-latarni.jpg','img/statek-parowy-na-lesnej-rzece.jpg','img/alpejska-wioska-czekolady.jpg','img/ogrod-botaniczny-wiosna.jpg','img/drewniany-kosciol-jesienia.jpg','img/pracownia-dmuchacza-szkla.jpg','img/kolejka-linowa-w-alpach.jpg','img/gabinet-kolekcjonera-map-i-globusow.jpg','img/nocny-jarmark-z-lampionami.jpg','img/plywajaca-szklarnia-na-stawie.jpg','img/nadmorska-stacja-kolejowa.jpg','img/lesna-poczta-w-pniu-drzewa.jpg','img/letni-festyn-wiejski.jpg','img/afrykanska-sawanna-zachod-slonca.jpg','img/japonia-kwitnace-wisnie-noca.jpg','img/retro-diner-route-66.jpg','img/wrak-statku-na-rafie-koralowej.jpg','img/liniowiec-retro-na-oceanie.jpg','img/futurystyczne-zielone-miasto-solarpunk.jpg','img/starozytne-miasto-w-dzungli.jpg','img/podwodne-krolestwo-syren.jpg','img/kraina-smokow-o-zachodzie-slonca.jpg','img/kosmiczna-stacja-i-targ-pod-kopula.jpg','img/marokanski-suk-przypraw.jpg','img/proba-generalna-w-operze.jpg','img/skandynawska-wioska-rybacka-lofoty.jpg','img/wykopaliska-archeologiczne-w-egipcie.jpg','img/pracownia-czekolady-i-pralin.jpg','img/warsztat-steampunkowego-wynalazcy.jpg','img/wiezowe-obserwatorium-astronomiczne.jpg','img/tajemniczy-ogrod-fairytale.jpg','img/szlifiernia-bursztynu.jpg','img/stara-drukarnia-i-zecernia.jpg','img/poranek-w-wiejskiej-stajni.jpg','img/piwnica-winiarska.jpg','img/oranzeria-kaktusow-i-sukulentow.jpg','img/plywajace-miasteczko-kotow-i-myszy.jpg','img/lesna-biblioteka-w-debie.jpg','img/zimowa-kolejka-parowa.jpg','img/wiosenny-piknik-zwierzat.jpg','img/podniebna-wyspa-ze-sterowcami.jpg','img/karnawal-w-wenecji.jpg','img/targ-tkanin-w-indiach.jpg','img/dzien-zmarlych-w-meksyku.jpg','img/muzeum-historii-naturalnej.jpg','img/mosty-wiszace-w-lesie-sekwojowym.jpg','img/piernikowy-zamek-i-slodka-kraina.jpg','img/wioska-pod-grzybami.jpg','img/festiwal-lampionow-w-tajlandii.jpg','img/podniebny-festiwal-latawcow.jpg','img/lewitujace-obserwatorium-maga.jpg'];
const has=(r)=>IMAGES.some(u=>r.url.endsWith('/'+u));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==CACHE&&k!==IMG).map(k=>caches.delete(k)));
  const ic=await caches.open(IMG);for(const r of await ic.keys()){if(!has(r))await ic.delete(r)}
  await self.clients.claim();
})())});
async function precache(){
  const ic=await caches.open(IMG);let got=0,miss=[];
  for(const u of IMAGES){if(!(await ic.match(u)))miss.push(u)}
  const q=miss.slice();
  const work=async()=>{while(q.length){const u=q.shift();try{const r=await fetch(u,{cache:'reload'});if(r.ok){await ic.put(u,r);got++}}catch(_){}}};
  await Promise.all([work(),work(),work()]);
  return {total:IMAGES.length,missing:miss.length,got};
}
self.addEventListener('message',e=>{
  if(e.data==='precache'||e.data==='refresh'){const p=precache().then(res=>{if(e.source)e.source.postMessage({type:'precached',...res})});e.waitUntil(p)}
});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin){return}
  const isPage=req.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/');
  if(isPage){
    e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c))}return res}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(res=>{
    if(res.ok&&url.pathname.includes('/img/')){const c=res.clone();caches.open(IMG).then(x=>x.put(req,c))}
    return res;
  })));
});
