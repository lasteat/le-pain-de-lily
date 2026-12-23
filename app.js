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

/* Textes de la commande par WhatsApp */
const TO = {
  fr: {"g.title":"Livraison avec Grab","g.text":"Commandez et payez dans l'application. Prix et frais de livraison affichés par Grab.","g.pc":"Sur votre téléphone, cherchez « Le pain de lily » dans l'application Grab. Prix et frais de livraison affichés par Grab.","g.btn":"Commander sur Grab","g.label":"Livraison","g.app":"« Le pain de lily » dans l'application Grab","g.cart":"Vous préférez être livré ?",
    "o.how1":"Commandez par WhatsApp","o.how2":"Ajoutez vos articles avec +, choisissez l'heure, puis venez les chercher.",
    "o.title":"Ma commande","o.close":"Fermer","o.empty":"Votre commande est vide. Ajoutez des articles avec le bouton +.","o.total":"Total",
    "o.pickup":"Retrait à la boulangerie","o.day":"Jour","o.hour":"Heure","o.name":"Votre prénom","o.note":"Un mot pour la boulangerie (facultatif)","o.notePh":"Boisson ou soda choisi, allergie, sans oignon…",
    "o.send":"Envoyer sur WhatsApp","o.help":"Votre message s'ouvre tout prêt dans WhatsApp. Aucun paiement en ligne. La commande est confirmée quand la boulangerie vous répond.",
    "o.copy":"Copier le message","o.clear":"Vider la commande",
    oAdd:"Ajouter : {n}", oLess:"Retirer un : {n}", oMore:"Ajouter un : {n}", oIn:"{q} dans la commande", oSet:"En formule", oFries:"Frites", oDrink:"Boisson (à préciser)", oUp:"Thé, cappuccino ou latte au lieu du café (à préciser)", 
    oNoSlot:"Aucun retrait possible dans les 7 prochains jours.", oErrName:"Écrivez votre prénom pour le retrait.", oErrTime:"Cette heure n'est plus possible. Choisissez-en une autre.", oErrEmpty:"Aucun article disponible dans votre commande.", oCopied:"Message copié ✓", oNoCopy:"La copie n'a pas marché.", oClear:"Vider la commande ?",
    oHello:"Bonjour Le Pain de Lily ! Je voudrais commander :", oWhen:"Retrait : {d} à {h}", oName:"Prénom : {n}", oNote:"Mot : {n}"},
  en: {"g.title":"Delivery with Grab","g.text":"Order and pay in the app. Prices and delivery fees are shown by Grab.","g.pc":"On your phone, search for “Le pain de lily” in the Grab app. Prices and delivery fees are shown by Grab.","g.btn":"Order on Grab","g.label":"Delivery","g.app":"“Le pain de lily” in the Grab app","g.cart":"Prefer delivery?",
    "o.how1":"Order on WhatsApp","o.how2":"Add items with +, choose a time, then come and pick them up.",
    "o.title":"My order","o.close":"Close","o.empty":"Your order is empty. Add items with the + button.","o.total":"Total",
    "o.pickup":"Pick up at the bakery","o.day":"Day","o.hour":"Time","o.name":"Your first name","o.note":"A note for the bakery (optional)","o.notePh":"Choice of drink or soda, allergy, no onion…",
    "o.send":"Send on WhatsApp","o.help":"Your message opens in WhatsApp, ready to send. No online payment. Your order is confirmed once the bakery replies.",
    "o.copy":"Copy the message","o.clear":"Empty the order",
    oAdd:"Add: {n}", oLess:"Remove one: {n}", oMore:"Add one: {n}", oIn:"{q} in your order", oSet:"Combo extras", oFries:"Fries", oDrink:"Drink (tell us which)", oUp:"Tea, cappuccino or latte instead of coffee (tell us which)", 
    oNoSlot:"No pick-up available in the next 7 days.", oErrName:"Please enter your first name for pick-up.", oErrTime:"That time is no longer available. Please choose another.", oErrEmpty:"None of the items in your order are available.", oCopied:"Message copied ✓", oNoCopy:"Copying did not work.", oClear:"Empty the order?",
    oHello:"Hello Le Pain de Lily! I would like to order:", oWhen:"Pick-up: {d} at {h}", oName:"Name: {n}", oNote:"Note: {n}"},
  th: {"g.title":"เดลิเวอรี่ผ่าน Grab","g.text":"สั่งและชำระเงินในแอป ราคาและค่าส่งแสดงใน Grab","g.pc":"ค้นหา “Le pain de lily” ในแอป Grab บนมือถือ ราคาและค่าส่งแสดงใน Grab","g.btn":"สั่งผ่าน Grab","g.label":"เดลิเวอรี่","g.app":"“Le pain de lily” ในแอป Grab","g.cart":"ต้องการให้จัดส่งใช่ไหม",
    "o.how1":"สั่งผ่าน WhatsApp","o.how2":"กด + เพื่อเพิ่มสินค้า เลือกเวลา แล้วมารับที่ร้าน",
    "o.title":"รายการสั่งซื้อ","o.close":"ปิด","o.empty":"ยังไม่มีสินค้า กดปุ่ม + เพื่อเพิ่มสินค้า","o.total":"รวม",
    "o.pickup":"รับที่ร้าน","o.day":"วัน","o.hour":"เวลา","o.name":"ชื่อของคุณ","o.note":"ข้อความถึงร้าน (ไม่บังคับ)","o.notePh":"เครื่องดื่มที่เลือก อาหารที่แพ้ ไม่ใส่หัวหอม…",
    "o.send":"ส่งทาง WhatsApp","o.help":"ข้อความจะเปิดใน WhatsApp พร้อมส่ง ไม่มีการชำระเงินออนไลน์ คำสั่งซื้อจะยืนยันเมื่อร้านตอบกลับ",
    "o.copy":"คัดลอกข้อความ","o.clear":"ล้างรายการ",
    oAdd:"เพิ่ม: {n}", oLess:"ลดหนึ่ง: {n}", oMore:"เพิ่มหนึ่ง: {n}", oIn:"{q} ในรายการ", oSet:"สั่งเป็นชุด", oFries:"เฟรนช์ฟรายส์", oDrink:"เครื่องดื่ม (โปรดระบุ)", oUp:"เปลี่ยนกาแฟเป็นชา คาปูชิโน่ หรือลาเต้ (โปรดระบุ)", 
    oNoSlot:"ไม่มีเวลารับสินค้าใน 7 วันข้างหน้า", oErrName:"กรุณาใส่ชื่อสำหรับรับสินค้า", oErrTime:"เวลานี้ไม่ว่างแล้ว กรุณาเลือกเวลาอื่น", oErrEmpty:"ไม่มีสินค้าที่สั่งได้ในรายการ", oCopied:"คัดลอกแล้ว ✓", oNoCopy:"คัดลอกไม่สำเร็จ", oClear:"ล้างรายการทั้งหมด?",
    oHello:"สวัสดีค่ะ/ครับ Le Pain de Lily ต้องการสั่ง:", oWhen:"รับสินค้า: {d} เวลา {h} น.", oName:"ชื่อ: {n}", oNote:"ข้อความ: {n}"}
};
for (const l in TO) Object.assign(T[l], TO[l]);

let {GOODS, BREAKFAST, LUNCH, COFFEE, SOFT, SMOOTHIES, OPEN, EXTRAS, GOOGLE, ORDERS, PHOTOS, CONTACT} = window.LILY;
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
  document.querySelectorAll("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", t[el.dataset.i18nLabel]));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t[el.dataset.i18nPh]; });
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
      <div class="good__row"><h3>${esc(g.n[lang])}${outTag(g)}</h3><span class="price">${g.p == null ? esc(t.daily) : esc(price(g.p)) + (g.per ? ` <small>${esc(t.perSlice)}</small>` : "")}${addBtn(keyOf("comptoir", g), g)}</span></div>
      ${g.d ? `<p>${esc(g.d[lang])}</p>` : ""}
    </li>`).join("");

  $("#formulas").innerHTML = BREAKFAST.map(f => `
    <li class="formula${withImg(f.img)}${outCls(f)}">${thumb(f.img, f.n)}
      <h3>${esc(f.n)}${outTag(f)}</h3>
      <span class="price">${esc(price(f.p))}${addBtn(keyOf("breakfast", f), f)}</span>
      <p>${esc(f.i[lang].join(" · "))}</p>
    </li>`).join("");

  const chili = it => it.hot ? `<span class="chili" title="${esc(t.spicy)}" aria-label="${esc(t.spicy)}">🌶</span>` : "";
  const rows = (items, g) => `<ul class="rows">${items.map(it => `
        <li class="row${withImg(it.img)}${outCls(it)}">${thumb(it.img, it.n[lang])}<b>${esc(it.n[lang])}${chili(it)}${outTag(it)}</b>
          <span class="price">${esc(price(it.p))}${addBtn(keyOf(g, it), it)}</span>
          ${it.d ? `<p>${esc(it.d[lang])}</p>` : ""}</li>`).join("")}
      </ul>`;
  const cards = (items, g) => `
      <div class="rail-wrap">
        <ul class="rail" id="rail-${g}" tabindex="0" aria-label="${esc(t.g[g])}">${items.map((it, i) => `
          <li class="dish${outCls(it)}">
            <figure><span class="dish__n">${i + 1}</span>${it.img ? `<img src="${esc(pic(it.img))}" alt="${esc(it.n[lang])}" width="912" height="380" loading="lazy" draggable="false">` : `<img class="dish__logo" src="logo.png" alt="" loading="lazy" draggable="false">`}</figure>
            <div class="dish__row"><b>${esc(it.n[lang])}${chili(it)}${outTag(it)}</b><span class="price">${esc(price(it.p))}${addBtn(keyOf(g, it), it)}</span></div>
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
      <div>${head}${rows(grp.items, grp.g)}</div></div>`;
    return `<div class="group">${head}${grp.items.some(i => i.img) ? cards(grp.items, grp.g) : rows(grp.items, grp.g)}</div>`;
  }).join("");

  document.querySelectorAll(".marquee__txt").forEach(el => { el.textContent = t.marquee.map(w => w + "  ✦  ").join(""); });
  setupRails();
  reveal();

  const block = (title, html) => html ? `<div><h3>${esc(title)}</h3>${html}</div>` : "";
  const lines = (list, g) => list.length ? `<ul class="rows">${list.map(s => `<li class="row${withImg(s.img)}${outCls(s)}">${thumb(s.img, s.n[lang])}<b>${esc(s.n[lang])}${outTag(s)}</b><span class="price">${esc(price(s.p))}${addBtn(keyOf(g, s), s)}</span></li>`).join("")}</ul>` : "";
  $("#drinks").innerHTML =
    block(t.g.coffee, COFFEE.length ? `<table class="coffee"><thead><tr><th></th><th>${esc(t.hot)}</th><th>${esc(t.cold)}</th></tr></thead>
      <tbody>${COFFEE.map(c => `<tr class="${outCls(c)}"><td>${c.img ? `<span class="cell">${thumb(c.img, c.n[lang])}<span>${esc(c.n[lang])}${outTag(c)}</span></span>` : esc(c.n[lang]) + outTag(c)}</td><td><span class="price">${esc(price(c.hot))}${c.hot ? addBtn(keyOf("coffee", c) + ":hot", c) : ""}</span></td><td class="${c.cold ? "" : "none"}">${c.cold ? `<span class="price">${esc(price(c.cold))}${addBtn(keyOf("coffee", c) + ":cold", c)}</span>` : "–"}</td></tr>`).join("")}</tbody></table>` : "") +
    block(t.g.soft, lines(SOFT, "soft")) +
    block(t.g.smoothie, lines(SMOOTHIES, "smoothie"));

  const now = krabiNow();
  $("#hours").innerHTML = [1,2,3,4,5,6,0].map(d => {
    const open = OPEN.days.includes(d) && !(d === now.day && closure(now.ymd));
    return `<tr class="${d === now.day ? "today" : ""} ${open ? "" : "closed"}"><td>${esc(cap(t.days[d]))}</td><td>${esc(open ? fill(t.time) : t.closedDay)}</td></tr>`;
  }).join("");

  status(now);
  renderCart();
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
    rail.onpointerdown = e => { if (e.pointerType !== "mouse" || e.target.closest("button")) return; down = {x: e.clientX, s: rail.scrollLeft, moved: false}; rail.classList.add("is-drag"); };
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
  /* Livraison : affichée seulement si un lien Grab est rempli dans l'admin */
  const grab = /^https:\/\/([a-z0-9-]+\.)*grab\.com\/\S+$/i.test(c.grab || "") ? c.grab : "";
  document.querySelectorAll("[data-grab]").forEach(el => { el.hidden = !grab; });
  document.querySelectorAll("[data-c]").forEach(el => {
    const k = el.dataset.c;
    if (k === "phone") { el.href = "tel:" + tel; el.textContent = c.phone; }
    else if (k === "whatsapp") { el.href = "https://wa.me/" + wa; if (el.dataset.keep === undefined) el.textContent = c.phone; }
    else if (k === "email") { el.href = "mailto:" + c.email; el.textContent = c.email; }
    else if (k === "instagram") { el.href = "https://www.instagram.com/" + c.instagram + "/"; el.textContent = "@" + c.instagram; }
    else if (k === "facebook") { el.href = c.facebook; }
    else if (k === "grab" && grab) { el.href = grab; }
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
      if (p.orders) ORDERS = {on: p.orders.on !== false, lead: p.orders.lead >= 0 ? +p.orders.lead : ORDERS.lead};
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

/* ---- Commande par WhatsApp ----
   Le panier reste dans le téléphone du client (24 h) ; rien n'est envoyé à la base.
   Clé d'un article : rubrique + nom français, identique dans la carte de secours et dans la base. */
const MAXQ = 30, SETS = ["baguette", "panini", "toast"];
const cart = new Map(), opts = {fries: 0, drink: 0, upgrade: 0};
try {
  const s = JSON.parse(localStorage.getItem("lily-cart"));
  if (s && Date.now() - s.at < 864e5) { s.items.forEach(([k, q]) => { if (q > 0) cart.set(String(k), Math.min(MAXQ, Math.floor(q))); }); for (const k in opts) opts[k] = Math.max(0, Math.floor(s.opts?.[k]) || 0); }
} catch (e) {}
const saveCart = () => { try { localStorage.setItem("lily-cart", JSON.stringify({at: Date.now(), items: [...cart], opts})); } catch (e) {} };
const keyOf = (c, it) => `${c}:${typeof it.n === "string" ? it.n : it.n.fr}`;

/* Bouton + à côté d'un prix (rien si l'article est épuisé ou si les commandes sont coupées) */
const addBtn = (key, it) => ORDERS.on && !isOut(it) ? `<button type="button" class="add" data-add="${esc(key)}"></button>` : "";

/* Tout ce qui se commande, dans l'ordre du site */
function catalog(){
  const m = new Map(), same = s => ({fr: s, en: s, th: s});
  const put = (c, label, it, p = it.p) => m.set(keyOf(c, it), {c, label, p: p > 0 ? p : null, out: isOut(it), n: typeof it.n === "string" ? same(it.n) : it.n});
  GOODS.forEach(i => put("comptoir", l => T[l]["nav.counter"], i));
  BREAKFAST.forEach(i => put("breakfast", l => T[l]["nav.breakfast"], i));
  LUNCH.forEach(g => g.items.forEach(i => put(g.g, l => T[l].g[g.g], i)));
  COFFEE.forEach(i => ["hot", "cold"].forEach(k => { if (i[k]) m.set(`${keyOf("coffee", i)}:${k}`, {c: "coffee", label: l => T[l].g.coffee, p: i[k], out: isOut(i), n: Object.fromEntries(["fr","en","th"].map(l => [l, `${i.n[l]} (${T[l][k].toLowerCase()})`]))}); }));
  SOFT.forEach(i => put("soft", l => T[l].g.soft, i));
  SMOOTHIES.forEach(i => put("smoothie", l => T[l].g.smoothie, i));
  return m;
}
/* État du panier : lignes connues, suppléments (jamais plus que de plats), total */
function order(){
  const lines = [];
  for (const [key, it] of catalog()) if (cart.has(key)) lines.push({key, q: cart.get(key), ...it});
  const ok = lines.filter(l => !l.out), nb = f => ok.filter(f).reduce((s, l) => s + l.q, 0);
  const sets = nb(l => SETS.includes(l.c)), bf = nb(l => l.c === "breakfast");
  const extras = [["fries", "oFries", sets], ["drink", "oDrink", sets], ["upgrade", "oUp", bf]].filter(x => x[2]).map(([k, n, max]) => ({k, n, max, q: Math.min(opts[k], max), p: EXTRAS[k]}));
  return {lines, ok, extras, count: nb(() => true), daily: ok.some(l => l.p == null),
    total: ok.reduce((s, l) => s + (l.p || 0) * l.q, 0) + extras.reduce((s, x) => s + x.p * x.q, 0)};
}
const totalText = o => o.daily ? (o.total ? `${price(o.total)} + ${T[lang].daily.toLowerCase()}` : T[lang].daily) : price(o.total);

/* Jours et heures de retrait : 7 jours, tous les quarts d'heure, après le délai de préparation */
function slots(){
  const now = krabiNow(), out = [];
  for (let d = 0; d <= 7; d++) {
    const ymd = plusDays(now.ymd, d); if (!opensOn(ymd)) continue;
    /* Délai compté depuis maintenant ; et depuis l'ouverture (1 h au plus) pour une commande passée la nuit */
    const lead = ORDERS.lead / 60, min = Math.max(OPEN.from + Math.min(lead, 1), now.h + lead - 24 * d), times = [];
    for (let q = Math.ceil(min * 4 - 1e-6); q / 4 <= OPEN.to - .25 + 1e-6; q++) times.push(q / 4);
    if (times.length) out.push({ymd, d, times});
  }
  return out;
}
function fillSelect(el, list, keep){
  el.innerHTML = list.map(([v, txt]) => `<option value="${esc(v)}">${esc(txt)}</option>`).join("");
  if (list.some(([v]) => String(v) === keep)) el.value = keep;
}
/* Jour et heure choisis par le client ; sinon le premier créneau possible */
const chosen = {day: "", time: ""};
["day", "time"].forEach(k => $("#o-" + k).addEventListener("input", e => { chosen[k] = e.target.value; }));
function renderSlots(){
  const t = T[lang], all = slots(), day = $("#o-day"), time = $("#o-time");
  fillSelect(day, all.map(s => [s.ymd, s.d < 2 ? cap(s.d ? t.tomorrow : t.today) : cap(dateText(s.ymd))]), chosen.day);
  const cur = all.find(s => s.ymd === day.value);
  fillSelect(time, (cur?.times || []).map(h => [h, hour(h) + (lang === "th" ? " น." : "")]), chosen.time);
  day.disabled = time.disabled = !all.length;
  if (!all.length) $("#o-err").textContent = t.oNoSlot;
}

function message(o){
  const t = T[lang], out = [t.oHello], sep = lang === "fr" ? " : " : ": ";
  let label = "";
  o.ok.forEach(l => {
    const g = l.label(lang);
    if (g !== label) { out.push("", `*${g}*`); label = g; }
    /* Nom français ajouté pour que la boulangerie s'y retrouve quelle que soit la langue du client */
    out.push(`${l.q} × ${l.n[lang]}${l.n[lang] !== l.n.fr ? ` / ${l.n.fr}` : ""}${sep}${l.p == null ? t.daily.toLowerCase() : price(l.p * l.q)}`);
  });
  const ex = o.extras.filter(x => x.q);
  if (ex.length) { out.push("", `*${t.oSet}*`); ex.forEach(x => out.push(`${x.q} × ${t[x.n]}${lang === "fr" ? "" : ` / ${T.fr[x.n]}`}${sep}${price(x.p * x.q)}`)); }
  const day = $("#o-day").value, time = $("#o-time").value, name = $("#o-name").value.trim(), note = $("#o-note").value.trim();
  out.push("", `*${t["o.total"]}${sep}${totalText(o)}*`, "");
  if (day && time) out.push(t.oWhen.replace("{d}", () => dateText(day)).replace("{h}", hour(+time)));
  if (name) out.push(t.oName.replace("{n}", () => name));
  if (note) out.push(t.oNote.replace("{n}", () => note));
  return out.join("\n");
}
function refreshLink(){
  const wa = String(CONTACT.whatsapp || CONTACT.phone || "").replace(/[^0-9]/g, "");
  $("#o-send").href = `https://wa.me/${wa}?text=${encodeURIComponent(message(order()))}`;
}

const stepper = (attr, key, name, q, max) => `<span class="step"><button type="button" ${attr}="${esc(key)}" data-d="-1" aria-label="${esc(T[lang].oLess.replace("{n}", () => name))}"${q ? "" : " disabled"}>−</button><b>${q}</b><button type="button" ${attr}="${esc(key)}" data-d="1" aria-label="${esc(T[lang].oMore.replace("{n}", () => name))}"${q < max ? "" : " disabled"}>+</button></span>`;
function renderCart(){
  const t = T[lang], o = order(), all = catalog(), on = !!ORDERS.on;
  document.querySelectorAll("[data-order]").forEach(el => { el.hidden = !on; });
  document.querySelectorAll("[data-add]").forEach(b => {
    const q = cart.get(b.dataset.add) || 0, name = all.get(b.dataset.add)?.n[lang] || "";
    b.innerHTML = q ? `<b>${q}</b>+` : "+";
    b.classList.toggle("on", q > 0);
    b.setAttribute("aria-label", t.oAdd.replace("{n}", () => name) + (q ? ", " + t.oIn.replace("{q}", q) : ""));
  });
  const has = on && o.lines.length > 0, label = `${esc(t["o.title"])} <span class="cart-btn__n">${o.count}</span>`;
  $("#cart-btn").innerHTML = `${label} ${esc(totalText(o))}`; $("#cart-btn").hidden = !has;
  $("#bar-cart").innerHTML = label; $("#bar-cart").hidden = !has;
  $(".bar [data-c=whatsapp]").hidden = has;
  $("#bar-cart").classList.toggle("btn--red", has); $("#bar-cart").classList.toggle("btn--line", !has);
  $(".bar .btn[data-c=maps]").classList.toggle("btn--red", !has); $(".bar .btn[data-c=maps]").classList.toggle("btn--line", has);
  bar.classList.toggle("has-cart", has);

  $("#cart-empty").hidden = o.lines.length > 0; $("#cart-form").hidden = !o.lines.length;
  /* Le bouton touché garde le focus après la mise à jour de la liste */
  const f = document.activeElement, back = f?.closest?.("#cart-list") ? [f.dataset.k ? "k" : "x", f.dataset.k || f.dataset.x, f.dataset.d] : null;
  $("#cart-list").innerHTML = o.lines.map(l => `
    <li class="${l.out ? "is-out" : ""}"><div><b>${esc(l.n[lang])}</b><small>${esc(l.label(lang))}</small>${l.out ? `<span class="out">${esc(t.soldOut)}</span>` : ""}</div>
      ${stepper("data-k", l.key, l.n[lang], l.q, l.out ? 0 : MAXQ)}<span class="price">${esc(l.p == null ? t.daily : price(l.p * l.q))}</span></li>`).join("") +
    o.extras.map(x => `
    <li class="extra"><div><b>${esc(t[x.n])}</b><small>+${esc(price(x.p))}</small></div>${stepper("data-x", x.k, t[x.n], x.q, x.max)}<span class="price">${x.q ? esc(price(x.p * x.q)) : ""}</span></li>`).join("");
  if (back) { const same = [...document.querySelectorAll(`#cart-list [data-${back[0]}]`)].filter(b => b.dataset[back[0]] === back[1]); (same.find(b => b.dataset.d === back[2] && !b.disabled) || same.find(b => !b.disabled) || $("#cart-x")).focus(); }
  $("#cart-total").textContent = totalText(o);
  if (!on && $("#cart").open) $("#cart").close();
  renderSlots(); refreshLink();
}
function change(key, d){
  const q = Math.min(MAXQ, (cart.get(key) || 0) + d);
  q > 0 ? cart.set(key, q) : cart.delete(key);
  const o = order(); o.extras.forEach(x => { opts[x.k] = x.q; }); // suppléments jamais au-dessus du nombre de plats
  for (const k in opts) if (!o.extras.some(x => x.k === k)) opts[k] = 0;
  saveCart(); renderCart();
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.add) { change(b.dataset.add, 1); $("#cart-live").textContent = b.getAttribute("aria-label"); }
  else if (b.dataset.k) change(b.dataset.k, +b.dataset.d);
  else if (b.dataset.x) { const x = order().extras.find(x => x.k === b.dataset.x); if (x) opts[x.k] = Math.max(0, Math.min(x.max, x.q + +b.dataset.d)); saveCart(); renderCart(); }
  else if (b.dataset.openCart !== undefined) { $("#o-err").textContent = ""; renderCart(); $("#cart").showModal(); }
});
$("#cart-x").addEventListener("click", () => $("#cart").close());
$("#cart").addEventListener("click", e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$("#cart-form").addEventListener("submit", e => { e.preventDefault(); $("#o-send").click(); });
$("#cart-form").addEventListener("input", () => { $("#o-err").textContent = ""; $("#o-name").removeAttribute("aria-invalid"); renderSlots(); refreshLink(); });
/* Vérifie la commande avant d'ouvrir WhatsApp ou de copier */
function check(){
  const t = T[lang], day = $("#o-day").value, time = $("#o-time").value, err = (m, el) => { $("#o-err").textContent = m; el?.focus(); return false; };
  $("#o-err").textContent = "";
  if (!order().ok.length) return err(t.oErrEmpty);
  const s = slots();
  if (!s.length) return err(t.oNoSlot);
  if (!s.find(x => x.ymd === day)?.times.includes(+time)) { renderSlots(); refreshLink(); return err(t.oErrTime, $("#o-time")); }
  if (!$("#o-name").value.trim()) { $("#o-name").setAttribute("aria-invalid", "true"); return err(t.oErrName, $("#o-name")); }
  refreshLink(); return true;
}
$("#o-send").addEventListener("click", e => { if (!check()) e.preventDefault(); });
$("#o-copy").addEventListener("click", async e => {
  if (!check()) return;
  const b = e.currentTarget, t = T[lang];
  try { await navigator.clipboard.writeText(message(order())); b.textContent = t.oCopied; } catch (x) { b.textContent = t.oNoCopy; }
  setTimeout(() => { b.textContent = T[lang]["o.copy"]; }, 2500);
});
$("#o-clear").addEventListener("click", () => { if (!confirm(T[lang].oClear)) return; cart.clear(); for (const k in opts) opts[k] = 0; saveCart(); renderCart(); $("#cart-x").focus(); });

setLang(pick());
loadRemote();
setInterval(() => status(krabiNow()), 60000);
}
