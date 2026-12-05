/* LAVORA — script.js (vanilla JS). Sections: config, data, translations, cart, checkout, UI. */
'use strict';

/* ---------- 1. CONFIG (edit here) ---------- */
const CFG = {WA:'212600000000' /* DEMO number: country code + number, no "+" */, FEE:15, FREE_ABOVE:250, MAX_QTY:20};

/* ---------- 2. HELPERS ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Fallback shown whenever a photo fails to load, so no image is ever broken. */
const FB = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#262626"/><stop offset="1" stop-color="#111"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="330" font-family="Georgia,serif" font-size="64" letter-spacing="14" text-anchor="middle" fill="#C69A62">LAVORA</text></svg>');
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;
const pic = (src, alt, cls = '') => `<img class="${cls}" src="${src}" alt="${esc(alt)}" loading="lazy" width="800" height="600" onerror="this.onerror=null;this.src=FB">`;

/* ---------- 3. DATA ---------- */
const ITEMS = [
  {id:'p1',cat:'pizza',n:'Margherita Pizza',price:65,img:'1574071318508-1cdbab80d002',d:{en:'Tomato sauce, mozzarella, fresh basil.',fr:'Sauce tomate, mozzarella, basilic frais.',ar:'صلصة الطماطم، موزاريلا، ريحان طازج.'}},
  {id:'p2',cat:'pizza',n:'Pepperoni Pizza',price:85,img:'1628840042765-356cda07504e',d:{en:'Mozzarella, pepperoni, tomato sauce.',fr:'Mozzarella, pepperoni, sauce tomate.',ar:'موزاريلا، بيبروني، صلصة الطماطم.'}},
  {id:'p3',cat:'pizza',n:'Quattro Formaggi',price:95,img:'1565299624946-b28f40a0ae38',d:{en:'Four Italian cheeses, creamy sauce.',fr:'Quatre fromages italiens, sauce crémeuse.',ar:'أربعة أجبان إيطالية، صلصة كريمية.'}},
  {id:'s1',cat:'pasta',n:'Spaghetti Carbonara',price:80,img:'1612874742237-6526221588e3',d:{en:'Creamy sauce, parmesan, beef bacon.',fr:'Sauce crémeuse, parmesan, bacon de bœuf.',ar:'صلصة كريمية، بارميزان، لحم بقري مقدد.'}},
  {id:'s2',cat:'pasta',n:'Penne Alfredo',price:75,img:'1621996346565-e3dbc646d9a9',d:{en:'Cream sauce, parmesan, herbs.',fr:'Sauce crème, parmesan, herbes.',ar:'صلصة الكريمة، بارميزان، أعشاب.'}},
  {id:'b1',cat:'burgers',n:'Lavora Burger',price:90,img:'1568901346375-23c9450c58cd',d:{en:'Double beef, cheddar, special sauce.',fr:'Double bœuf, cheddar, sauce spéciale.',ar:'لحم بقري مضاعف، شيدر، صلصة خاصة.'}},
  {id:'b2',cat:'burgers',n:'Crispy Chicken Burger',price:75,img:'1606755962773-d324e0a13086',d:{en:'Crispy chicken, lettuce, special sauce.',fr:'Poulet croustillant, laitue, sauce spéciale.',ar:'دجاج مقرمش، خس، صلصة خاصة.'}},
  {id:'k1',cat:'drinks',n:'Fresh Orange Juice',price:25,img:'1600271886742-f049cd451bba',d:{en:'Freshly squeezed oranges.',fr:'Oranges fraîchement pressées.',ar:'برتقال طازج معصور.'}},
  {id:'k2',cat:'drinks',n:'Mojito',price:35,img:'1551538827-9c037cb4f32a',d:{en:'Fresh mint, lime and sparkling soda.',fr:'Menthe fraîche, citron vert, eau gazeuse.',ar:'نعناع طازج، ليمون أخضر، صودا.'}},
  {id:'k3',cat:'drinks',n:'Coca-Cola',price:15,img:'1622483767028-3f66f32aef97',d:{en:'Served chilled.',fr:'Servi bien frais.',ar:'تُقدَّم باردة.'}},
  {id:'d1',cat:'desserts',n:'Tiramisu',price:40,img:'1571877227200-a0d98ea607e9',d:{en:'Mascarpone cream, espresso, cocoa.',fr:'Crème mascarpone, espresso, cacao.',ar:'كريمة الماسكاربوني، إسبريسو، كاكاو.'}},
  {id:'d2',cat:'desserts',n:'Chocolate Fondant',price:45,img:'1624353365286-3f8d62daad51',d:{en:'Warm chocolate cake with a molten heart.',fr:'Gâteau au chocolat tiède au cœur coulant.',ar:'كعكة شوكولاتة دافئة بقلب سائل.'}},
  {id:'d3',cat:'desserts',n:'Cheesecake',price:40,img:'1533134242443-d4fd215305ad',d:{en:'Creamy cheesecake on a buttery biscuit base.',fr:'Cheesecake onctueux sur base de biscuit beurré.',ar:'تشيز كيك كريمي على قاعدة بسكويت بالزبدة.'}}
];
const OFFER_IDS = ['p3', 'b1', 'd1'];
const GALLERY = [['1552566626-52f8b828add9','Restaurant interior'],['1513104890138-7c749659a591','Italian pizza'],['1621996346565-e3dbc646d9a9','Fresh pasta'],['1568901346375-23c9450c58cd','Gourmet burger'],['1571877227200-a0d98ea607e9','Dessert'],['1559339352-11d035aa65de','Restaurant atmosphere']];
const REVIEWS = [
  {who:'Sara M.',t:{en:'The carbonara was rich and perfectly cooked. An elegant atmosphere for a date night.',fr:'La carbonara était riche et parfaitement cuite. Une ambiance élégante pour un dîner à deux.',ar:'كاربونارا غنية ومطهوة بإتقان. أجواء راقية لأمسية رومانسية.'}},
  {who:'Karim B.',t:{en:'The best pizza crust in town, and the service felt truly premium.',fr:'La meilleure pâte à pizza de la ville, et un service vraiment haut de gamme.',ar:'أفضل عجينة بيتزا في المدينة، وخدمة راقية حقاً.'}},
  {who:'Nadia & Youssef',t:{en:'We celebrated our anniversary here. The tiramisu was unforgettable.',fr:'Nous avons fêté notre anniversaire ici. Le tiramisu était inoubliable.',ar:'احتفلنا بذكرى زواجنا هنا. كان التيراميسو لا يُنسى.'}}
];

/* ---------- 4. TRANSLATIONS (en / fr / ar) ---------- */
const T = {
en:{nav_home:'Home',nav_menu:'Menu',nav_about:'About',nav_gallery:'Gallery',nav_contact:'Contact',order_now:'Order Now',h_title:'Taste the Art of Italian Living.',h_sub:'Experience authentic Italian flavors, crafted with passion and served with elegance.',explore:'Explore Menu',discover:'Discover Our Story',a_kick:'Our Story',a_title:'A Taste of Italy, A Touch of Luxury.',a_text:'At LAVORA, we believe that great food is an experience. Inspired by the traditions of Italian cuisine, we bring together authentic ingredients, exceptional flavors, and a modern dining atmosphere.',m_title:'Our Menu',cat_all:'All',cat_pizza:'Pizza',cat_pasta:'Pasta',cat_burgers:'Burgers',cat_drinks:'Drinks',cat_desserts:'Desserts',add:'Add to Cart',o_kick:'Featured',o_title:'Discover Our Signature Selection.',g_title:'Gallery',r_title:'What Our Guests Say',r_note:'Demonstration content: these reviews are fictional, not verified customer reviews.',c_title:'Visit & Contact',c_addr:'Address',c_phone:'Phone',c_email:'Email',c_hours:'Opening hours',hours_val:'Daily, 12:00 PM – 11:00 PM',c_map:'Open in Maps',c_name:'Full name',c_mail:'Email',c_msg:'Message',c_send:'Send Message',c_demo:'Demo form: there is no backend, so messages are not delivered anywhere.',c_ok:'Thank you! This is a demo form, so nothing was actually sent.',c_err:'Please enter a valid name, email and message.',f_text:'Premium Italian dining in the heart of Tangier.',rights:'© 2026 LAVORA. All rights reserved.',demo:'Fictional demo restaurant: all details are for demonstration.',cart:'Your Cart',empty:'Your cart is empty. Explore our menu to add dishes.',subtotal:'Subtotal',delivery:'Delivery',free:'Free',free_note:'Free delivery on orders above 250 MAD',total:'Total',checkout:'Checkout',co_title:'Checkout',name:'Full name',phone:'Phone number',address:'Delivery address',notes:'Order notes (optional)',method:'Order method',m_del:'Delivery',m_pick:'Pickup from restaurant',payment:'Payment',pay_del:'Cash on delivery',pay_pick:'Cash at pickup',place:'Confirm Order',req:'Please fill in all required fields with valid details.',wa_title:'Your order is ready to send',ref:'Reference',wa_text:'Your order has NOT been sent yet. Tap the button below to send it to the restaurant on WhatsApp (demo number).',wa_btn:'Send on WhatsApp',close:'Close',qty:'Quantity'},
fr:{nav_home:'Accueil',nav_menu:'Menu',nav_about:'À propos',nav_gallery:'Galerie',nav_contact:'Contact',order_now:'Commander',h_title:'Savourez l’art de vivre à l’italienne.',h_sub:'Découvrez des saveurs italiennes authentiques, préparées avec passion et servies avec élégance.',explore:'Voir le menu',discover:'Notre histoire',a_kick:'Notre histoire',a_title:'Un goût d’Italie, une touche de luxe.',a_text:'Chez LAVORA, nous croyons qu’un bon repas est une expérience. Inspirés par les traditions de la cuisine italienne, nous réunissons des ingrédients authentiques, des saveurs exceptionnelles et une atmosphère moderne.',m_title:'Notre menu',cat_all:'Tout',cat_pizza:'Pizzas',cat_pasta:'Pâtes',cat_burgers:'Burgers',cat_drinks:'Boissons',cat_desserts:'Desserts',add:'Ajouter',o_kick:'À l’honneur',o_title:'Découvrez notre sélection signature.',g_title:'Galerie',r_title:'Ce que disent nos invités',r_note:'Contenu de démonstration : ces avis sont fictifs, pas de vrais avis clients vérifiés.',c_title:'Venir & nous contacter',c_addr:'Adresse',c_phone:'Téléphone',c_email:'E-mail',c_hours:'Horaires',hours_val:'Tous les jours, 12h00 – 23h00',c_map:'Ouvrir dans Maps',c_name:'Nom complet',c_mail:'E-mail',c_msg:'Message',c_send:'Envoyer',c_demo:'Formulaire de démonstration : sans serveur, les messages ne sont envoyés nulle part.',c_ok:'Merci ! Formulaire de démonstration : rien n’a été réellement envoyé.',c_err:'Veuillez saisir un nom, un e-mail et un message valides.',f_text:'La table italienne haut de gamme au cœur de Tanger.',rights:'© 2026 LAVORA. Tous droits réservés.',demo:'Restaurant fictif de démonstration : toutes les informations sont fictives.',cart:'Votre panier',empty:'Votre panier est vide. Parcourez le menu pour ajouter des plats.',subtotal:'Sous-total',delivery:'Livraison',free:'Offerte',free_note:'Livraison offerte dès 250 MAD',total:'Total',checkout:'Commander',co_title:'Finaliser la commande',name:'Nom complet',phone:'Téléphone',address:'Adresse de livraison',notes:'Remarques (facultatif)',method:'Mode de commande',m_del:'Livraison',m_pick:'Retrait au restaurant',payment:'Paiement',pay_del:'Espèces à la livraison',pay_pick:'Espèces au retrait',place:'Confirmer la commande',req:'Veuillez remplir tous les champs requis avec des informations valides.',wa_title:'Votre commande est prête à être envoyée',ref:'Référence',wa_text:'Votre commande n’a PAS encore été envoyée. Touchez le bouton ci-dessous pour l’envoyer au restaurant sur WhatsApp (numéro de démo).',wa_btn:'Envoyer sur WhatsApp',close:'Fermer',qty:'Quantité'},
ar:{nav_home:'الرئيسية',nav_menu:'القائمة',nav_about:'من نحن',nav_gallery:'المعرض',nav_contact:'اتصل بنا',order_now:'اطلب الآن',h_title:'تذوّق فنّ الحياة الإيطالية.',h_sub:'اكتشف نكهات إيطالية أصيلة، أُعدّت بشغف وقُدّمت بأناقة.',explore:'استعرض القائمة',discover:'اكتشف قصتنا',a_kick:'قصتنا',a_title:'مذاق إيطاليا، ولمسة من الفخامة.',a_text:'في لافورا نؤمن بأن الطعام الجيد تجربة. مستوحين من تقاليد المطبخ الإيطالي، نجمع مكوّنات أصيلة ونكهات استثنائية وأجواءً عصرية.',m_title:'قائمة الطعام',cat_all:'الكل',cat_pizza:'بيتزا',cat_pasta:'باستا',cat_burgers:'برغر',cat_drinks:'مشروبات',cat_desserts:'حلويات',add:'أضف إلى السلة',o_kick:'مميّز',o_title:'اكتشف تشكيلتنا المميّزة.',g_title:'المعرض',r_title:'ماذا يقول ضيوفنا',r_note:'محتوى تجريبي: هذه آراء وهمية وليست تقييمات حقيقية موثّقة.',c_title:'زيارتنا والتواصل',c_addr:'العنوان',c_phone:'الهاتف',c_email:'البريد الإلكتروني',c_hours:'ساعات العمل',hours_val:'يومياً، 12:00 ظهراً – 11:00 مساءً',c_map:'افتح في الخرائط',c_name:'الاسم الكامل',c_mail:'البريد الإلكتروني',c_msg:'رسالتك',c_send:'إرسال',c_demo:'نموذج تجريبي: لا يوجد خادم، فلا تُرسل الرسائل إلى أي جهة.',c_ok:'شكراً! هذا نموذج تجريبي، لذلك لم يُرسل أي شيء فعلياً.',c_err:'يرجى إدخال اسم وبريد ورسالة صحيحة.',f_text:'تجربة إيطالية راقية في قلب طنجة.',rights:'© 2026 لافورا. جميع الحقوق محفوظة.',demo:'مطعم تجريبي وهمي: جميع المعلومات لأغراض العرض فقط.',cart:'سلتك',empty:'سلتك فارغة. تصفّح القائمة لإضافة الأطباق.',subtotal:'المجموع الفرعي',delivery:'التوصيل',free:'مجاني',free_note:'توصيل مجاني للطلبات فوق 250 درهم',total:'المجموع',checkout:'إتمام الطلب',co_title:'إتمام الطلب',name:'الاسم الكامل',phone:'رقم الهاتف',address:'عنوان التوصيل',notes:'ملاحظات الطلب (اختياري)',method:'طريقة الطلب',m_del:'توصيل',m_pick:'استلام من المطعم',payment:'الدفع',pay_del:'الدفع عند الاستلام',pay_pick:'الدفع نقداً عند الاستلام من المطعم',place:'تأكيد الطلب',req:'يرجى ملء جميع الحقول المطلوبة بمعلومات صحيحة.',wa_title:'طلبك جاهز للإرسال',ref:'رقم المرجع',wa_text:'لم يُرسل طلبك بعد. اضغط الزر أدناه لإرساله إلى المطعم عبر واتساب (رقم تجريبي).',wa_btn:'أرسل عبر واتساب',close:'إغلاق',qty:'الكمية'}
};

/* ---------- 5. STATE ---------- */
let lang = localStorage.getItem('lavora_lang'); if (!T[lang]) lang = 'en';
let cat = 'all';
const t = k => T[lang][k] ?? T.en[k] ?? k;
const money = n => n + ' MAD';
const find = id => ITEMS.find(i => i.id === id);
let cart = (() => { try { const c = JSON.parse(localStorage.getItem('lavora_cart')) || {}, ok = {};
  for (const id in c) { const q = Math.floor(+c[id]); if (find(id) && q >= 1) ok[id] = Math.min(q, CFG.MAX_QTY); } return ok; } catch (e) { return {}; } })();
const saveCart = () => localStorage.setItem('lavora_cart', JSON.stringify(cart));
const count = () => Object.values(cart).reduce((s, q) => s + q, 0);
const subtotal = () => Object.entries(cart).reduce((s, [id, q]) => s + find(id).price * q, 0);
const feeFor = (method, sub) => (method === 'pickup' || sub === 0 || sub > CFG.FREE_ABOVE) ? 0 : CFG.FEE;

/* ---------- 6. FADE-IN ON SCROLL ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12}) : null;
const observe = () => $$('.fade:not(.in)').forEach(e => io ? io.observe(e) : e.classList.add('in'));

/* ---------- 7. RENDER ---------- */
const card = i => `<article class="card fade">${pic(U(i.img), i.n)}<div class="cb"><h3>${i.n}</h3><p>${i.d[lang]}</p>
  <div class="row"><span class="price">${money(i.price)}</span><button class="btn sm" data-add="${i.id}">${t('add')}</button></div></div></article>`;
function renderMenu() {
  $('#tabs').innerHTML = ['all','pizza','pasta','burgers','drinks','desserts'].map(c => `<button class="tab" role="tab" data-tab="${c}" aria-selected="${c === cat}">${t('cat_' + c)}</button>`).join('');
  $('#menuGrid').innerHTML = ITEMS.filter(i => cat === 'all' || i.cat === cat).map(card).join('');
}
function renderStatic() {
  $('#offerGrid').innerHTML = OFFER_IDS.map(id => card(find(id))).join('');
  $('#galGrid').innerHTML = GALLERY.map(([id, alt]) => `<figure class="fade">${pic(U(id), alt)}</figure>`).join('');
  $('#revGrid').innerHTML = REVIEWS.map(r => `<blockquote class="rev fade"><p class="stars" aria-label="5 stars">★★★★★</p><p>“${r.t[lang]}”</p><p><b>${r.who}</b></p></blockquote>`).join('');
  $('#aboutImg').innerHTML = pic(U('1552566626-52f8b828add9'), 'LAVORA restaurant interior', 'ph');
}
function renderCart() {
  const ids = Object.keys(cart), sub = subtotal();
  $('#badge').textContent = count();
  $('#cartList').innerHTML = ids.length ? ids.map(id => { const i = find(id), q = cart[id];
    return `<div class="li">${pic(U(i.img), i.n)}<div><b>${i.n}</b><br><span class="muted">${money(i.price * q)}</span></div>
    <div><div class="q"><button data-q="${id}" data-d="-1" aria-label="-">−</button><span aria-label="${t('qty')}">${q}</span><button data-q="${id}" data-d="1" aria-label="+" ${q >= CFG.MAX_QTY ? 'disabled' : ''}>+</button></div>
    <button class="x" data-rm="${id}" aria-label="Remove">✕</button></div></div>`; }).join('') : `<p class="muted">${t('empty')}</p>`;
  const fee = feeFor('delivery', sub);
  $('#cartFoot').innerHTML = ids.length ? `<div class="tot"><span>${t('subtotal')}</span><span>${money(sub)}</span></div>
    <div class="tot muted"><span>${t('delivery')}</span><span>${fee ? money(fee) : t('free')}</span></div><p class="muted small">${t('free_note')}</p>
    <button class="btn" data-checkout>${t('checkout')}</button>` : '';
}
function applyLang() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  localStorage.setItem('lavora_lang', lang); $('#lang').value = lang;
  $$('[data-i]').forEach(e => e.textContent = t(e.dataset.i));
  renderMenu(); renderStatic(); renderCart(); observe();
  if (!$('#co').hidden) openCheckout();
}

/* ---------- 8. DRAWER & CART ACTIONS ---------- */
function openDrawer(open) {
  $('#drawer').classList.toggle('open', open); $('#drawer').setAttribute('aria-hidden', !open); $('#veil').hidden = !open;
  document.body.style.overflow = open ? 'hidden' : ''; if (open) $('#closeCart').focus();
}
function addItem(id) { cart[id] = Math.min((cart[id] || 0) + 1, CFG.MAX_QTY); saveCart(); renderCart(); }
function changeQty(id, d) { const q = (cart[id] || 0) + d; if (q < 1) delete cart[id]; else cart[id] = Math.min(q, CFG.MAX_QTY); saveCart(); renderCart(); }

/* ---------- 9. CHECKOUT ---------- */
function sumHTML(method) {
  const sub = subtotal(), fee = feeFor(method, sub);
  return Object.entries(cart).map(([id, q]) => `<div class="tot"><span>${q} × ${find(id).n}</span><span>${money(find(id).price * q)}</span></div>`).join('') +
    `<div class="tot muted"><span>${t('subtotal')}</span><span>${money(sub)}</span></div><div class="tot muted"><span>${t('delivery')}</span><span>${fee ? money(fee) : t('free')}</span></div>
     <div class="tot b"><span>${t('total')}</span><span>${money(sub + fee)}</span></div>`;
}
function openCheckout() {
  if (!count()) return;
  openDrawer(false);
  const keep = ['f_n','f_p','f_a','f_o'].map(id => $('#' + id)?.value || ''), method = $('input[name=method]:checked')?.value || 'delivery';
  $('#coBox').innerHTML = `<h3>${t('co_title')}</h3><form id="cof" novalidate>
    <label for="f_n">${t('name')}</label><input id="f_n" autocomplete="name" value="${esc(keep[0])}">
    <label for="f_p">${t('phone')}</label><input id="f_p" type="tel" autocomplete="tel" value="${esc(keep[1])}">
    <label>${t('method')}</label><div class="radio" role="radiogroup"><label><input type="radio" name="method" value="delivery" ${method === 'delivery' ? 'checked' : ''}> ${t('m_del')}</label>
    <label><input type="radio" name="method" value="pickup" ${method === 'pickup' ? 'checked' : ''}> ${t('m_pick')}</label></div>
    <div id="addrBox" ${method === 'pickup' ? 'hidden' : ''}><label for="f_a">${t('address')}</label><textarea id="f_a" rows="2" autocomplete="street-address">${esc(keep[2])}</textarea></div>
    <label for="f_o">${t('notes')}</label><textarea id="f_o" rows="2">${esc(keep[3])}</textarea>
    <p><b>${t('payment')}:</b> <span id="payLbl">${t(method === 'pickup' ? 'pay_pick' : 'pay_del')}</span></p><div id="sum">${sumHTML(method)}</div>
    <p class="msg err" id="coErr" role="alert"></p><button class="btn">${t('place')}</button><button type="button" class="btn ghost" data-close>${t('close')}</button></form>`;
  $('#co').hidden = false; document.body.style.overflow = 'hidden';
}
function closeCheckout() { $('#co').hidden = true; document.body.style.overflow = ''; }
function submitOrder() {
  const v = id => $('#' + id).value.trim(), method = $('input[name=method]:checked').value;
  const o = {name:v('f_n'), phone:v('f_p'), addr:v('f_a'), notes:v('f_o')};
  if (o.name.length < 2 || !/^\+?[0-9 ()-]{8,16}$/.test(o.phone) || (method === 'delivery' && o.addr.length < 5)) { $('#coErr').textContent = t('req'); return; }
  const sub = subtotal(), fee = feeFor(method, sub), ref = 'LV-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  const lines = Object.entries(cart).map(([id, q]) => `• ${q} × ${find(id).n} — ${money(find(id).price * q)}`).join('\n');
  const msg = `*LAVORA — New order*\nRef: ${ref}\nMethod: ${method === 'pickup' ? 'Pickup' : 'Delivery'}\nName: ${o.name}\nPhone: ${o.phone}\n` + (method === 'delivery' ? `Address: ${o.addr}\n` : '') +
    (o.notes ? `Notes: ${o.notes}\n` : '') + `\nItems:\n${lines}\n\nSubtotal: ${money(sub)}\nDelivery: ${fee ? money(fee) : 'Free'}\n*Total: ${money(sub + fee)}*\nPayment: ${method === 'pickup' ? 'Cash at pickup' : 'Cash on delivery'}`;
  $('#coBox').innerHTML = `<h3>${t('wa_title')}</h3><p><b>${t('ref')}:</b> ${ref}</p><div id="sum">${sumHTML(method)}</div><br><p class="muted">${t('wa_text')}</p><br>
    <a class="btn" id="waGo" target="_blank" rel="noopener" href="https://wa.me/${CFG.WA}?text=${encodeURIComponent(msg)}">${t('wa_btn')}</a> <button type="button" class="btn ghost" data-close>${t('close')}</button>`;
}

/* ---------- 10. EVENTS ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.dataset.add) { addItem(b.dataset.add); const old = b.textContent; b.textContent = '✓'; setTimeout(() => b.textContent = old, 900); }
  if (b.dataset.tab) { cat = b.dataset.tab; renderMenu(); observe(); }
  if (b.dataset.q) changeQty(b.dataset.q, +b.dataset.d);
  if (b.dataset.rm) changeQty(b.dataset.rm, -999);
  if ('checkout' in b.dataset) openCheckout();
  if ('close' in b.dataset) closeCheckout();
  if (b.id === 'waGo') setTimeout(() => { cart = {}; saveCart(); renderCart(); }, 400);   // cart is cleared only when the customer opens WhatsApp
  if (b.closest('#mainNav')) { $('#mainNav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', false); }
});
document.addEventListener('change', e => { if (e.target.name === 'method') { const m = e.target.value;
  $('#addrBox').hidden = m === 'pickup'; $('#payLbl').textContent = t(m === 'pickup' ? 'pay_pick' : 'pay_del'); $('#sum').innerHTML = sumHTML(m); } });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'cof') submitOrder();
  if (e.target.id === 'cf') { const n = $('#cn').value.trim(), m = $('#ce').value.trim(), x = $('#cm').value.trim(), out = $('#cmsg');
    const ok = n.length >= 2 && /^\S+@\S+\.\S+$/.test(m) && x.length >= 5; out.textContent = t(ok ? 'c_ok' : 'c_err'); out.className = 'msg ' + (ok ? 'ok' : 'err'); if (ok) e.target.reset(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { openDrawer(false); closeCheckout(); } });
$('#cartBtn').onclick = () => openDrawer(true); $('#closeCart').onclick = () => openDrawer(false); $('#veil').onclick = () => openDrawer(false);
$('#co').addEventListener('click', e => { if (e.target.id === 'co') closeCheckout(); });
$('#burger').onclick = () => { const o = $('#mainNav').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); };
$('#lang').onchange = e => { lang = e.target.value; applyLang(); };
applyLang();
