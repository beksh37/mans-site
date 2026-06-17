// =============================================
// НАУРЫЗ CAFE — MAIN JAVASCRIPT
// =============================================

// ---- DATA ----
const DISHES = [
  {
    id: 1, nameRu: 'Бешбармак', nameKz: 'Бесбармақ',
    categoryRu: 'Национальная кухня', categoryKz: 'Ұлттық тағам', categoryKey: 'national',
    descRu: 'Отварная говядина с домашней лапшой и луковым соусом',
    descKz: 'Үй лапшасымен және пияз соусымен пісірілген сиыр еті',
    fullDescRu: 'Главное блюдо казахской национальной кухни. Готовится из отборной говядины с длительным томлением, подаётся с домашней лапшой «жайма» и нежным луковым соусом «тузлык». Идеально подходит для семейной трапезы — традиционно подаётся в большом общем блюде.',
    fullDescKz: 'Қазақ ұлттық асханасының бас тағамы. Таңдаулы сиыр етінен ұзақ қайнатып дайындалады, үй лапшасы «жаймамен» және «тұздықпен» беріледі.',
    price: 3200, weight: '450 г', kcal: 680, portions: '2-3',
    badge: 'Хит продаж',
    gradient: 'linear-gradient(135deg, #c8972a 0%, #8B4513 60%, #5a2a0a 100%)',
    emoji: '🍖',
    ingredients: 'говядина (грудинка), мука высшего сорта, репчатый лук, морковь, лавровый лист, чёрный перец, соль, зелень',
    cookTime: '25 мин'
  },
  {
    id: 2, nameRu: 'Манты домашние', nameKz: 'Үй мантысы',
    categoryRu: 'Национальная кухня', categoryKz: 'Ұлттық тағам', categoryKey: 'national',
    descRu: 'С говядиной и луком, приготовлены на пару, 5 шт.',
    descKz: 'Сиыр еті мен пиязбен, бу арқылы пісірілген, 5 дана',
    fullDescRu: 'Традиционные казахские манты с сочной начинкой из говядины и репчатого лука. Тесто раскатывается вручную. Подаются со сметаной или катыком.',
    fullDescKz: 'Сиыр еті мен пиязды шырынды толтырғышпен дәстүрлі қазақ мантысы. Қамыр қолмен илейді. Сметанамен немесе қатықпен беріледі.',
    price: 1800, weight: '5×80 г', kcal: 520, portions: '1-2',
    gradient: 'linear-gradient(135deg, #8B4513 0%, #6b2f00 100%)',
    emoji: '🥟', cookTime: '20 мин',
    ingredients: 'мука, говядина, репчатый лук, соль, перец'
  },
  {
    id: 3, nameRu: 'Куырдак', nameKz: 'Қуырдақ',
    categoryRu: 'Национальная кухня', categoryKz: 'Ұлттық тағам', categoryKey: 'national',
    descRu: 'Жаркое по-казахски из барашка с картофелем и луком',
    descKz: 'Қазақша бараннан картоп пен пиязбен жасалған қуырдақ',
    fullDescRu: 'Традиционное казахское блюдо из субпродуктов и мяса барашка, обжаренных с картофелем и луком. Ароматное, сытное блюдо с богатым вкусом.',
    fullDescKz: 'Дәстүрлі қазақ тағамы — бараннан картоп пен пиязбен қуырылған жемсаулар мен ет.',
    price: 2600, weight: '350 г', kcal: 740, portions: '1',
    gradient: 'linear-gradient(135deg, #c8601a 0%, #8B1A1A 100%)',
    emoji: '🥘', cookTime: '30 мин',
    ingredients: 'баранина, картофель, лук, перец, зелень, растительное масло'
  },
  {
    id: 4, nameRu: 'Лагман', nameKz: 'Лағман',
    categoryRu: 'Горячие блюда', categoryKz: 'Ыстық тағамдар', categoryKey: 'hot',
    descRu: 'Тянутая лапша с говядиной и овощами в наваристом бульоне',
    descKz: 'Сиыр еті мен көкөністері бар тартылған лапша',
    fullDescRu: 'Среднеазиатское блюдо с тянутой вручную лапшой и говядиной. Густой, ароматный бульон с томатами, болгарским перцем и зеленью.',
    fullDescKz: 'Орта Азия тағамы — қолмен тартылған лапша мен сиыр еті. Қою, хош иісті сорпа.',
    price: 2400, weight: '400 г', kcal: 620, portions: '1',
    gradient: 'linear-gradient(135deg, #c87820 0%, #8B4513 100%)',
    emoji: '🍜', cookTime: '25 мин',
    ingredients: 'мука, говядина, лук, болгарский перец, томаты, морковь, чеснок, зелень'
  },
  {
    id: 5, nameRu: 'Салат «Цезарь»', nameKz: 'Цезарь салаты',
    categoryRu: 'Салаты', categoryKz: 'Салаттар', categoryKey: 'salads',
    descRu: 'Куриное филе, листья романо, пармезан, сухарики, соус',
    descKz: 'Тауық еті, романо жапырақтары, пармезан, сухарики, соус',
    fullDescRu: 'Классический салат с хрустящим куриным филе, свежими листьями романо, тертым пармезаном и домашними гренками. Заправлен фирменным соусом «Цезарь».',
    fullDescKz: 'Класикалық салат — хрустящий тауық еті, романо жапырақтары, пармезан және үй гренкалары.',
    price: 1950, weight: '220 г', kcal: 420, portions: '1',
    gradient: 'linear-gradient(135deg, #5a7a3a 0%, #3a5a2a 100%)',
    emoji: '🥗', cookTime: '10 мин',
    ingredients: 'куриное филе, романо, пармезан, гренки, соус цезарь, оливковое масло'
  },
  {
    id: 6, nameRu: 'Баурсаки', nameKz: 'Бауырсақтар',
    categoryRu: 'Выпечка', categoryKz: 'Нан-тоқаш', categoryKey: 'bakery',
    descRu: 'Традиционные жареные пышки к чаю, 8 шт.',
    descKz: 'Шайға арналған дәстүрлі қуырылған бауырсақтар, 8 дана',
    fullDescRu: 'Пышные жареные пончики из дрожжевого теста — традиционное казахское угощение к чаю. Золотистые, мягкие внутри. Подаются с каймаком или мёдом.',
    fullDescKz: 'Ашытқы қамырынан жасалған жұмсақ бауырсақтар. Қаймақ немесе балмен беріледі.',
    price: 650, weight: '200 г', kcal: 480, portions: '1',
    gradient: 'linear-gradient(135deg, #d4a020 0%, #b07820 100%)',
    emoji: '🍩', cookTime: '15 мин',
    ingredients: 'мука, дрожжи, яйца, молоко, сахар, соль, растительное масло'
  },
  {
    id: 7, nameRu: 'Шорпа', nameKz: 'Шорпа',
    categoryRu: 'Супы', categoryKz: 'Сорпалар', categoryKey: 'soups',
    descRu: 'Наваристый бульон из баранины с овощами и зеленью',
    descKz: 'Бараннан жасалған қою сорпа, көкөністермен және шөппен',
    fullDescRu: 'Традиционный казахский суп на основе крепкого бараньего бульона. Готовится долго, на медленном огне. В составе: баранина, картофель, морковь, лук, зелень.',
    fullDescKz: 'Дәстүрлі қазақ сорпасы — бараннан ұзақ қайнатылған. Картоп, сәбіз, пияз, шөп.',
    price: 1400, weight: '400 г', kcal: 380, portions: '1',
    gradient: 'linear-gradient(135deg, #7a5a20 0%, #4a3010 100%)',
    emoji: '🍲', cookTime: '15 мин',
    ingredients: 'баранина, картофель, морковь, лук, зелень, соль, перец'
  },
  {
    id: 8, nameRu: 'Стейк Рибай', nameKz: 'Рибай стейк',
    categoryRu: 'Горячие блюда', categoryKz: 'Ыстық тағамдар', categoryKey: 'hot',
    descRu: 'Мраморная говядина, прожарка по вашему выбору',
    descKz: 'Мраморлы сиыр еті, сіздің таңдауыңызбен пісіру',
    fullDescRu: 'Сочный стейк из мраморной говядины на гриле. Степень прожарки по вашему выбору: rare, medium rare, medium, well done. Подаётся с гарниром.',
    fullDescKz: 'Грильде пісірілген мраморлы сиыр еті стейкі. Пісіру деңгейін таңдайсыз.',
    price: 5800, weight: '300 г', kcal: 680, portions: '1',
    gradient: 'linear-gradient(135deg, #4a3a2a 0%, #2a1a10 100%)',
    emoji: '🥩', cookTime: '20 мин',
    ingredients: 'мраморная говядина, оливковое масло, розмарин, тимьян, соль, перец, чеснок'
  },
  {
    id: 9, nameRu: 'Медовик', nameKz: 'Бал торты',
    categoryRu: 'Десерты', categoryKz: 'Десерттер', categoryKey: 'desserts',
    descRu: 'Классический торт с медовыми коржами и сметанным кремом',
    descKz: 'Бал бесін және сметаналы кремімен классикалық торт',
    fullDescRu: 'Нежный торт с тонкими медовыми коржами и воздушным сметанным кремом. Рецепт от нашего кондитера. Торт пропитывается в течение суток.',
    fullDescKz: 'Жұқа бал бесімен және жеңіл сметаналы кремімен жұмсақ торт. Кондитеріміздің рецепті.',
    price: 1200, weight: '150 г', kcal: 480, portions: '1',
    gradient: 'linear-gradient(135deg, #d4a020 0%, #a07010 100%)',
    emoji: '🍰', cookTime: '5 мин',
    badge: 'Новое',
    ingredients: 'мёд, мука, яйца, сметана, масло, сода, сахар'
  },
  {
    id: 10, nameRu: 'Чай казахский', nameKz: 'Қазақша шай',
    categoryRu: 'Напитки', categoryKz: 'Сусындар', categoryKey: 'drinks',
    descRu: 'С молоком, по-казахски, в пиале',
    descKz: 'Сүтпен, қазақша, пиаладан',
    fullDescRu: 'Традиционный казахский чай с молоком, поданный в пиале. Чёрный чай высшего сорта, молоко, соль по желанию.',
    fullDescKz: 'Пиаладан берілген сүтті дәстүрлі қазақша шай. Жоғары сапалы қара шай, сүт.',
    price: 350, weight: '300 мл', kcal: 80, portions: '1',
    gradient: 'linear-gradient(135deg, #4a6a8a 0%, #2a4060 100%)',
    emoji: '🍵', cookTime: '5 мин',
    ingredients: 'чай чёрный, молоко, вода, соль (по желанию)'
  },
  {
    id: 11, nameRu: 'Плов по-казахски', nameKz: 'Қазақша палау',
    categoryRu: 'Горячие блюда', categoryKz: 'Ыстық тағамдар', categoryKey: 'hot',
    descRu: 'Рис с бараниной, морковью и чесноком, томлёный в казане',
    descKz: 'Баранмен, сәбізбен және сарымсақпен, қазанда қайнатылған күріш',
    fullDescRu: 'Ароматный плов из длиннозерного риса с сочной бараниной. Готовится в казане на открытом огне. В составе: рис, баранина, морковь, лук, чеснок, зира.',
    fullDescKz: 'Шырынды баранмен хош иісті ұзын дәнді күріш палауы. Қазанда ашық отта пісіріледі.',
    price: 2200, weight: '400 г', kcal: 720, portions: '1',
    gradient: 'linear-gradient(135deg, #b87820 0%, #7a4a10 100%)',
    emoji: '🍚', cookTime: '20 мин',
    ingredients: 'рис, баранина, морковь, лук, чеснок, зира, растительное масло, соль'
  },
  {
    id: 12, nameRu: 'Самса', nameKz: 'Самса',
    categoryRu: 'Выпечка', categoryKz: 'Нан-тоқаш', categoryKey: 'bakery',
    descRu: 'Слоёное тесто с мясной начинкой, запечённая в тандыре',
    descKz: 'Тандырда пісірілген ет толтырғышты қабатты қамыр',
    fullDescRu: 'Хрустящая самса из слоёного теста с сочной мясной начинкой. Запекается в традиционном тандыре. Подаётся горячей.',
    fullDescKz: 'Шырынды ет толтырғышты хрустящий самса. Дәстүрлі тандырда пісіріледі.',
    price: 450, weight: '150 г', kcal: 380, portions: '1',
    gradient: 'linear-gradient(135deg, #c8a030 0%, #8B6010 100%)',
    emoji: '🥐', cookTime: '5 мин',
    ingredients: 'мука слоёная, говядина/баранина, лук, соль, перец, масло'
  }
];

const CATEGORIES = [
  { keyRu: 'Все категории', keyKz: 'Барлық санат', key: 'all', count: 112 },
  { keyRu: 'Национальная кухня', keyKz: 'Ұлттық тағам', key: 'national', count: 16 },
  { keyRu: 'Горячие блюда', keyKz: 'Ыстық тағамдар', key: 'hot', count: 22 },
  { keyRu: 'Салаты', keyKz: 'Салаттар', key: 'salads', count: 16 },
  { keyRu: 'Супы', keyKz: 'Сорпалар', key: 'soups', count: 9 },
  { keyRu: 'Выпечка', keyKz: 'Нан-тоқаш', key: 'bakery', count: 12 },
  { keyRu: 'Напитки', keyKz: 'Сусындар', key: 'drinks', count: 24 },
  { keyRu: 'Десерты', keyKz: 'Десерттер', key: 'desserts', count: 11 }
];

const GALLERY_ITEMS = [
  { cat: 'food', emoji: '🍖', label: 'Бешбармак', gradient: 'linear-gradient(135deg,#c8972a,#5a2a0a)' },
  { cat: 'food', emoji: '🥟', label: 'Манты домашние', gradient: 'linear-gradient(135deg,#8B4513,#3d1f00)' },
  { cat: 'food', emoji: '🥘', label: 'Куырдак', gradient: 'linear-gradient(135deg,#c8601a,#8B1A1A)' },
  { cat: 'interior', emoji: '🏮', label: 'Главный зал', gradient: 'linear-gradient(135deg,#4a3020,#1a1008)' },
  { cat: 'interior', emoji: '👑', label: 'VIP-зал', gradient: 'linear-gradient(135deg,#3a2a50,#1a1030)' },
  { cat: 'interior', emoji: '🌿', label: 'Летняя терраса', gradient: 'linear-gradient(135deg,#3a5a2a,#1a3a10)' },
  { cat: 'food', emoji: '🍜', label: 'Лагман', gradient: 'linear-gradient(135deg,#c87820,#5a3010)' },
  { cat: 'food', emoji: '🥗', label: 'Салат Цезарь', gradient: 'linear-gradient(135deg,#5a7a3a,#2a4a1a)' },
  { cat: 'events', emoji: '🎉', label: 'День рождения', gradient: 'linear-gradient(135deg,#8B1A1A,#3a0808)' },
  { cat: 'events', emoji: '💍', label: 'Свадьба', gradient: 'linear-gradient(135deg,#c8a030,#7a5010)' },
  { cat: 'food', emoji: '🍰', label: 'Медовик', gradient: 'linear-gradient(135deg,#d4a020,#7a5010)' },
  { cat: 'events', emoji: '🥂', label: 'Корпоратив', gradient: 'linear-gradient(135deg,#4a6a8a,#1a3050)' }
];

// ---- STATE ----
let currentLang = 'ru';
let currentCategory = 'all';
let currentGalleryFilter = 'all';
let currentGalleryIndex = 0;
let selectedZone = 'main';
let heroSlide = 0;

// ---- LANG ----
function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.toLowerCase() === (lang === 'ru' ? 'рус' : 'каз'));
  });
  document.querySelectorAll('[data-ru]').forEach(el => {
    const key = lang === 'ru' ? 'ru' : 'kz';
    if (el.dataset[key]) el.textContent = el.dataset[key];
  });
  // Re-render dynamic content
  if (document.getElementById('popularDishes')) renderPopular();
  if (document.getElementById('menuGrid')) renderMenu();
  if (document.getElementById('categoryFilters')) renderCategoryFilters();
  if (document.getElementById('galleryGrid')) renderGallery();
}

// ---- MOBILE MENU ----
function toggleMenu() {
  document.getElementById('mainNav').classList.toggle('open');
}
document.addEventListener('click', e => {
  const nav = document.getElementById('mainNav');
  if (nav && !nav.contains(e.target) && !e.target.closest('.burger')) {
    nav.classList.remove('open');
  }
});

// ---- HERO SLIDER ----
function setSlide(n) {
  heroSlide = n;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === n));
}
setInterval(() => { setSlide((heroSlide + 1) % 3); }, 5000);

// ---- RENDER POPULAR DISHES (homepage) ----
function renderPopular() {
  const el = document.getElementById('popularDishes');
  if (!el) return;
  const popular = DISHES.slice(0, 6);
  el.innerHTML = popular.map(d => `
    <div class="dish-card" onclick="openDishModal(${d.id})">
      <div class="dish-img" style="background:${d.gradient}">
        <span>${d.emoji}</span>
        ${d.badge ? `<div class="dish-img-label">${d.badge}</div>` : ''}
      </div>
      <div class="dish-body">
        <div class="dish-name">${currentLang === 'ru' ? d.nameRu : d.nameKz}</div>
        <div class="dish-desc">${currentLang === 'ru' ? d.descRu : d.descKz}</div>
        <div>
          <span class="dish-price">${d.price.toLocaleString()} ₸</span>
          <span class="dish-weight">${d.weight}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- RENDER CATEGORY FILTERS ----
function renderCategoryFilters() {
  const el = document.getElementById('categoryFilters');
  if (!el) return;
  el.innerHTML = CATEGORIES.map(c => `
    <button class="cat-btn ${currentCategory === c.key ? 'active' : ''}"
      onclick="setCategory('${c.key}', this)">
      ${currentLang === 'ru' ? c.keyRu : c.keyKz}
      <span class="cat-count">${c.count}</span>
    </button>
  `).join('');
}

// ---- RENDER MENU ----
function renderMenu() {
  const el = document.getElementById('menuGrid');
  if (!el) return;
  const filtered = currentCategory === 'all'
    ? DISHES
    : DISHES.filter(d => d.categoryKey === currentCategory);
  el.innerHTML = filtered.map(d => `
    <div class="menu-item" onclick="openDishModal(${d.id})">
      <div class="menu-item-img" style="background:${d.gradient}">
        <span>${d.emoji}</span>
      </div>
      <div class="menu-item-info">
        <div class="menu-item-name">${currentLang === 'ru' ? d.nameRu : d.nameKz}</div>
        <div class="menu-item-name-kz">${currentLang === 'ru' ? d.nameKz : d.nameRu}</div>
        <div class="menu-item-desc">${currentLang === 'ru' ? d.descRu : d.descKz}</div>
        <div class="menu-item-footer">
          <span class="menu-item-price">${d.price.toLocaleString()} ₸</span>
          <span class="menu-item-weight">${d.weight}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function setCategory(key, btn) {
  currentCategory = key;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu();
}

// ---- DISH MODAL ----
function openDishModal(id) {
  const d = DISHES.find(x => x.id === id);
  if (!d) return;
  const modal = document.getElementById('dishModal');
  if (!modal) return;

  document.getElementById('modalImg').style.background = d.gradient;
  document.getElementById('modalImg').innerHTML = `<span style="font-size:64px">${d.emoji}</span>`;

  const badges = [];
  if (d.badge) badges.push(`<span class="badge badge-hot">${d.badge}</span>`);
  badges.push(`<span class="badge badge-cat">${currentLang === 'ru' ? d.categoryRu : d.categoryKz}</span>`);
  if (d.cookTime) badges.push(`<span class="badge badge-time">⏱ ${d.cookTime}</span>`);
  document.getElementById('modalBadges').innerHTML = badges.join('');

  document.getElementById('modalTitle').textContent = currentLang === 'ru' ? d.nameRu : d.nameKz;
  document.getElementById('modalSubtitle').textContent = currentLang === 'ru' ? d.descRu : d.descKz;
  document.getElementById('modalDesc').textContent = currentLang === 'ru' ? d.fullDescRu : d.fullDescKz;

  document.getElementById('modalMeta').innerHTML = `
    <div class="modal-meta-title">${currentLang === 'ru' ? 'Состав' : 'Құрамы'}:</div>
    <div class="modal-meta-val">${d.ingredients}</div>
    <div class="modal-meta-stats">
      <div class="modal-meta-stat">
        <span class="modal-meta-stat-num">${d.weight}</span>
        <span class="modal-meta-stat-label">${currentLang === 'ru' ? 'вес порции' : 'порция салмағы'}</span>
      </div>
      <div class="modal-meta-stat">
        <span class="modal-meta-stat-num">${d.kcal}</span>
        <span class="modal-meta-stat-label">${currentLang === 'ru' ? 'ккал' : 'ккал'}</span>
      </div>
      ${d.portions ? `<div class="modal-meta-stat">
        <span class="modal-meta-stat-num">${d.portions}</span>
        <span class="modal-meta-stat-label">${currentLang === 'ru' ? 'порции' : 'порция'}</span>
      </div>` : ''}
    </div>
  `;
  document.getElementById('modalPrice').textContent = `${d.price.toLocaleString()} ₸`;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeDishModal(e) {
  if (e.target === e.currentTarget) closeDishModalBtn();
}
function closeDishModalBtn() {
  const modal = document.getElementById('dishModal');
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeDishModalBtn();
    closeSuccessModal();
    closeLightbox();
  }
});

// ---- GALLERY ----
function renderGallery() {
  const el = document.getElementById('galleryGrid');
  if (!el) return;
  const items = currentGalleryFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(g => g.cat === currentGalleryFilter);
  el.innerHTML = items.map((g, i) => `
    <div class="gallery-item" onclick="openLightbox(${i})" data-cat="${g.cat}">
      <div class="gal-inner" style="background:${g.gradient}">
        <span>${g.emoji}</span>
      </div>
      <div class="gal-label">${g.label}</div>
      <div class="gal-overlay">🔍</div>
    </div>
  `).join('');
}

function filterGallery(cat, btn) {
  currentGalleryFilter = cat;
  document.querySelectorAll('.gal-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGallery();
}

// ---- LIGHTBOX ----
function openLightbox(idx) {
  currentGalleryIndex = idx;
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const filtered = currentGalleryFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(g => g.cat === currentGalleryFilter);
  const item = filtered[idx];
  document.getElementById('lbContent').innerHTML = `
    <div style="width:100%;height:100%;background:${item.gradient};display:flex;align-items:center;justify-content:center;font-size:80px;border-radius:8px;">
      ${item.emoji}
    </div>`;
  lb.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) { lb.style.display = 'none'; document.body.style.overflow = ''; }
}
function lbPrev(e) {
  e.stopPropagation();
  const items = currentGalleryFilter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.cat === currentGalleryFilter);
  currentGalleryIndex = (currentGalleryIndex - 1 + items.length) % items.length;
  openLightbox(currentGalleryIndex);
}
function lbNext(e) {
  e.stopPropagation();
  const items = currentGalleryFilter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.cat === currentGalleryFilter);
  currentGalleryIndex = (currentGalleryIndex + 1) % items.length;
  openLightbox(currentGalleryIndex);
}

// ---- BOOKING ----
function selectZone(el, zone) {
  selectedZone = zone;
  document.querySelectorAll('.zone-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function submitBooking() {
  const name = document.getElementById('bookName')?.value.trim();
  const phone = document.getElementById('bookPhone')?.value.trim();
  const email = document.getElementById('bookEmail')?.value.trim();
  const date = document.getElementById('bookDate')?.value;
  const time = document.getElementById('bookTime')?.value;
  const guests = document.getElementById('bookGuests')?.value;
  const agree = document.getElementById('bookAgree')?.checked;

  if (!name || !phone || !email || !date || !time || !guests) {
    showNotification('Пожалуйста, заполните все обязательные поля', 'error');
    return;
  }
  if (!agree) {
    showNotification('Необходимо согласие на обработку данных', 'error');
    return;
  }
  const zoneNames = { main: 'Общий зал', vip: 'VIP-зал', terrace: 'Терраса' };
  const occasion = document.getElementById('bookOccasion')?.value;
  const successText = `Уважаемый(-ая) ${name}! Ваша бронь на ${date} в ${time} (${zoneNames[selectedZone]}, ${guests}${occasion ? ', ' + occasion : ''}) принята. Мы свяжемся с вами по номеру ${phone} в течение 15 минут.`;
  document.getElementById('successText').textContent = successText;
  document.getElementById('successModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
  const m = document.getElementById('successModal');
  if (m) { m.style.display = 'none'; document.body.style.overflow = ''; }
}

// ---- NOTIFICATION TOAST ----
function showNotification(msg, type = 'info') {
  let toast = document.getElementById('toastMsg');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastMsg';
    toast.style.cssText = `
      position:fixed;bottom:24px;left:50%;transform:translateX(-50%);
      background:${type === 'error' ? '#c0392b' : '#27ae60'};
      color:#fff;padding:12px 24px;border-radius:8px;font-size:15px;
      z-index:99999;box-shadow:0 4px 20px rgba(0,0,0,0.3);max-width:80vw;text-align:center;
      animation:slideUp 0.3s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = type === 'error' ? '#c0392b' : '#27ae60';
  toast.style.display = 'block';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.display = 'none'; }, 3500);
}

// ---- PHONE FORMAT ----
document.addEventListener('input', e => {
  if (e.target.id === 'bookPhone') {
    let v = e.target.value.replace(/\D/g, '');
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (v.startsWith('7') && v.length > 1) {
      v = '+7 (' + v.slice(1, 4) + (v.length > 4 ? ') ' + v.slice(4, 7) : '') +
        (v.length > 7 ? '-' + v.slice(7, 9) : '') + (v.length > 9 ? '-' + v.slice(9, 11) : '');
    }
    e.target.value = v;
  }
});

// ---- SET MIN DATE FOR BOOKING ----
function setMinDate() {
  const dateInput = document.getElementById('bookDate');
  if (dateInput) {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    dateInput.min = today.toISOString().split('T')[0];
    dateInput.value = today.toISOString().split('T')[0];
  }
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  renderPopular();
  renderCategoryFilters();
  renderMenu();
  renderGallery();
  setMinDate();
  // Fade in on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.dish-card, .menu-item, .feature-card, .hall-card, .package-card, .team-card, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(el);
  });
});
