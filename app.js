/* Le Pain de Lily — textes, carte et prix en 3 langues (fr, en, th).
   Pour changer un prix : modifier le nombre "p" dans les listes ci-dessous. */
{
const T = {
  fr: {
    "lh.kicker":"Le midi chez Lily","lh.title":"Garnis à la commande, servis tout de suite","lh.c1":"Baguette dès {baguette} ฿","lh.c2":"Panini dès {panini} ฿","lh.c3":"Boisson +{drink} ฿",
    badge:"Boulangerie française · Ao Nang · Krabi · ", marquee:["Croissant","Baguette","Pain au levain","Pain au chocolat","Café","Petit-déjeuner","Sandwichs"], prev:"Précédent", next:"Suivant",
    "icon.baguette":"Baguette","icon.sourdough":"Pain au levain","icon.croissant":"Croissant","icon.cakes":"Gâteaux","icon.coffee":"Café",
    "foot.tag":"Boulangerie française",
    "alt.breakfast":"Petit-déjeuner servi sur une planche : croissant, pain, compote, jus d'orange et espresso, nappe vichy verte",
    "alt.shop":"La devanture du Pain de Lily à Ao Nang : enseigne bleu et rouge, deux transats rayés rouge et blanc",
    "alt.toast":"Tartines de pain au levain à l'avocat, servies avec une salade",
    skip:"Aller au contenu", menu:"Menu",
    "nav.counter":"Le comptoir","nav.breakfast":"Petit-déjeuner","nav.lunch":"Déjeuner","nav.drinks":"Boissons","nav.visit":"Nous trouver",
    "hero.title":"Boulangerie française à Ao Nang",
    "hero.lead":"Croissants, baguettes et pains au levain sortis du four chaque matin. Petit-déjeuner, sandwichs et café jusqu'à {close}.",
    "hero.menu":"Voir la carte","hero.directions":"Itinéraire",
    "hero.f1a":"{days}","hero.f1b":"{open} – {close}","hero.f2b":"{reviews} avis Google","hero.f3b":"le croissant",
    "counter.title":"Le comptoir du jour",
    "counter.side":"À la pièce, sur place ou à emporter. Venez tôt : les croissants partent vite.",
    "bf.title":"Le petit-déjeuner à la française","bf.side":"Chaque formule comprend un café.",
    "bf.upgrade":"Thé, cappuccino ou latte à la place du café : +{upgrade} ฿",
    "lunch.title":"Sandwichs, paninis et tartines","lunch.side":"Sur baguette ou sur pain au levain grillé.",
    "lunch.combo":"En formule","lunch.comboDetail":"frites +{fries} ฿ · boisson +{drink} ฿",
    "drinks.title":"Cafés, smoothies et boissons fraîches","drinks.side":"Le café se boit chaud ou glacé.",
    "visit.title":"Nous trouver","visit.hours":"Horaires","visit.contact":"Contact","visit.phone":"Téléphone",
    "foot.line":"{address}. {daysLong}, {open} – {close}.","foot.photos":"Photos : Le Pain de Lily et ses clients. Sandwichs et paninis : photos d'illustration.",
    "alt.hero1":"Croissants et pains au chocolat dorés dans une caisse en bois, ardoise « croissant 80 bth »",
    "alt.hero2":"Baguettes dans un panier tressé et pains au levain aux graines",
    open:"Ouvert · ferme à {close}", closed:"Fermé · ouvre {d} à {open}", today:"aujourd'hui", tomorrow:"demain",
    closedDay:"Fermé", time:"{open} – {close}", soldOut:"Épuisé aujourd'hui",
    nToday:"Fermé exceptionnellement. Réouverture {d} à {open}.", nOne:"Fermé exceptionnellement {a}.", nMany:"Fermé exceptionnellement du {a} au {b}.",
    short:["dim","lun","mar","mer","jeu","ven","sam"], every:"Tous les jours", range:"Du {a} au {b}",
    days:["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],
    perSlice:"la part", daily:"Prix du jour",
    g:{baguette:"Sandwichs baguette",panini:"Paninis grillés",toast:"Tartines sur pain au levain",salad:"Salades",coffee:"Cafés",soft:"Sodas et eau",smoothie:"Smoothies"},
    gNote:{baguette:"Baguette croustillante, garnie à la commande",panini:"Grillés minute, à la commande",toast:"Servies avec une salade",smoothie:"90 ฿ le verre"},
    hot:"Chaud", cold:"Glacé", spicy:"pimenté"
  },
  en: {
    "lh.kicker":"Lunch at Lily’s","lh.title":"Filled to order, served straight away","lh.c1":"Baguette from {baguette} ฿","lh.c2":"Panini from {panini} ฿","lh.c3":"Drink +{drink} ฿",
    badge:"French bakery · Ao Nang · Krabi · ", marquee:["Croissant","Baguette","Sourdough","Pain au chocolat","Coffee","Breakfast","Sandwiches"], prev:"Previous", next:"Next",
    "icon.baguette":"Baguette","icon.sourdough":"Sourdough","icon.croissant":"Croissant","icon.cakes":"Cakes","icon.coffee":"Coffee",
    "foot.tag":"French bakery",
    "alt.breakfast":"Breakfast on a wooden board: croissant, bread, compote, orange juice and espresso on a green gingham cloth",
    "alt.shop":"The Le Pain de Lily shopfront in Ao Nang: blue and red sign, two red and white striped deckchairs",
    "alt.toast":"Avocado toasts on sourdough, served with a side salad",
    skip:"Skip to content", menu:"Menu",
    "nav.counter":"Bakery","nav.breakfast":"Breakfast","nav.lunch":"Lunch","nav.drinks":"Drinks","nav.visit":"Find us",
    "hero.title":"French bakery in Ao Nang",
    "hero.lead":"Croissants, baguettes and sourdough loaves fresh from the oven every morning. Breakfast, sandwiches and coffee until {close}.",
    "hero.menu":"See the menu","hero.directions":"Get directions",
    "hero.f1a":"{days}","hero.f1b":"{open} – {close}","hero.f2b":"{reviews} Google reviews","hero.f3b":"a croissant",
    "counter.title":"Today at the counter",
    "counter.side":"By the piece, eat in or take away. Come early: the croissants go fast.",
    "bf.title":"A French breakfast","bf.side":"Every set comes with a coffee.",
    "bf.upgrade":"Tea, cappuccino or latte instead of coffee: +{upgrade} ฿",
    "lunch.title":"Sandwiches, paninis and toasts","lunch.side":"On baguette or toasted sourdough.",
    "lunch.combo":"Make it a combo","lunch.comboDetail":"fries +{fries} ฿ · any drink +{drink} ฿",
    "drinks.title":"Coffee, smoothies and cold drinks","drinks.side":"Coffee served hot or iced.",
    "visit.title":"Find us","visit.hours":"Opening hours","visit.contact":"Contact","visit.phone":"Phone",
    "foot.line":"{address}. {daysLong}, {open} – {close}.","foot.photos":"Photos: Le Pain de Lily and its guests. Sandwiches and paninis: illustrative photos.",
    "alt.hero1":"Golden croissants and pains au chocolat in a wooden crate, chalk sign “croissant 80 bth”",
    "alt.hero2":"Baguettes in a woven basket and seeded sourdough loaves",
    open:"Open now · closes at {close}", closed:"Closed · opens {d} at {open}", today:"today", tomorrow:"tomorrow",
    closedDay:"Closed", time:"{open} – {close}", soldOut:"Sold out today",
    nToday:"Exceptionally closed. We reopen {d} at {open}.", nOne:"Exceptionally closed on {a}.", nMany:"Exceptionally closed from {a} to {b}.",
    short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], every:"Every day", range:"{a} to {b}",
    days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    perSlice:"per slice", daily:"Daily price",
    g:{baguette:"Baguette sandwiches",panini:"Grilled paninis",toast:"Toasts on sourdough",salad:"Salads",coffee:"Coffee",soft:"Soft drinks and water",smoothie:"Smoothies"},
    gNote:{baguette:"Crispy baguette, filled to order",panini:"Freshly grilled, made to order",toast:"Served with a side salad",smoothie:"90 ฿ a glass"},
    hot:"Hot", cold:"Iced", spicy:"spicy"
  },
  th: {
    "lh.kicker":"มื้อกลางวันที่ร้านลิลี่","lh.title":"ทำสดตามสั่ง เสิร์ฟทันที","lh.c1":"บาแก็ต เริ่ม {baguette} ฿","lh.c2":"พานินี เริ่ม {panini} ฿","lh.c3":"เครื่องดื่ม +{drink} ฿",
    badge:"เบเกอรี่ฝรั่งเศส · อ่าวนาง · กระบี่ · ", marquee:["ครัวซองต์","บาแก็ต","ซาวร์โดว์","เพน โอ ช็อกโกแลต","กาแฟ","อาหารเช้า","แซนด์วิช"], prev:"ก่อนหน้า", next:"ถัดไป",
    "icon.baguette":"บาแก็ต","icon.sourdough":"ซาวร์โดว์","icon.croissant":"ครัวซองต์","icon.cakes":"เค้ก","icon.coffee":"กาแฟ",
    "foot.tag":"เบเกอรี่ฝรั่งเศส",
    "alt.breakfast":"อาหารเช้าบนเขียงไม้: ครัวซองต์ ขนมปัง ผลไม้กวน น้ำส้ม และเอสเพรสโซ บนผ้าปูโต๊ะลายตารางสีเขียว",
    "alt.shop":"หน้าร้าน Le Pain de Lily ที่อ่าวนาง ป้ายสีน้ำเงินแดง และเก้าอี้ผ้าใบลายทางแดงขาวสองตัว",
    "alt.toast":"ขนมปังซาวร์โดว์ปิ้งหน้าอะโวคาโด เสิร์ฟพร้อมสลัด",
    skip:"ข้ามไปยังเนื้อหา", menu:"เมนู",
    "nav.counter":"เบเกอรี่","nav.breakfast":"อาหารเช้า","nav.lunch":"อาหารกลางวัน","nav.drinks":"เครื่องดื่ม","nav.visit":"ที่ตั้งร้าน",
    "hero.title":"ร้านเบเกอรี่ฝรั่งเศสในอ่าวนาง",
    "hero.lead":"ครัวซองต์ บาแก็ต และขนมปังซาวร์โดว์อบสดใหม่ทุกเช้า พร้อมอาหารเช้า แซนด์วิช และกาแฟ ถึง {close} น.",
    "hero.menu":"ดูเมนู","hero.directions":"เส้นทางไปร้าน",
    "hero.f1a":"{days}","hero.f1b":"{open} – {close} น.","hero.f2b":"{reviews} รีวิวใน Google","hero.f3b":"ครัวซองต์",
    "counter.title":"หน้าร้านวันนี้",
    "counter.side":"ขายเป็นชิ้น ทานที่ร้านหรือซื้อกลับบ้าน มาเช้าหน่อยนะ ครัวซองต์หมดไว",
    "bf.title":"อาหารเช้าสไตล์ฝรั่งเศส","bf.side":"ทุกชุดมีกาแฟ 1 แก้ว",
    "bf.upgrade":"เปลี่ยนเป็นชา คาปูชิโน่ หรือลาเต้ +{upgrade} บาท",
    "lunch.title":"แซนด์วิช พานินี และขนมปังปิ้งหน้าต่างๆ","lunch.side":"บนบาแก็ต หรือขนมปังซาวร์โดว์ปิ้ง",
    "lunch.combo":"สั่งเป็นชุด","lunch.comboDetail":"เฟรนช์ฟรายส์ +{fries} บาท · เครื่องดื่ม +{drink} บาท",
    "drinks.title":"กาแฟ สมูทตี้ และเครื่องดื่มเย็น","drinks.side":"กาแฟมีทั้งร้อนและเย็น",
    "visit.title":"ที่ตั้งร้าน","visit.hours":"เวลาเปิด–ปิด","visit.contact":"ติดต่อ","visit.phone":"โทรศัพท์",
    "foot.line":"{address} เปิด{daysLong} {open} – {close} น.","foot.photos":"ภาพถ่าย: Le Pain de Lily และลูกค้า ภาพแซนด์วิชและพานินีใช้เพื่อประกอบเท่านั้น",
    "alt.hero1":"ครัวซองต์และเพน โอ ช็อกโกแลตในกล่องไม้ ป้าย “croissant 80 bth”",
    "alt.hero2":"บาแก็ตในตะกร้าสาน และขนมปังซาวร์โดว์โรยธัญพืช",
    open:"เปิดอยู่ · ปิด {close} น.", closed:"ปิดอยู่ · เปิด{d} {open} น.", today:"วันนี้", tomorrow:"พรุ่งนี้",
    closedDay:"ปิด", time:"{open} – {close} น.", soldOut:"วันนี้หมดแล้ว",
    nToday:"ร้านปิดเป็นกรณีพิเศษ เปิดอีกครั้ง{d} เวลา {open} น.", nOne:"ร้านปิดเป็นกรณีพิเศษ{a}", nMany:"ร้านปิดเป็นกรณีพิเศษ ตั้งแต่{a} ถึง{b}",
    short:["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"], every:"ทุกวัน", range:"{a} – {b}",
    days:["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"],
    perSlice:"ต่อชิ้น", daily:"ราคาตามวัน",
    g:{baguette:"แซนด์วิชบาแก็ต",panini:"พานินีย่าง",toast:"ขนมปังซาวร์โดว์ปิ้ง",salad:"สลัด",coffee:"กาแฟ",soft:"น้ำอัดลมและน้ำดื่ม",smoothie:"สมูทตี้"},
    gNote:{baguette:"บาแก็ตกรอบ ทำสดใหม่ตามสั่ง",panini:"ย่างสดใหม่ ทำตามสั่ง",toast:"เสิร์ฟพร้อมสลัด",smoothie:"แก้วละ 90 บาท"},
    hot:"ร้อน", cold:"เย็น", spicy:"เผ็ด"
  }
};

let {GOODS, BREAKFAST, LUNCH, COFFEE, SOFT, SMOOTHIES, OPEN, EXTRAS, GOOGLE, PHOTOS, CONTACT} = window.LILY;
let CLOSURES = []; // fermetures exceptionnelles : [{from:"2026-12-24", to:"2026-12-26"}], jours compris

/* Heure écrite dans la langue : 8.5 -> « 8 h 30 », « 8:30 », « 08:30 » */
function hour(h){
  const H = Math.floor(h) % 24, m = Math.round((h % 1) * 60), mm = String(m).padStart(2, "0");
  return lang === "fr" ? `${H} h${m ? " " + mm : ""}` : `${lang === "th" ? String(H).padStart(2, "0") : H}:${mm}`;
}
/* Jours d'ouverture en clair : « Lun – sam », « Du lundi au samedi », « Lun, mer – ven » */
function dayText(long){
  const t = T[lang], names = long ? t.days : t.short, days = [1,2,3,4,5,6,0].filter(d => OPEN.days.includes(d));
  if (!days.length) return t.closedDay;
  if (days.length === 7) return t.every;
  const pos = d => (d + 6) % 7, runs = [];
  days.forEach(d => { const r = runs[runs.length - 1]; r && pos(d) === pos(r[r.length - 1]) + 1 ? r.push(d) : runs.push([d]); });
  const txt = runs.map(r => r.length < 3 ? r.map(d => names[d]).join(", ")
    : long ? t.range.replace("{a}", names[r[0]]).replace("{b}", names[r[r.length - 1]])
    : `${names[r[0]]} – ${names[r[r.length - 1]]}`).join(", ");
  return cap(runs.length > 1 && long && lang === "fr" ? txt.replace(/, Du /g, ", du ") : txt);
}
/* Remplit les textes à trous depuis la carte et les réglages : {baguette} = prix le plus bas de la rubrique, {open}, {close}, {days}, {drink}… */
const fill = v => v.replace(/\{(\w+)\}/g, (all, k) => {
  if (k === "open") return hour(OPEN.from);
  if (k === "close") return hour(OPEN.to);
  if (k === "days") return dayText(false);
  if (k === "daysLong") return dayText(true);
  if (k === "reviews") return GOOGLE.reviews;
  if (k === "address") return lang === "th" && CONTACT.address === window.LILY.CONTACT.address ? "342 หมู่ 2 อ่าวนาง กระบี่" : CONTACT.address;
  if (k in EXTRAS) return EXTRAS[k];
  const g = LUNCH.find(x => x.g === k);
  if (k !== "baguette" && k !== "panini") return all;
  const ps = (g?.items || []).map(i => i.p).filter(p => p > 0);
  return ps.length ? Math.min(...ps) : "–";
});


const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = s => document.querySelector(s);
let lang = "fr";

function price(p){ if (p == null || p === "") return ""; return lang === "th" ? `${p} บาท` : `${p} ฿`; }
/* Une photo : nom court (« croissant ») = fichier du site ; sinon chemin ou adresse complète (photo envoyée dans l'admin) */
function pic(x){ x = String(x || ""); return /[/.]/.test(x) ? x : `photos/${x}.jpg`; }
/* Petite photo facultative à gauche d'une ligne de la carte */
const thumb = (img, name) => img ? `<img class="thumb" src="${esc(pic(img))}" alt="${esc(name)}" width="176" height="176" loading="lazy">` : "";
const withImg = img => img ? " has-img" : "";
/* « Épuisé aujourd'hui » : ne vaut que pour la date du jour à Krabi, tout revient en vente le lendemain */
const isOut = it => !!it.out && it.out === krabiNow().ymd;
const outCls = it => isOut(it) ? " is-out" : "";
const outTag = it => isOut(it) ? ` <span class="out">${esc(T[lang].soldOut)}</span>` : "";
function money(s){ return lang === "th" ? s.replace(/(\d+) ฿/g, "$1 บาท") : s; }

function render(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = t[el.dataset.i18n]; if (v) el.textContent = money(fill(v)); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t[el.dataset.i18nAlt] || ""; });
  /* En haut de page : le prix du croissant de la carte (sinon le premier article qui a un prix) */
  const star = GOODS.find(g => /^croissant$/i.test(g.n.fr.trim()) && g.p) || GOODS.find(g => g.p);
  $("#star").hidden = !star;
  if (star) { $("#star strong").textContent = price(star.p); $("#star span").textContent = /^croissant$/i.test(star.n.fr.trim()) ? t["hero.f3b"] : star.n[lang]; }
  $("#rating").textContent = Number(GOOGLE.rating).toLocaleString(lang === "fr" ? "fr-FR" : "en-GB", {minimumFractionDigits: 1, maximumFractionDigits: 1});
  document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.title = lang === "fr" ? "Le Pain de Lily · Boulangerie française à Ao Nang"
    : lang === "en" ? "Le Pain de Lily · French bakery in Ao Nang" : "Le Pain de Lily · ร้านเบเกอรี่ฝรั่งเศส อ่าวนาง";

  document.querySelectorAll("[data-photo]").forEach(el => { const u = PHOTOS[el.dataset.photo]; if (u && el.getAttribute("src") !== u) el.src = u; });
  applyContact();

  $("#goods").innerHTML = GOODS.map(g => `
    <li class="good${outCls(g)}">
      <figure>${g.img ? `<img src="${esc(pic(g.img))}" alt="${esc(g.n[lang])}" width="900" height="900" loading="lazy">` : `<img class="good__logo" src="logo.png" alt="" loading="lazy">`}</figure>
      <div class="good__row"><h3>${esc(g.n[lang])}${outTag(g)}</h3><span class="price">${g.p == null ? esc(t.daily) : esc(price(g.p)) + (g.per ? ` <small>${esc(t.perSlice)}</small>` : "")}</span></div>
      ${g.d ? `<p>${esc(g.d[lang])}</p>` : ""}
    </li>`).join("");

  $("#formulas").innerHTML = BREAKFAST.map(f => `
    <li class="formula${withImg(f.img)}${outCls(f)}">${thumb(f.img, f.n)}
      <h3>${esc(f.n)}${outTag(f)}</h3>
      <span class="price">${esc(price(f.p))}</span>
      <p>${esc(f.i[lang].join(" · "))}</p>
    </li>`).join("");

  const chili = it => it.hot ? `<span class="chili" title="${esc(t.spicy)}" aria-label="${esc(t.spicy)}">🌶</span>` : "";
  const rows = items => `<ul class="rows">${items.map(it => `
        <li class="row${withImg(it.img)}${outCls(it)}">${thumb(it.img, it.n[lang])}<b>${esc(it.n[lang])}${chili(it)}${outTag(it)}</b>
          <span class="price">${esc(price(it.p))}</span>
          ${it.d ? `<p>${esc(it.d[lang])}</p>` : ""}</li>`).join("")}
      </ul>`;
  const cards = (items, g) => `
      <div class="rail-wrap">
        <ul class="rail" id="rail-${g}" tabindex="0" aria-label="${esc(t.g[g])}">${items.map((it, i) => `
          <li class="dish${outCls(it)}">
            <figure><span class="dish__n">${i + 1}</span>${it.img ? `<img src="${esc(pic(it.img))}" alt="${esc(it.n[lang])}" width="912" height="380" loading="lazy" draggable="false">` : `<img class="dish__logo" src="logo.png" alt="" loading="lazy" draggable="false">`}</figure>
            <div class="dish__row"><b>${esc(it.n[lang])}${chili(it)}${outTag(it)}</b><span class="price">${esc(price(it.p))}</span></div>
            ${it.d ? `<p>${esc(it.d[lang])}</p>` : ""}
          </li>`).join("")}
        </ul>
        <div class="rail-nav">
          <button type="button" class="rail-btn" data-dir="-1" aria-controls="rail-${g}" aria-label="${esc(t.prev)}">←</button>
          <span class="rail-bar"><i></i></span>
          <button type="button" class="rail-btn" data-dir="1" aria-controls="rail-${g}" aria-label="${esc(t.next)}">→</button>
        </div>
      </div>`;
  $("#lunch").innerHTML = LUNCH.map(grp => {
    const head = `<div class="group__head"><h3>${esc(t.g[grp.g])}</h3>${t.gNote[grp.g] ? `<p>${esc(t.gNote[grp.g])}</p>` : ""}</div>`;
    if (grp.photo) return `<div class="group split">
      <figure><img src="${esc(pic(grp.photo))}" alt="${esc(t[grp.alt])}" width="760" height="760" loading="lazy"></figure>
      <div>${head}${rows(grp.items)}</div></div>`;
    return `<div class="group">${head}${grp.items.some(i => i.img) ? cards(grp.items, grp.g) : rows(grp.items)}</div>`;
  }).join("");

  document.querySelectorAll(".marquee__txt").forEach(el => { el.textContent = t.marquee.map(w => w + "  ✦  ").join(""); });
  setupRails();
  reveal();

  const block = (title, html) => html ? `<div><h3>${esc(title)}</h3>${html}</div>` : "";
  const lines = list => list.length ? `<ul class="rows">${list.map(s => `<li class="row${withImg(s.img)}${outCls(s)}">${thumb(s.img, s.n[lang])}<b>${esc(s.n[lang])}${outTag(s)}</b><span class="price">${esc(price(s.p))}</span></li>`).join("")}</ul>` : "";
  $("#drinks").innerHTML =
    block(t.g.coffee, COFFEE.length ? `<table class="coffee"><thead><tr><th></th><th>${esc(t.hot)}</th><th>${esc(t.cold)}</th></tr></thead>
      <tbody>${COFFEE.map(c => `<tr class="${outCls(c)}"><td>${c.img ? `<span class="cell">${thumb(c.img, c.n[lang])}<span>${esc(c.n[lang])}${outTag(c)}</span></span>` : esc(c.n[lang]) + outTag(c)}</td><td>${esc(price(c.hot))}</td><td class="${c.cold ? "" : "none"}">${c.cold ? esc(price(c.cold)) : "–"}</td></tr>`).join("")}</tbody></table>` : "") +
    block(t.g.soft, lines(SOFT)) +
    block(t.g.smoothie, lines(SMOOTHIES));

  const now = krabiNow();
  $("#hours").innerHTML = [1,2,3,4,5,6,0].map(d => {
    const open = OPEN.days.includes(d) && !(d === now.day && closure(now.ymd));
    return `<tr class="${d === now.day ? "today" : ""} ${open ? "" : "closed"}"><td>${esc(cap(t.days[d]))}</td><td>${esc(open ? fill(t.time) : t.closedDay)}</td></tr>`;
  }).join("");

  status(now);
}

/* Carrousels : glisser à la souris, flèches, barre de progression */
function setupRails(){
  document.querySelectorAll(".rail-wrap").forEach(w => {
    const rail = w.querySelector(".rail"), bar = w.querySelector(".rail-bar i");
    const step = () => (rail.querySelector(".dish")?.offsetWidth || 300) + 20;
    const upd = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const r = max > 0 ? rail.scrollLeft / max : 1;
      bar.style.transform = `scaleX(${Math.max(rail.clientWidth / rail.scrollWidth, r)})`;
      w.querySelector('[data-dir="-1"]').disabled = rail.scrollLeft < 4;
      w.querySelector('[data-dir="1"]').disabled = rail.scrollLeft > max - 4;
      w.classList.toggle("is-end", rail.scrollLeft > max - 4);
    };
    w.querySelectorAll(".rail-btn").forEach(b => b.onclick = () => rail.scrollBy({left: step() * b.dataset.dir, behavior: "smooth"}));
    rail.onscroll = upd;
    let down = null;
    rail.onpointerdown = e => { if (e.pointerType !== "mouse") return; down = {x: e.clientX, s: rail.scrollLeft, moved: false}; rail.classList.add("is-drag"); };
    rail.onpointermove = e => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 4) down.moved = true; rail.scrollLeft = down.s - dx; };
    const end = () => { if (!down) return; down = null; rail.classList.remove("is-drag"); };
    rail.onpointerup = end; rail.onpointerleave = end;
    requestAnimationFrame(upd);
  });
}

/* Apparition douce au défilement */
const revealIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
}), {rootMargin: "0px 0px -10% 0px"}) : null;
function reveal(){
  if (!revealIO) return;
  document.querySelectorAll(".head, .good, .formula, .breakfast__photo, .dish, .row, .split figure, .drinks > div, .visit__photo, .address, .visit__cols > div, .icons li").forEach((el, i, all) => {
    if (el.classList.contains("in")) return;
    el.classList.add("rv");
    const sib = [...el.parentNode.children].indexOf(el);
    el.style.setProperty("--d", `${Math.min(sib, 6) * 70}ms`);
    revealIO.observe(el);
  });
}

/* Les deux photos du haut glissent à des vitesses différentes */
const heroFigs = document.querySelectorAll(".hero__photos figure");
if (matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)").matches) {
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = Math.min(scrollY, 900);
      heroFigs[0].style.translate = `0 ${y * -0.06}px`;
      heroFigs[1].style.translate = `0 ${y * -0.06}px`;
      tick = false;
    });
  }, {passive: true});
}

/* En-tête : ombre légère dès qu'on descend */
addEventListener("scroll", () => document.querySelector(".top").classList.toggle("is-scrolled", scrollY > 8), {passive: true});

function applyContact(){
  const c = CONTACT, tel = String(c.phone || "").replace(/[^+0-9]/g, ""), wa = String(c.whatsapp || tel).replace(/[^0-9]/g, "");
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Le Pain de Lily French Bakery " + (c.address || "Ao Nang"));
  document.querySelectorAll("[data-c]").forEach(el => {
    const k = el.dataset.c;
    if (k === "phone") { el.href = "tel:" + tel; el.textContent = c.phone; }
    else if (k === "whatsapp") { el.href = "https://wa.me/" + wa; if (el.dataset.keep === undefined) el.textContent = c.phone; }
    else if (k === "email") { el.href = "mailto:" + c.email; el.textContent = c.email; }
    else if (k === "instagram") { el.href = "https://www.instagram.com/" + c.instagram + "/"; el.textContent = "@" + c.instagram; }
    else if (k === "facebook") { el.href = c.facebook; }
    else if (k === "address") { el.textContent = c.address; if (el.tagName === "A") el.href = maps; }
    else if (k === "maps") { el.href = maps; }
  });
}

/* ---- Contenu modifiable dans l'admin : lu dans la base Firebase (LastEat), sinon valeurs par défaut ---- */
const BASE = "https://firestore.googleapis.com/v1/projects/lasteat-web-creation/databases/(default)/documents/restaurants/le-pain-de-lily";
function fsVal(v){
  if (!v) return null;
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("nullValue" in v) return null;
  if ("timestampValue" in v) return v.timestampValue;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(fsVal);
  if ("mapValue" in v) return fsObj(v.mapValue.fields || {});
  return null;
}
function fsObj(f){ const o = {}; for (const k in f) o[k] = fsVal(f[k]); return o; }
async function fsList(path){
  let out = [], token = "";
  do {
    const r = await fetch(`${BASE}/${path}?pageSize=300${token ? "&pageToken=" + token : ""}`);
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    out = out.concat((j.documents || []).map(d => ({id: d.name.split("/").pop(), ...fsObj(d.fields || {})})));
    token = j.nextPageToken || "";
  } while (token);
  return out;
}
const tr = (it, k) => ({fr: it[k] || "", en: it.i18n?.en?.[k] || it[k] || "", th: it.i18n?.th?.[k] || it[k] || ""});
async function loadRemote(){
  try {
    const [items, prof] = await Promise.all([
      fsList("menuItems"),
      fetch(`${BASE}/public/profile`).then(r => r.ok ? r.json() : null).catch(() => null)
    ]);
    if (prof && prof.fields) {
      const p = fsObj(prof.fields);
      if (p.photos) PHOTOS = {...PHOTOS, ...p.photos};
      if (p.contact) CONTACT = {...CONTACT, ...p.contact};
      if (p.hours && Array.isArray(p.hours.days)) OPEN = {from: +p.hours.from || 8, to: +p.hours.to || 16, days: p.hours.days.map(Number)};
      for (const k in EXTRAS) if (p.extras?.[k] > 0) EXTRAS = {...EXTRAS, [k]: +p.extras[k]};
      if (p.google) GOOGLE = {rating: +p.google.rating || GOOGLE.rating, reviews: +p.google.reviews || GOOGLE.reviews};
      CLOSURES = (Array.isArray(p.closures) ? p.closures : []).filter(c => c && c.from && c.to);
    }
    const live = items.filter(i => i.active !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    if (live.length) {
      const cat = c => live.filter(i => i.categoryId === c);
      const dish = i => ({out: i.soldOutOn, img: i.imageUrl || "", p: i.price, per: !!i.perSlice, hot: !!i.spicy, n: tr(i, "name"), d: i.description || i.i18n?.en?.description ? tr(i, "description") : null});
      GOODS = cat("comptoir").map(dish);
      BREAKFAST = cat("petit-dejeuner").map(i => { const d = tr(i, "description"); const L = s => String(s).split(/\s*[,\n]\s*/).filter(Boolean); return {n: i.name, out: i.soldOutOn, img: i.imageUrl || "", p: i.price, i: {fr: L(d.fr), en: L(d.en), th: L(d.th)}}; });
      const toastPhoto = LUNCH.find(g => g.g === "toast")?.photo;
      LUNCH = [
        {g: "baguette", items: cat("baguette").map(dish)},
        {g: "panini", items: cat("panini").map(dish)},
        {g: "toast", photo: PHOTOS.toast || toastPhoto, alt: "alt.toast", items: cat("tartines").map(dish)},
        {g: "salad", items: cat("salades").map(dish)}
      ].filter(g => g.items.length);
      COFFEE = cat("cafes").map(i => ({out: i.soldOutOn, img: i.imageUrl || "", n: tr(i, "name"), hot: i.price, cold: i.priceCold ?? null}));
      SOFT = cat("boissons").map(i => ({out: i.soldOutOn, img: i.imageUrl || "", p: i.price, n: tr(i, "name")}));
      SMOOTHIES = cat("smoothies").map(i => ({out: i.soldOutOn, img: i.imageUrl || "", p: i.price, n: tr(i, "name")}));
    } else {
      const t = LUNCH.find(g => g.g === "toast"); if (t && PHOTOS.toast) t.photo = PHOTOS.toast;
    }
    render();
  } catch (e) { /* base injoignable : la carte par défaut reste affichée */ }
}

function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

function krabiNow(){
  const d = new Date(Date.now() + 7 * 3600e3); // UTC+7
  return {day: d.getUTCDay(), h: d.getUTCHours() + d.getUTCMinutes() / 60, ymd: d.toISOString().slice(0, 10)};
}

const plusDays = (ymd, n) => new Date(Date.parse(ymd) + n * 864e5).toISOString().slice(0, 10);
const closure = ymd => CLOSURES.find(c => c.from <= ymd && ymd <= c.to);
const opensOn = ymd => OPEN.days.includes(new Date(ymd).getUTCDay()) && !closure(ymd);
const dateText = ymd => new Date(ymd).toLocaleDateString({fr: "fr-FR", en: "en-GB", th: "th-TH-u-ca-gregory"}[lang], {weekday: "long", day: "numeric", month: "long", timeZone: "UTC"});

function status(now){
  const t = T[lang], el = $("[data-open-now]"), txt = el.querySelector(".status__txt");
  const isOpen = opensOn(now.ymd) && now.h >= OPEN.from && now.h < OPEN.to;
  el.classList.toggle("is-open", isOpen);
  /* Prochaine ouverture : jours fermés et fermetures exceptionnelles compris */
  let step = now.h < OPEN.from ? 0 : 1;
  while (step < 400 && !opensOn(plusDays(now.ymd, step))) step++;
  const next = step < 400 ? plusDays(now.ymd, step) : null;
  const when = !next ? "" : step === 0 ? t.today : step === 1 ? t.tomorrow : step < 7 ? t.days[new Date(next).getUTCDay()] : dateText(next);
  txt.textContent = isOpen ? fill(t.open) : next ? fill(t.closed).replace("{d}", when) : t.closedDay;

  /* Bandeau : fermé aujourd'hui, ou fermeture prévue dans les 7 jours */
  const bar = $("#notice"), soon = CLOSURES.filter(c => c.from > now.ymd && c.from <= plusDays(now.ymd, 7)).sort((a, b) => a.from < b.from ? -1 : 1)[0];
  let msg = "";
  if (closure(now.ymd)) msg = next ? fill(t.nToday).replace("{d}", step === 1 ? t.tomorrow : dateText(next)) : t.closedDay;
  else if (soon) msg = soon.from === soon.to ? t.nOne.replace("{a}", dateText(soon.from)) : t.nMany.replace("{a}", dateText(soon.from)).replace("{b}", dateText(soon.to));
  if (bar.textContent !== msg) bar.textContent = msg;
  bar.hidden = !msg;
}

function pick(){
  try { const s = localStorage.getItem("lily-lang"); if (T[s]) return s; } catch (e) {}
  const n = (navigator.language || "en").slice(0, 2).toLowerCase();
  return T[n] ? n : "en";
}
function setLang(l){
  lang = l;
  try { localStorage.setItem("lily-lang", l); } catch (e) {}
  render();
}

document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

const burger = $(".burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const o = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", o);
  menu.classList.toggle("open", o);
});
menu.addEventListener("click", e => { if (e.target.closest("a")) { burger.setAttribute("aria-expanded", "false"); menu.classList.remove("open"); } });

/* Lien du menu souligné selon la section visible */
const links = [...menu.querySelectorAll("a")];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id));
}), {rootMargin: "-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));

/* Barre d'actions du téléphone : visible une fois les boutons du haut dépassés */
const bar = $(".bar"), heroActions = $(".hero .actions");
new IntersectionObserver(([e]) => bar.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroActions);

setLang(pick());
loadRemote();
setInterval(() => status(krabiNow()), 60000);
}
