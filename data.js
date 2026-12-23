/* Le Pain de Lily — carte, prix, photos et contacts PAR DÉFAUT.
   Le site les affiche tant que la base (admin) est vide ou injoignable.
   L'admin (admin.html) peut aussi les importer dans la base en un clic. */
window.LILY = (() => {
/* Le comptoir : photo, nom, prix (p = prix en bahts, null = prix du jour) */
const GOODS = [
  {img:"croissant", p:80, n:{fr:"Croissant",en:"Croissant",th:"ครัวซองต์"}},
  {img:"pain-au-chocolat", p:90, n:{fr:"Pain au chocolat",en:"Pain au chocolat",th:"เพน โอ ช็อกโกแลต"}},
  {img:"pain-aux-raisins", p:100, n:{fr:"Pain aux raisins",en:"Pain aux raisins",th:"เพน โอ แรแซ็ง"}},
  {img:"baguette", p:80, n:{fr:"Baguette",en:"Baguette",th:"บาแก็ต"}},
  {img:"levain", p:null, n:{fr:"Pain au levain",en:"Sourdough loaf",th:"ขนมปังซาวร์โดว์"}},
  {img:"focaccia", p:50, per:true, n:{fr:"Focaccia",en:"Focaccia",th:"โฟคัชชา"}},
  {img:"muffin", p:80, n:{fr:"Muffin chocolat",en:"Chocolate muffin",th:"มัฟฟินช็อกโกแลต"}},
  {img:"banana-cake", p:50, per:true, n:{fr:"Banana cake",en:"Banana cake",th:"เค้กกล้วยหอม"}},
  {img:"brownie", p:70, n:{fr:"Brownie",en:"Brownie",th:"บราวนี่"}}
];

const BREAKFAST = [
  {n:"Mini", p:120, i:{fr:["Café","Croissant"],en:["Coffee","Croissant"],th:["กาแฟ","ครัวซองต์"]}},
  {n:"Classic", p:200, i:{fr:["Café","Pain français","Confiture et beurre"],en:["Coffee","French bread","Jam & butter"],th:["กาแฟ","ขนมปังฝรั่งเศส","แยมและเนย"]}},
  {n:"Paris", p:260, i:{fr:["Café","Croissant","Pain français","Confiture et beurre","Jus de fruits"],en:["Coffee","Croissant","French bread","Jam & butter","Juice"],th:["กาแฟ","ครัวซองต์","ขนมปังฝรั่งเศส","แยมและเนย","น้ำผลไม้"]}},
  {n:"Savory", p:280, i:{fr:["Café","Croissant jambon-fromage","Œufs brouillés","Jus de fruits"],en:["Coffee","Ham & cheese croissant","Scrambled eggs","Juice"],th:["กาแฟ","ครัวซองต์แฮมชีส","ไข่คน","น้ำผลไม้"]}},
  {n:"Lily", p:290, i:{fr:["Café","Croissant","Pain français","Confiture et beurre","Œufs brouillés","Jus de fruits"],en:["Coffee","Croissant","French bread","Jam & butter","Scrambled eggs","Juice"],th:["กาแฟ","ครัวซองต์","ขนมปังฝรั่งเศส","แยมและเนย","ไข่คน","น้ำผลไม้"]}}
];

/* Sandwichs et paninis : menu papier « Lily Sandwiches » photographié par Tiphaine le 2026-12-22 (img = photo d'illustration) */
const LUNCH = [
  {g:"baguette", items:[
    {img:"", p:180, n:{fr:"Jambon de poulet (halal), beurre",en:"Chicken ham (halal), butter",th:"แฮมไก่ (ฮาลาล) และเนย"}},
    {img:"", p:200, n:{fr:"Jambon de porc, beurre",en:"Pork ham, butter",th:"แฮมหมูและเนย"}},
    {img:"sw-jambon-fromage", p:220, n:{fr:"Jambon de poulet (halal), fromage",en:"Chicken ham (halal), cheese",th:"แฮมไก่ (ฮาลาล) และชีส"}, d:{fr:"Beurre, salade verte, tomate",en:"Butter, green salad, tomatoes",th:"เนย ผักสลัด มะเขือเทศ"}},
    {img:"sw-jambon-fromage", p:240, n:{fr:"Jambon de porc, fromage",en:"Pork ham, cheese",th:"แฮมหมูและชีส"}, d:{fr:"Beurre, salade verte, tomate",en:"Butter, green salad, tomatoes",th:"เนย ผักสลัด มะเขือเทศ"}},
    {img:"sw-poulet", p:230, hot:true, n:{fr:"Poulet mariné",en:"Marinated chicken",th:"ไก่หมัก"}, d:{fr:"Salade verte, tomate, mayonnaise et sauce pimentée",en:"Green salad, tomatoes, mayonnaise & spicy sauce",th:"ผักสลัด มะเขือเทศ มายองเนส และซอสเผ็ด"}},
    {img:"sw-rosette", p:240, n:{fr:"Rosette",en:"Rosette salami",th:"ซาลามี่โรเซ็ตต์"}, d:{fr:"Beurre, salade verte, cornichons",en:"Butter, green salad, gherkins (pickles)",th:"เนย ผักสลัด แตงกวาดอง"}},
    {img:"sw-vegetarien", p:230, n:{fr:"Végétarien",en:"Vegetarian",th:"มังสวิรัติ"}, d:{fr:"Mozzarella, salade verte, tomate, huile d'olive",en:"Mozzarella, green salad, tomatoes, olive oil",th:"มอสซาเรลลาชีส ผักสลัด มะเขือเทศ น้ำมันมะกอก"}},
    {img:"sw-thon", p:230, n:{fr:"Thon mayonnaise",en:"Tuna mayonnaise",th:"ทูน่ามายองเนส"}, d:{fr:"Salade verte, tomate, concombre",en:"Green salad, tomatoes, cucumber",th:"ผักสลัด มะเขือเทศ และแตงกวา"}}
  ]},
  {g:"panini", items:[
    {img:"pa-classique", p:220, n:{fr:"Classique jambon de poulet",en:"Classic chicken ham",th:"คลาสสิกแฮมไก่"}, d:{fr:"Jambon de poulet, fromage",en:"Chicken ham, cheese",th:"แฮมไก่ ชีส"}},
    {img:"pa-classique", p:240, n:{fr:"Classique jambon de porc",en:"Classic pork ham",th:"คลาสสิกแฮมหมู"}, d:{fr:"Jambon de porc, fromage",en:"Pork ham, cheese",th:"แฮมหมู ชีส"}},
    {img:"pa-secret", p:230, n:{fr:"Secret chicken",en:"Secret chicken",th:"ซีเคร็ตชิกเก้น"}, d:{fr:"Poulet mariné, moutarde, oignon, tomate, fromage fondu",en:"Marinated chicken, mustard, onions, tomatoes, melted cheese",th:"ไก่หมัก มัสตาร์ด หอมหัวใหญ่ มะเขือเทศ ชีสละลาย"}},
    {img:"pa-chorizo", p:250, hot:true, n:{fr:"Chorizo fire",en:"Chorizo fire",th:"โชริโซไฟร์"}, d:{fr:"Chorizo, sauce pimentée, fromage fondu",en:"Chorizo, spicy sauce, melted cheese",th:"โชริโซ ซอสเผ็ด ชีสละลาย"}},
    {img:"pa-cheese", p:260, n:{fr:"Cheese lover",en:"Cheese lover",th:"ชีสเลิฟเวอร์"}, d:{fr:"Fromage fondu, brie, bleu, mozzarella",en:"Melted cheese, brie, blue cheese, mozzarella",th:"ชีสละลาย บรีชีส บลูชีส มอสซาเรลลาชีส"}}
  ]},
  {g:"toast", photo:"photos/avocado-toast.jpg", alt:"alt.toast", items:[
    {p:220, n:{fr:"Veggie toast",en:"Veggie toast",th:"เวจจี้โทสต์"}, d:{fr:"Légumes frais, basilic, huile d'olive",en:"Fresh vegetables, basil & olive oil",th:"ผักสด โหระพา น้ำมันมะกอก"}},
    {p:250, n:{fr:"Avocat et champignons",en:"Avocado mushroom toast",th:"อะโวคาโดและเห็ด"}, d:{fr:"Avocat écrasé, champignons sautés, herbes fraîches",en:"Smashed avocado, sautéed mushrooms & fresh herbs",th:"อะโวคาโดบด เห็ดผัด สมุนไพรสด"}},
    {p:250, hot:true, n:{fr:"Cubano fire",en:"Cubano fire",th:"คิวบาโนไฟร์"}, d:{fr:"Jambon, fromage fondu, sauces pimentées",en:"Ham, melted cheese & spicy sauces",th:"แฮม ชีสละลาย ซอสเผ็ด"}},
    {p:240, n:{fr:"Mister Paris",en:"Mister Paris",th:"มิสเตอร์ปารีส"}, d:{fr:"Jambon, fromage fondu, brie, moutarde",en:"Ham, melted cheese, brie & mustard",th:"แฮม ชีสละลาย ชีสบรี มัสตาร์ด"}}
  ]},
  {g:"salad", items:[
    {p:220, n:{fr:"Veggie",en:"Veggie",th:"สลัดผัก"}, d:{fr:"Salade verte, tomates cerises, oignon, concombre, carotte",en:"Green salad, cherry tomatoes, onion, cucumber & carrot",th:"ผักสลัด มะเขือเทศเชอร์รี่ หอมหัวใหญ่ แตงกวา แครอท"}},
    {p:250, n:{fr:"Salade au poulet",en:"Chicken salad",th:"สลัดไก่"}, d:{fr:"Salade verte, œuf, tomates cerises, concombre, blanc de poulet",en:"Green salad, egg, cherry tomatoes, cucumber & sliced chicken breast",th:"ผักสลัด ไข่ มะเขือเทศเชอร์รี่ แตงกวา อกไก่สไลซ์"}}
  ]}
];

const COFFEE = [
  {n:{fr:"Espresso",en:"Espresso",th:"เอสเพรสโซ"}, hot:60, cold:90},
  {n:{fr:"Americano",en:"Americano",th:"อเมริกาโน่"}, hot:70, cold:null},
  {n:{fr:"Cappuccino",en:"Cappuccino",th:"คาปูชิโน่"}, hot:80, cold:110},
  {n:{fr:"Latte",en:"Latte",th:"ลาเต้"}, hot:80, cold:110}
];
const SOFT = [
  {p:35, n:{fr:"Coca-Cola, Coca zero, Fanta, Sprite",en:"Coca-Cola, Coke Zero, Fanta, Sprite",th:"โค้ก โค้กซีโร่ แฟนต้า สไปรท์"}},
  {p:30, n:{fr:"Eau gazeuse",en:"Sparkling water",th:"น้ำแร่อัดแก๊ส"}},
  {p:20, n:{fr:"Eau plate",en:"Still water",th:"น้ำเปล่า"}}
];
const SMOOTHIES = [
  {p:90, n:{fr:"Banane",en:"Banana",th:"กล้วย"}},
  {p:90, n:{fr:"Pastèque",en:"Watermelon",th:"แตงโม"}},
  {p:90, n:{fr:"Ananas",en:"Pineapple",th:"สับปะรด"}},
  {p:90, n:{fr:"Mangue",en:"Mango",th:"มะม่วง"}},
  {p:90, n:{fr:"Fruit de la passion",en:"Passion fruit",th:"เสาวรส"}}
];

/* Horaires (Google) : lundi à samedi 8 h – 16 h, dimanche fermé. Heure de Krabi = UTC+7 */
const OPEN = {from:8, to:16, days:[1,2,3,4,5,6]};

/* Suppléments des formules (en bahts) et note Google, modifiables dans l'admin */
const EXTRAS = {fries:60, drink:20, upgrade:20};
const GOOGLE = {rating:4.8, reviews:56};

/* Commande par WhatsApp : activée ou non, et délai minimum avant le retrait (en minutes) */
const ORDERS = {on:true, lead:30};

/* Photos des grandes parties du site (chemin d'un fichier ou adresse d'une photo envoyée dans l'admin) */
const PHOTOS = {hero1:"photos/viennoiseries.jpg", hero2:"photos/hero-pains.jpg", breakfast:"photos/petit-dejeuner.jpg", shop:"photos/devanture.jpg", toast:"photos/avocado-toast.jpg", lunch1:"photos/sw-poulet.jpg", lunch2:"photos/pa-chorizo.jpg"};
const CONTACT = {phone:"+66 93 392 2568", whatsapp:"66933922568", email:"lepaindelily.krabi@gmail.com", instagram:"lepaindelily", facebook:"https://www.facebook.com/profile.php?id=61590038306572", address:"342 Moo 2, Ao Nang, Krabi", grab:"https://app.grab.com/s/xKfh3nxg"};
return {GOODS, BREAKFAST, LUNCH, COFFEE, SOFT, SMOOTHIES, OPEN, EXTRAS, GOOGLE, ORDERS, PHOTOS, CONTACT};
})();
