import { DianaFloraScene } from './scene.js';

/* ==========================================================================
   REAL DIANA FLORA (ULAN-UDE) DATA
   ========================================================================== */
const PRODUCTS = [
  {
    id: 'pudrovy-shelk',
    name: 'Пудровый шёлк',
    tags: ['author', 'pastel'],
    occasions: ['romance', 'birthday', 'thanks'],
    palette: 'pastel',
    basePrice: 4000,
    oldPrice: null,
    badge: 'ХИТ ПРОДАЖ',
    isSale: false,
    image: './assets/pudrovy-shelk.jpg',
    composition: 'Воздушная гортензия, кремовые французские розы, нежная эустома, эвкалипт и матовая жемчужная упаковка.',
    deliveryNote: 'Соберём за 25 мин',
    sizes: [
      { key: 'S', label: 'S · 35 см', mult: 1.0, detail: 'Компактный изящный формат' },
      { key: 'M', label: 'M · 45 см', mult: 1.3, detail: 'Пышный авторский объём' },
      { key: 'L', label: 'L · 55 см', mult: 1.65, detail: 'Впечатляющий премиум-букет' },
    ],
  },
  {
    id: 'malinovy-barhat',
    name: 'Малиновый бархат',
    tags: ['author', 'crimson'],
    occasions: ['romance', 'birthday', 'newyear'],
    palette: 'crimson',
    basePrice: 4000,
    oldPrice: null,
    badge: 'ВЫБОР ФЛОРИСТА',
    isSale: false,
    image: './assets/malinovy-barhat.jpg',
    composition: 'Малиновые кустовые розы, бордовый ранункулюс, розовый диантус, свежий эвкалипт и алая шёлковая лента.',
    deliveryNote: 'В наличии сейчас',
    sizes: [
      { key: 'S', label: 'S · 35 см', mult: 1.0, detail: 'Классический размер' },
      { key: 'M', label: 'M · 45 см', mult: 1.3, detail: 'Увеличенный состав (+30%)' },
      { key: 'L', label: 'L · 55 см', mult: 1.65, detail: 'Гранд-букет на торжество' },
    ],
  },
  {
    id: 'winter-ilex',
    name: 'Зимний набор: Илекс, ваза и секатор',
    tags: ['winter', 'crimson'],
    occasions: ['newyear', 'thanks', 'birthday'],
    palette: 'winter',
    basePrice: 4600,
    oldPrice: null,
    badge: 'НОВЫЙ ГОД',
    isSale: false,
    image: './assets/winter-ilex.jpg',
    composition: 'Яркие ветки зимнего илекса (3 шт.), ароматный нобилис, стеклянная ваза-цилиндр и профессиональный секатор.',
    deliveryNote: 'Стоит до 3 недель',
    sizes: [
      { key: 'S', label: '3 ветки', mult: 1.0, detail: 'Илекс 3 шт. + ваза + секатор' },
      { key: 'M', label: '5 веток', mult: 1.28, detail: 'Илекс 5 шт. + нобилис + ваза + секатор' },
      { key: 'L', label: '7 веток', mult: 1.55, detail: 'Пышная зимняя композиция + ваза + секатор' },
    ],
  },
  {
    id: 'tri-akkorda',
    name: 'Три аккорда любви',
    tags: ['author', 'sale', 'crimson'],
    occasions: ['romance', 'birthday', 'newyear'],
    palette: 'crimson',
    basePrice: 9750,
    oldPrice: 12200,
    badge: '−20%',
    isSale: true,
    image: './assets/tri-akkorda.jpg',
    composition: 'Премиальный авторский букет из бархатных садовых роз, кремовых пионовидных роз, белых ранункулюсов и эвкалипта.',
    deliveryNote: 'Свободен к доставке',
    sizes: [
      { key: 'S', label: 'M · Стандарт', mult: 1.0, detail: 'Роскошный букет (как на фото)' },
      { key: 'M', label: 'L · Пышный', mult: 1.25, detail: 'На 25% больше садовых роз' },
      { key: 'L', label: 'XL · Вау', mult: 1.55, detail: 'Максимальный премиум-объём' },
    ],
  },
  {
    id: 'roses-17',
    name: 'Букет из 17 красных роз',
    tags: ['roses', 'crimson'],
    occasions: ['romance', 'birthday'],
    palette: 'crimson',
    basePrice: 6400,
    oldPrice: null,
    badge: 'ЭКВАДОР 60 СМ',
    isSale: false,
    image: './assets/roses-17.jpg',
    composition: '17 бархатных эквадорских роз с крупным бутоном, свежая зелень, стильная матовая упаковка и атласная лента.',
    deliveryNote: 'Классика в наличии',
    sizes: [
      { key: 'S', label: '17 роз', mult: 1.0, detail: '17 эквадорских роз' },
      { key: 'M', label: '25 роз', mult: 1.42, detail: '25 эквадорских роз' },
      { key: 'L', label: '51 роза', mult: 2.49, detail: '51 красная роза (15 950 ₽)' },
    ],
  },
  {
    id: 'alstroemeria-9',
    name: 'Нежная гармония',
    tags: ['author', 'pastel', 'sale'],
    occasions: ['romance', 'thanks', 'birthday'],
    palette: 'pastel',
    basePrice: 3450,
    oldPrice: 4300,
    badge: '−20%',
    isSale: true,
    image: './assets/pudrovy-shelk.jpg',
    composition: 'Воздушная композиция с французскими розами, эустомой, нежной зеленью и шёлковой лентой — лёгкий комплимент.',
    deliveryNote: 'До 3 500 ₽',
    sizes: [
      { key: 'S', label: 'S · Лёгкий', mult: 1.0, detail: 'Нежный букет-комплимент' },
      { key: 'M', label: 'M · Средний', mult: 1.35, detail: 'Пышный букет на праздник' },
      { key: 'L', label: 'L · Большой', mult: 1.75, detail: 'Объёмный праздничный формат' },
    ],
  },
];

const ADDONS = [
  { id: 'card', name: 'Открытка с вашей подписью', price: 50 },
  { id: 'raffaello', name: 'Конфеты Raffaello (150 г)', price: 900 },
  { id: 'balloons', name: 'Воздушные шары с гелием (5 шт.)', price: 1050 },
];

const DELIVERY_ZONES = [
  { id: 'z1', price: 450, districts: 'Центр Улан-Удэ, Шишковка, Октябрь, Ж/Д, ПВЗ, Элеватор, Кирзавод' },
  { id: 'z2', price: 550, districts: 'Аршан, Стрелка, Мелькомбинат, Мясокомбинат, Комушка, Солнечный, 100-е кварталы' },
  { id: 'z3', price: 650, districts: 'Зеленхоз, Полигон, Машзавод, Загорск, Зелёный, Стеклозавод, Дивизионная' },
  { id: 'z4', price: 750, districts: 'Левый берег, Бурвод, Восточный, Светлый, Матросова, Площадка, Гавань' },
  { id: 'z5', price: 850, districts: 'Поселье, Исток, Солдатский, Сужа, Нурселение, Сокол, Вахмистрово, Сотниково, Тулунжа' },
  { id: 'z6', price: 950, districts: 'Спиртзаводская трасса, Тальцы, Гурульба, Зверосовхоз, Эрхирик, Нижний Саянтуй, Аэропорт' },
  { id: 'z7', price: 1050, districts: 'Хойтобэе, Нижняя Иволга, Вознесеновка' },
  { id: 'z8', price: 1200, districts: 'Иволга, ДНТ Кедр' },
  { id: 'z9', price: 1350, districts: 'Звёздный, Сосновый бор' },
];

/* ==========================================================================
   SYNTHESIZED TACTILE WEB AUDIO CLICKS (OPTIONAL)
   ========================================================================== */
class TactileAudio {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }
  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled && !this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.enabled) this.playTick(540, 0.045);
    return this.enabled;
  }
  playTick(freq = 480, dur = 0.04) {
    if (!this.enabled || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.45, this.ctx.currentTime + dur);
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + dur);
  }
}

const audio = new TactileAudio();

/* ==========================================================================
   STOREFRONT STATE
   ========================================================================== */
const state = {
  category: 'all',
  selectedSizeByProduct: {},
  cart: [],
  selectedAddons: new Set(['card']),
  fulfillment: 'delivery',
  selectedZoneId: 'z1',
  pickupStudio: 'ул. Балтахинова, 36',
  deliverySlot: 'Ближайшая (в течение 1 часа)',
  isSurprise: false,
  customerPhone: '',
  recipientAddress: '',
  cardMessage: '',
  orderSubmitted: null,
  quiz: { occasion: 'romance', budget: 'mid', palette: 'any' },
};
PRODUCTS.forEach(p => { state.selectedSizeByProduct[p.id] = p.sizes[0].key; });

function formatPrice(num) {
  return Math.round(num).toLocaleString('ru-RU') + ' ₽';
}

function getProductPrice(product, sizeKey) {
  const size = product.sizes.find(s => s.key === sizeKey) || product.sizes[0];
  if (product.id === 'roses-17' && sizeKey === 'L') return 15950;
  return Math.round((product.basePrice * size.mult) / 50) * 50;
}

function getProductOldPrice(product, sizeKey) {
  if (!product.oldPrice) return null;
  const size = product.sizes.find(s => s.key === sizeKey) || product.sizes[0];
  return Math.round((product.oldPrice * size.mult) / 50) * 50;
}

function showRevealToast(badge, text) {
  const el = document.getElementById('revealToast');
  document.getElementById('revealToastBadge').textContent = badge;
  document.getElementById('revealToastText').textContent = text;
  el.classList.remove('hidden');
  clearTimeout(showRevealToast._t);
  showRevealToast._t = setTimeout(() => el.classList.add('hidden'), 3400);
}

/* ==========================================================================
   CATALOG, ZONES, CART & MODALS
   ========================================================================== */
function getCartQty(productId, sizeKey) {
  const f = state.cart.find(c => c.productId === productId && c.sizeKey === sizeKey);
  return f ? f.qty : 0;
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const list = PRODUCTS.filter(p => state.category === 'all' || p.tags.includes(state.category));

  grid.innerHTML = list.map(p => {
    const activeSize = state.selectedSizeByProduct[p.id];
    const price = getProductPrice(p, activeSize);
    const oldPrice = getProductOldPrice(p, activeSize);
    const qty = getCartQty(p.id, activeSize);

    return `
      <article class="bouquet-card">
        <div class="card-media" data-action="quickview" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async" />
          ${p.badge ? `<span class="card-badge ${p.isSale ? 'card-badge--sale' : ''}">${p.badge}</span>` : ''}
        </div>
        <div class="card-body">
          <div class="card-kicker">● ${p.deliveryNote} · ФОТО ДО ОТПРАВКИ</div>
          <h3 class="card-title" data-action="quickview" data-id="${p.id}">${p.name}</h3>
          <p class="card-composition">${p.composition}</p>

          <div class="size-switcher">
            ${p.sizes.map(s => `
              <button type="button" class="size-btn ${s.key === activeSize ? 'active' : ''}" data-action="size" data-id="${p.id}" data-size="${s.key}">
                ${s.label}
              </button>
            `).join('')}
          </div>

          <div class="card-footer">
            <div class="price-block">
              ${oldPrice ? `<span class="price-old">${formatPrice(oldPrice)}</span>` : ''}
              <span class="price-current">${formatPrice(price)}</span>
            </div>
            ${qty > 0 ? `
              <div class="qty-control">
                <button type="button" class="qty-btn" data-action="dec" data-id="${p.id}" data-size="${activeSize}">−</button>
                <span class="qty-val">${qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${p.id}" data-size="${activeSize}">+</button>
              </div>
            ` : `
              <button type="button" class="card-add-btn" data-action="add" data-id="${p.id}" data-size="${activeSize}">В корзину</button>
            `}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderDeliveryZones(query = '') {
  const list = document.getElementById('zonesList');
  const q = query.trim().toLowerCase();
  const matches = DELIVERY_ZONES.filter(z => !q || z.districts.toLowerCase().includes(q));

  list.innerHTML = matches.length
    ? matches.map(z => `
        <div class="zone-row ${z.id === state.selectedZoneId || (q && matches.length <= 2) ? 'highlighted' : ''}" data-zone-pick="${z.id}">
          <span>${z.districts}</span>
          <span class="zone-price">${formatPrice(z.price)}</span>
        </div>
      `).join('')
    : `<div class="zone-row"><span>Уточним тариф за 2 минуты: +7 (924) 458-65-86</span></div>`;

  list.querySelectorAll('[data-zone-pick]').forEach(row => {
    row.onclick = () => {
      state.selectedZoneId = row.dataset.zonePick;
      const z = DELIVERY_ZONES.find(x => x.id === state.selectedZoneId);
      audio.playTick(560, 0.035);
      renderDeliveryZones(document.getElementById('districtSearch').value);
      showRevealToast('ДОСТАВКА', `Выбран тариф ${formatPrice(z.price)} · Улан-Удэ`);
    };
  });
}

function getCartTotals() {
  let itemsSum = 0;
  let totalCount = 0;
  state.cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.productId);
    itemsSum += getProductPrice(p, item.sizeKey) * item.qty;
    totalCount += item.qty;
  });
  let addonsSum = 0;
  if (totalCount > 0) {
    ADDONS.forEach(a => { if (state.selectedAddons.has(a.id)) addonsSum += a.price; });
  }
  const zone = DELIVERY_ZONES.find(z => z.id === state.selectedZoneId) || DELIVERY_ZONES[0];
  const deliveryFee = totalCount > 0 && state.fulfillment === 'delivery' ? zone.price : 0;
  const grandTotal = itemsSum + addonsSum + deliveryFee;
  const udsBonus = Math.round(grandTotal * 0.05);
  return { itemsSum, addonsSum, deliveryFee, grandTotal, totalCount, udsBonus, zone };
}

function updateHeaderCart() {
  const { itemsSum, totalCount } = getCartTotals();
  document.getElementById('headerCartCount').textContent = totalCount;
  document.getElementById('headerCartSum').textContent = formatPrice(itemsSum);
  const mCount = document.getElementById('mobileCartCount');
  const mSum = document.getElementById('mobileCartSum');
  if (mCount) mCount.textContent = totalCount;
  if (mSum) mSum.textContent = formatPrice(itemsSum);
}

function updateCartItem(productId, sizeKey, delta) {
  state.orderSubmitted = null;
  const idx = state.cart.findIndex(c => c.productId === productId && c.sizeKey === sizeKey);
  if (idx === -1 && delta > 0) {
    state.cart.push({ productId, sizeKey, qty: delta });
    const p = PRODUCTS.find(x => x.id === productId);
    audio.playTick(660, 0.045);
    showRevealToast('В КОРЗИНЕ', `«${p.name}» добавлен — нажмите на корзину для оформления`);
  } else if (idx !== -1) {
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    audio.playTick(440, 0.035);
  }
  updateHeaderCart();
  renderCatalog();
  if (!document.getElementById('cartDrawer').classList.contains('hidden')) renderCartDrawer();
}

function isOverlayOpen() {
  return !document.getElementById('cartDrawer').classList.contains('hidden')
    || !document.getElementById('productModalBackdrop').classList.contains('hidden')
    || !document.getElementById('quizModalBackdrop').classList.contains('hidden')
    || !document.getElementById('contactModalBackdrop').classList.contains('hidden');
}

function openCart() {
  document.getElementById('cartBackdrop').classList.remove('hidden');
  document.getElementById('cartDrawer').classList.remove('hidden');
  renderCartDrawer();
}

function closeCart() {
  document.getElementById('cartBackdrop').classList.add('hidden');
  document.getElementById('cartDrawer').classList.add('hidden');
}

function renderCartDrawer() {
  const body = document.getElementById('cartDrawerBody');
  const subtitle = document.getElementById('drawerItemSummary');
  const { itemsSum, addonsSum, deliveryFee, grandTotal, totalCount, udsBonus, zone } = getCartTotals();

  if (state.orderSubmitted) {
    subtitle.textContent = `Заказ #${state.orderSubmitted.number} передан флористу`;
    body.innerHTML = `
      <div class="order-success">
        <div class="order-success-badge">✓</div>
        <h3 style="margin:0 0 8px;font-family:var(--font-display);font-size:26px;">Заказ оформлен</h3>
        <p class="modal-desc">Заявка в структурированном виде мгновенно улетает флористу в Max/Telegram или CRM — без хаоса в переписке.</p>
        <div class="order-receipt">
          <strong>Заказ:</strong> #${state.orderSubmitted.number}<br/>
          <strong>Получение:</strong> ${state.orderSubmitted.fulfillmentText}<br/>
          <strong>Интервал:</strong> ${state.orderSubmitted.slot}<br/>
          <strong>Телефон:</strong> ${state.orderSubmitted.phone}<br/>
          ${state.orderSubmitted.cardMessage ? `<strong>Открытка:</strong> «${state.orderSubmitted.cardMessage}»<br/>` : ''}
          <strong>Итого:</strong> ${formatPrice(state.orderSubmitted.total)}
        </div>
        <button type="button" class="cta-pill cta-pill--vermilion btn-full" id="closeSuccessBtn">Вернуться к витрине</button>
      </div>
    `;
    document.getElementById('closeSuccessBtn').onclick = () => { state.orderSubmitted = null; closeCart(); };
    return;
  }

  if (totalCount === 0) {
    subtitle.textContent = 'Корзина пока пуста';
    body.innerHTML = `
      <p class="modal-desc" style="margin-top:16px">Добавьте любой букет из витрины — здесь сразу подключаются открытка (50 ₽), Raffaello (900 ₽), шары (1 050 ₽) и расчёт по 9 районам Улан-Удэ.</p>
      <button type="button" class="cta-pill cta-pill--vermilion btn-full" id="emptyGoCatalog">Перейти к каталогу →</button>
    `;
    document.getElementById('emptyGoCatalog').onclick = () => { closeCart(); jumpTo(0.67); };
    return;
  }

  subtitle.textContent = `${totalCount} ${totalCount === 1 ? 'букет' : totalCount < 5 ? 'букета' : 'букетов'} · ${formatPrice(itemsSum)}`;
  body.innerHTML = `
    <div>
      ${state.cart.map(item => {
        const p = PRODUCTS.find(x => x.id === item.productId);
        const s = p.sizes.find(sz => sz.key === item.sizeKey) || p.sizes[0];
        const unit = getProductPrice(p, item.sizeKey);
        return `
          <div class="cart-item-row">
            <img class="cart-item-thumb" src="${p.image}" alt="${p.name}" />
            <div class="cart-item-info">
              <div class="cart-item-name">${p.name}</div>
              <div class="cart-item-sub">Размер: ${s.label}</div>
              <div class="cart-item-controls">
                <div class="mini-qty">
                  <button type="button" data-cart-dec="${p.id}|${item.sizeKey}">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${p.id}|${item.sizeKey}">+</button>
                </div>
                <span class="cart-item-price">${formatPrice(unit * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="drawer-block">
      <div class="drawer-block-title">Приятное дополнение к цветам</div>
      ${ADDONS.map(a => `
        <label class="addon-row">
          <span class="addon-left">
            <input type="checkbox" data-addon="${a.id}" ${state.selectedAddons.has(a.id) ? 'checked' : ''} />
            <span>${a.name}</span>
          </span>
          <span class="addon-price">+${formatPrice(a.price)}</span>
        </label>
      `).join('')}
    </div>

    <div class="drawer-block">
      <div class="drawer-block-title">Доставка или самовывоз</div>
      <div class="segmented-toggle">
        <button type="button" class="seg-btn ${state.fulfillment === 'delivery' ? 'active' : ''}" data-fulfill="delivery">Доставка курьером</button>
        <button type="button" class="seg-btn ${state.fulfillment === 'pickup' ? 'active' : ''}" data-fulfill="pickup">Самовывоз · 0 ₽</button>
      </div>

      ${state.fulfillment === 'delivery' ? `
        <div class="form-field">
          <label for="checkoutZone">Район Улан-Удэ (9 тарифов)</label>
          <select id="checkoutZone" class="form-select">
            ${DELIVERY_ZONES.map(z => `<option value="${z.id}" ${z.id === state.selectedZoneId ? 'selected' : ''}>${formatPrice(z.price)} — ${z.districts.slice(0, 52)}…</option>`).join('')}
          </select>
        </div>
        <label class="checkbox-inline">
          <input type="checkbox" id="surpriseToggle" ${state.isSurprise ? 'checked' : ''} />
          <span>Сюрприз — не знаю адрес, уточните у получателя сами</span>
        </label>
        ${!state.isSurprise ? `
          <div class="form-field">
            <label for="recipientAddress">Адрес доставки</label>
            <input type="text" id="recipientAddress" class="form-input" placeholder="Улица, дом, квартира / офис" value="${state.recipientAddress}" />
          </div>
        ` : ''}
      ` : `
        <div class="form-field">
          <label for="pickupStudioSelect">Салон (09:00–21:00)</label>
          <select id="pickupStudioSelect" class="form-select">
            <option value="ул. Балтахинова, 36" ${state.pickupStudio === 'ул. Балтахинова, 36' ? 'selected' : ''}>ул. Балтахинова, 36 (Центр)</option>
            <option value="ул. Терешковой, 11" ${state.pickupStudio === 'ул. Терешковой, 11' ? 'selected' : ''}>ул. Терешковой, 11 (Респ. больница)</option>
          </select>
        </div>
      `}

      <div class="form-field">
        <label for="deliverySlotSelect">Дата и интервал</label>
        <select id="deliverySlotSelect" class="form-select">
          ${[
            'Ближайшая (в течение 1 часа)',
            'Сегодня · 16:00–17:00',
            'Сегодня · 19:00–20:00',
            '31 декабря · 10:00–12:00 (Новый год)',
            'Предзаказ · 14 февраля',
            'Предзаказ · 8 марта',
          ].map(s => `<option ${state.deliverySlot === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>

      <div class="form-field">
        <label for="customerPhone">Телефон (пришлём фото букета до отправки)</label>
        <input type="tel" id="customerPhone" class="form-input" placeholder="+7 (924) ___ - __ - __" value="${state.customerPhone}" />
      </div>

      ${state.selectedAddons.has('card') ? `
        <div class="form-field">
          <label for="cardMessage">Текст открытки</label>
          <textarea id="cardMessage" class="form-textarea" rows="2" placeholder="С наступающим Новым годом!">${state.cardMessage}</textarea>
        </div>
      ` : ''}
    </div>

    <div class="checkout-totals">
      <div class="total-line"><span>Букеты</span><span>${formatPrice(itemsSum)}</span></div>
      ${addonsSum > 0 ? `<div class="total-line"><span>Дополнения</span><span>${formatPrice(addonsSum)}</span></div>` : ''}
      <div class="total-line"><span>${state.fulfillment === 'delivery' ? 'Доставка' : 'Самовывоз'}</span><span>${deliveryFee > 0 ? formatPrice(deliveryFee) : 'Бесплатно'}</span></div>
      <div class="total-line total-line-grand"><span>Итого</span><span>${formatPrice(grandTotal)}</span></div>
      <div class="uds-accrual">+${udsBonus} бонусов в UDS (код ebqp5882)</div>
    </div>

    <button type="button" class="cta-pill cta-pill--vermilion btn-full" id="submitOrderBtn">
      Оформить заказ · ${formatPrice(grandTotal)}
    </button>
  `;

  body.querySelectorAll('[data-cart-dec]').forEach(b => b.onclick = () => { const [p, s] = b.dataset.cartDec.split('|'); updateCartItem(p, s, -1); });
  body.querySelectorAll('[data-cart-inc]').forEach(b => b.onclick = () => { const [p, s] = b.dataset.cartInc.split('|'); updateCartItem(p, s, 1); });
  body.querySelectorAll('[data-addon]').forEach(cb => cb.onchange = () => { cb.checked ? state.selectedAddons.add(cb.dataset.addon) : state.selectedAddons.delete(cb.dataset.addon); renderCartDrawer(); });
  body.querySelectorAll('[data-fulfill]').forEach(b => b.onclick = () => { state.fulfillment = b.dataset.fulfill; renderCartDrawer(); });

  const zSel = document.getElementById('checkoutZone');
  if (zSel) zSel.onchange = () => { state.selectedZoneId = zSel.value; renderCartDrawer(); };
  const sT = document.getElementById('surpriseToggle');
  if (sT) sT.onchange = () => { state.isSurprise = sT.checked; renderCartDrawer(); };
  const rA = document.getElementById('recipientAddress');
  if (rA) rA.oninput = () => { state.recipientAddress = rA.value; };
  const stS = document.getElementById('pickupStudioSelect');
  if (stS) stS.onchange = () => { state.pickupStudio = stS.value; };
  const slS = document.getElementById('deliverySlotSelect');
  if (slS) slS.onchange = () => { state.deliverySlot = slS.value; };
  const cP = document.getElementById('customerPhone');
  if (cP) cP.oninput = () => { state.customerPhone = cP.value; };
  const cM = document.getElementById('cardMessage');
  if (cM) cM.oninput = () => { state.cardMessage = cM.value; };

  document.getElementById('submitOrderBtn').onclick = () => {
    audio.playTick(720, 0.06);
    state.orderSubmitted = {
      number: 'DF-' + Math.floor(1100 + Math.random() * 8800),
      fulfillmentText: state.fulfillment === 'pickup'
        ? `Самовывоз (${state.pickupStudio})`
        : state.isSurprise
          ? `Доставка-сюрприз (${formatPrice(zone.price)})`
          : `Доставка (${formatPrice(zone.price)})${state.recipientAddress ? ' · ' + state.recipientAddress : ''}`,
      slot: state.deliverySlot,
      phone: state.customerPhone.trim() || '+7 (924) 458-65-86 (демо)',
      cardMessage: state.selectedAddons.has('card') ? state.cardMessage.trim() : '',
      total: grandTotal,
    };
    state.cart = [];
    updateHeaderCart();
    renderCatalog();
    renderCartDrawer();
  };
}

function openProductModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const activeSize = state.selectedSizeByProduct[p.id];
  const price = getProductPrice(p, activeSize);
  const oldPrice = getProductOldPrice(p, activeSize);
  const sizeObj = p.sizes.find(s => s.key === activeSize) || p.sizes[0];

  const content = document.getElementById('productModalContent');
  content.innerHTML = `
    <img class="pm-image" src="${p.image}" alt="${p.name}" />
    <div>
      <div class="eyebrow-tag eyebrow-tag--dark" style="margin-bottom:6px">${p.deliveryNote}</div>
      <h2 class="modal-title" id="pmTitle">${p.name}</h2>
      <p class="modal-desc">${p.composition}</p>
      <div class="size-switcher">
        ${p.sizes.map(s => `<button type="button" class="size-btn ${s.key === activeSize ? 'active' : ''}" data-pm-size="${s.key}">${s.label}</button>`).join('')}
      </div>
      <ul class="pm-list">
        <li><strong>Формат:</strong> ${sizeObj.detail}</li>
        <li><strong>Гарантия:</strong> живое фото готового букета в Max / Telegram</li>
        <li><strong>Доставка:</strong> от 60 минут по Улан-Удэ или бесплатный самовывоз</li>
      </ul>
      <div class="card-footer" style="border-top:none;padding-top:0">
        <div class="price-block">
          ${oldPrice ? `<span class="price-old">${formatPrice(oldPrice)}</span>` : ''}
          <span class="price-current" style="font-size:26px">${formatPrice(price)}</span>
        </div>
        <button type="button" class="cta-pill cta-pill--vermilion" id="pmAddBtn">
          <span>В корзину</span><span class="cta-pill__circle">→</span>
        </button>
      </div>
    </div>
  `;

  content.querySelectorAll('[data-pm-size]').forEach(btn => {
    btn.onclick = () => { state.selectedSizeByProduct[p.id] = btn.dataset.pmSize; renderCatalog(); openProductModal(p.id); };
  });
  document.getElementById('pmAddBtn').onclick = () => {
    updateCartItem(p.id, state.selectedSizeByProduct[p.id], 1);
    document.getElementById('productModalBackdrop').classList.add('hidden');
    openCart();
  };
  document.getElementById('productModalBackdrop').classList.remove('hidden');
}

function renderQuizModal() {
  const body = document.getElementById('quizBody');
  const { occasion, budget, palette } = state.quiz;
  const matches = PRODUCTS.filter(p => {
    const occOk = p.occasions.includes(occasion);
    const budOk = budget === 'low' ? p.basePrice <= 4500 : budget === 'mid' ? p.basePrice <= 7000 : p.basePrice >= 4600;
    const palOk = palette === 'any' || p.palette === palette;
    return occOk && budOk && palOk;
  });
  const display = matches.length ? matches.slice(0, 3) : PRODUCTS.slice(0, 3);

  body.innerHTML = `
    <div class="quiz-step-label">01 // Повод</div>
    <div class="quiz-options">
      ${[['romance', 'Любимой'], ['newyear', 'Новый год'], ['birthday', 'День рождения'], ['thanks', 'Коллеге']].map(([k, l]) => `<button type="button" class="quiz-opt ${occasion === k ? 'active' : ''}" data-q-occ="${k}">${l}</button>`).join('')}
    </div>
    <div class="quiz-step-label">02 // Бюджет</div>
    <div class="quiz-options">
      ${[['low', 'До 4 500 ₽'], ['mid', '4 000 – 7 000 ₽'], ['high', 'Премиум от 6 000 ₽']].map(([k, l]) => `<button type="button" class="quiz-opt ${budget === k ? 'active' : ''}" data-q-bud="${k}">${l}</button>`).join('')}
    </div>
    <div class="quiz-step-label">03 // Оттенок</div>
    <div class="quiz-options">
      ${[['any', 'Любой'], ['pastel', 'Нежный пастельный'], ['crimson', 'Яркий алый'], ['winter', 'Зимний илекс']].map(([k, l]) => `<button type="button" class="quiz-opt ${palette === k ? 'active' : ''}" data-q-pal="${k}">${l}</button>`).join('')}
    </div>
    <div class="quiz-step-label">Подобрали для вас (${display.length})</div>
    <div class="quiz-results">
      ${display.map(p => `
        <div class="quiz-result-row">
          <img src="${p.image}" alt="${p.name}" />
          <div style="flex:1;min-width:0">
            <div style="font-weight:700;font-size:14px">${p.name}</div>
            <div style="font-size:12px;color:var(--white-muted)">${formatPrice(p.basePrice)} · ${p.deliveryNote}</div>
          </div>
          <button type="button" class="card-add-btn" data-q-add="${p.id}">В корзину</button>
        </div>
      `).join('')}
    </div>
  `;

  body.querySelectorAll('[data-q-occ]').forEach(b => b.onclick = () => { state.quiz.occasion = b.dataset.qOcc; renderQuizModal(); });
  body.querySelectorAll('[data-q-bud]').forEach(b => b.onclick = () => { state.quiz.budget = b.dataset.qBud; renderQuizModal(); });
  body.querySelectorAll('[data-q-pal]').forEach(b => b.onclick = () => { state.quiz.palette = b.dataset.qPal; renderQuizModal(); });
  body.querySelectorAll('[data-q-add]').forEach(b => {
    b.onclick = () => {
      updateCartItem(b.dataset.qAdd, state.selectedSizeByProduct[b.dataset.qAdd], 1);
      document.getElementById('quizModalBackdrop').classList.add('hidden');
      openCart();
    };
  });
}

/* ==========================================================================
   KINETIC HORIZONTAL SMOOTH SCROLL + COLOR MORPH ENGINE
   ========================================================================== */
const track = document.getElementById('horizontal-track');
const backdrop = document.getElementById('stage-backdrop');
const hudFill = document.getElementById('hudFill');
const hudNum = document.getElementById('hudSectionNum');
const hudLabel = document.getElementById('hudSectionLabel');
const parallaxCards = [...document.querySelectorAll('[data-parallax]')];

let targetScroll = 0;
let currentScroll = 0;
let maxScroll = 1;

function measureTrack() {
  if (window.innerWidth <= 920) {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  } else {
    maxScroll = Math.max(1, track.scrollWidth - window.innerWidth);
  }
}

function jumpTo(progress) {
  measureTrack();
  if (window.innerWidth <= 920) {
    const idMap = progress <= 0.1 ? 'hero' : progress <= 0.5 ? 'studio' : progress <= 0.85 ? 'catalog' : 'contact';
    const targetEl = document.getElementById(idMap);
    if (targetEl) { targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    window.scrollTo({ top: progress * maxScroll, behavior: 'smooth' });
  } else {
    targetScroll = Math.max(0, Math.min(maxScroll, progress * maxScroll));
  }
}

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp01(x) { return Math.max(0, Math.min(1, x)); }

// Couture Rose Scroll Color Arc: Pearl-Blush Studio -> Deep Plum-Obsidian -> Rich Peony Rose
const COLOR_STOPS = [
  { p: 0.00, r: 236, g: 229, b: 233 }, // #ECE5E9 Soft Pearl-Blush Studio Hero
  { p: 0.14, r: 232, g: 224, b: 229 },
  { p: 0.27, r: 15,  g: 10,  b: 18  }, // #0F0A12 Deep Plum-Obsidian Studio
  { p: 0.56, r: 18,  g: 10,  b: 20  },
  { p: 0.76, r: 88,  g: 18,  b: 54  }, // #581236 Deep Velvet Peony Catalog
  { p: 1.00, r: 166, g: 34,  b: 98  }, // #A62262 Luminous Couture Rose Finale
];

let lastArcProgress = -1;
let lastIsDark = null;
let lastSectionKey = '';
let lastThemeHex = '';
let isMobileView = window.innerWidth <= 920;

function updateColorArc(p, force = false) {
  if (!force && Math.abs(p - lastArcProgress) < 0.0015) return;
  lastArcProgress = p;

  let c0 = COLOR_STOPS[0];
  let c1 = COLOR_STOPS[COLOR_STOPS.length - 1];
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    if (p >= COLOR_STOPS[i].p && p <= COLOR_STOPS[i + 1].p) {
      c0 = COLOR_STOPS[i];
      c1 = COLOR_STOPS[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, c1.p - c0.p);
  const t = clamp01((p - c0.p) / span);
  const r = Math.round(lerp(c0.r, c1.r, t));
  const g = Math.round(lerp(c0.g, c1.g, t));
  const b = Math.round(lerp(c0.b, c1.b, t));
  const rgb = `rgb(${r}, ${g}, ${b})`;

  backdrop.style.backgroundColor = rgb;
  if (!isMobileView) {
    backdrop.style.setProperty('--studio-glow', (1 - clamp01(p / 0.24)).toFixed(3));
    backdrop.style.setProperty('--crimson-glow', clamp01((p - 0.54) / 0.35).toFixed(3));
  }

  // Only update <meta name="theme-color"> when the color shifts meaningfully (avoids toolbar thrashing)
  const bucketKey = `${r >> 3}-${g >> 3}-${b >> 3}`;
  if (bucketKey !== lastThemeHex) {
    lastThemeHex = bucketKey;
    const themeMeta = document.getElementById('themeColorMeta');
    if (themeMeta) themeMeta.content = rgb;
  }

  // Switch adaptive header & HUD ink polarity at midpoint of light->dark morph
  const isDark = p > 0.20;
  if (isDark !== lastIsDark) {
    lastIsDark = isDark;
    document.body.classList.toggle('is-dark', isDark);
  }

  if (isMobileView) return;

  // Bottom HUD section progress (desktop only)
  hudFill.style.width = `${(p * 100).toFixed(1)}%`;
  let num = '01';
  let lbl = 'ПЕРВЫЙ ЭКРАН';
  let activeNav = '';
  if (p > 0.82) { num = '04'; lbl = 'ДОСТАВКА И VIP'; activeNav = 'contact'; }
  else if (p > 0.56) { num = '03'; lbl = 'КАТАЛОГ В НАЛИЧИИ'; activeNav = 'catalog'; }
  else if (p > 0.26) { num = '02'; lbl = 'СТУДИЯ И РАЙОНЫ'; activeNav = 'studio'; }

  if (num !== lastSectionKey) {
    lastSectionKey = num;
    hudNum.textContent = num;
    hudLabel.textContent = lbl;
    document.querySelectorAll('.nav-link').forEach(el => {
      el.classList.toggle('is-active', el.dataset.section === activeNav);
    });
  }
}

/* ==========================================================================
   INITIALIZATION & ANIMATION LOOP
   ========================================================================== */
renderCatalog();
renderDeliveryZones();
updateHeaderCart();

const canvas = document.getElementById('webgl-canvas');
const webgl = new DianaFloraScene(canvas, {
  onPetalClick: (legend) => {
    audio.playTick(620, 0.05);
    showRevealToast(legend.label, legend.desc);
  },
  onTagInteract: () => {
    audio.playTick(520, 0.04);
  },
});

// Fast Branded Preloader sequence (~0.45s for snappy mobile opens from MAX)
const preFill = document.getElementById('preloader-fill');
const prePct = document.getElementById('preloader-pct');
let loadPct = 0;
const preTimer = setInterval(() => {
  loadPct = Math.min(100, loadPct + 20);
  preFill.style.width = `${loadPct}%`;
  prePct.textContent = `${String(loadPct).padStart(2, '0')}%`;
  if (loadPct >= 100) {
    clearInterval(preTimer);
    setTimeout(() => {
      document.body.classList.remove('is-loading');
      webgl.startIntro();
      measureTrack();
    }, 120);
  }
}, 32);

// Smooth wheel -> horizontal scroll
window.addEventListener('wheel', (e) => {
  if (window.innerWidth <= 920 || isOverlayOpen()) return;
  // Let inline delivery zone list scroll vertically when hovered inside
  const insideZones = e.target.closest('.inline-zones-list');
  if (insideZones && insideZones.scrollHeight > insideZones.clientHeight) return;

  e.preventDefault();
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + delta * 1.15));
}, { passive: false });

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    document.getElementById('productModalBackdrop').classList.add('hidden');
    document.getElementById('quizModalBackdrop').classList.add('hidden');
    document.getElementById('contactModalBackdrop').classList.add('hidden');
    return;
  }
  if (isOverlayOpen() || window.innerWidth <= 920) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') targetScroll = Math.min(maxScroll, targetScroll + 420);
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') targetScroll = Math.max(0, targetScroll - 420);
});

window.addEventListener('resize', () => {
  isMobileView = window.innerWidth <= 920;
  measureTrack();
  targetScroll = Math.min(targetScroll, maxScroll);
  updateColorArc(clamp01((isMobileView ? window.scrollY : currentScroll) / maxScroll), true);
}, { passive: true });

if (typeof ResizeObserver !== 'undefined') {
  const ro = new ResizeObserver(() => measureTrack());
  ro.observe(track);
}

// Dual-ring magnetic custom cursor (desktop fine pointers only)
const cursorRing = document.getElementById('cursorRing');
const cursorDot = document.getElementById('cursorDot');
const hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
let curX = -100, curY = -100, ringX = -100, ringY = -100;

if (hasFinePointer) {
  window.addEventListener('pointermove', (e) => {
    curX = e.clientX;
    curY = e.clientY;
    document.body.classList.add('cursor-visible');
    const interactive = e.target.closest('button, a, input, select, .gallery-card, .bouquet-card, .zone-row');
    document.body.classList.toggle('cursor-hover', Boolean(interactive));
  }, { passive: true });
}

// Track mobile scrollY passively without forcing layout reflow in rAF
let mobileScrollY = window.scrollY || 0;
window.addEventListener('scroll', () => {
  mobileScrollY = window.scrollY || 0;
}, { passive: true });

// Pause animation loop when tab is hidden
let rafId = null;
let lastTime = performance.now();
function animate(now) {
  if (document.hidden) {
    rafId = null;
    return;
  }
  rafId = requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const elapsed = now * 0.001;

  let progress = 0;
  let velocity = 0;
  if (isMobileView) {
    progress = clamp01(mobileScrollY / maxScroll);
  } else {
    const prev = currentScroll;
    currentScroll += (targetScroll - currentScroll) * Math.min(1, dt * 8.5);
    velocity = (currentScroll - prev) / Math.max(0.008, dt) / 900;
    track.style.transform = `translate3d(${-currentScroll.toFixed(2)}px, 0, 0)`;
    progress = clamp01(currentScroll / maxScroll);

    // Subtle horizontal parallax on gallery transition cards
    parallaxCards.forEach(card => {
      const speed = parseFloat(card.dataset.parallax || '0');
      const shift = (progress - 0.24) * window.innerWidth * speed;
      card.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    });
  }

  updateColorArc(progress);
  webgl.setScroll(progress, velocity);
  webgl.update(dt, elapsed);

  // Smooth magnetic cursor ring lag (desktop fine pointer only)
  if (hasFinePointer && !isMobileView) {
    ringX += (curX - ringX) * Math.min(1, dt * 14);
    ringY += (curY - ringY) * Math.min(1, dt * 14);
    cursorDot.style.left = `${curX}px`;
    cursorDot.style.top = `${curY}px`;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
  }
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && rafId === null) {
    lastTime = performance.now();
    rafId = requestAnimationFrame(animate);
  }
});

measureTrack();
updateColorArc(0, true);
rafId = requestAnimationFrame(animate);

/* ==========================================================================
   DOM EVENT WIRING
   ========================================================================== */
document.querySelectorAll('[data-jump]').forEach(btn => {
  btn.addEventListener('click', () => {
    audio.playTick(520, 0.04);
    jumpTo(parseFloat(btn.dataset.jump));
  });
});

document.getElementById('sound-toggle').addEventListener('click', (e) => {
  const on = audio.toggle();
  e.currentTarget.classList.toggle('is-on', on);
});

document.querySelectorAll('[data-quickview]').forEach(el => {
  el.addEventListener('click', () => {
    audio.playTick(560, 0.04);
    openProductModal(el.dataset.quickview);
  });
});

document.getElementById('catalogGrid').addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const { action, id, size } = target.dataset;
  if (action === 'size') {
    state.selectedSizeByProduct[id] = size;
    audio.playTick(500, 0.03);
    renderCatalog();
  } else if (action === 'add' || action === 'inc') {
    updateCartItem(id, size, 1);
  } else if (action === 'dec') {
    updateCartItem(id, size, -1);
  } else if (action === 'quickview') {
    openProductModal(id);
  }
});

document.getElementById('categoryFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-pill');
  if (!btn) return;
  state.category = btn.dataset.category;
  audio.playTick(520, 0.035);
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === btn));
  renderCatalog();
  measureTrack();
});

document.getElementById('serviceAccordion').addEventListener('click', (e) => {
  const head = e.target.closest('.service-row__head');
  if (!head) return;
  const row = head.closest('.service-row');
  const wasOpen = row.classList.contains('is-open');
  document.querySelectorAll('.service-row').forEach(r => r.classList.remove('is-open'));
  if (!wasOpen) row.classList.add('is-open');
  audio.playTick(480, 0.035);
});

document.getElementById('districtSearch').addEventListener('input', (e) => {
  renderDeliveryZones(e.target.value);
});

['openCartBtn', 'finaleCartBtn', 'mobileCartBtn'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => { audio.playTick(540, 0.04); openCart(); });
});

const mobileCatBtn = document.getElementById('mobileCatalogBtn');
if (mobileCatBtn) {
  mobileCatBtn.addEventListener('click', () => {
    audio.playTick(520, 0.035);
    const sec = document.getElementById('catalog');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  });
}

const mobileContBtn = document.getElementById('mobileContactBtn');
if (mobileContBtn) {
  mobileContBtn.addEventListener('click', () => {
    audio.playTick(560, 0.04);
    document.getElementById('contactModalBackdrop').classList.remove('hidden');
  });
}
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
document.getElementById('cartBackdrop').addEventListener('click', closeCart);

['heroQuizBtn', 'studioQuizBtn'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    audio.playTick(560, 0.04);
    renderQuizModal();
    document.getElementById('quizModalBackdrop').classList.remove('hidden');
  });
});
document.getElementById('closeQuizModal').addEventListener('click', () => document.getElementById('quizModalBackdrop').classList.add('hidden'));

['studioContactBtn', 'finaleContactBtn'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    audio.playTick(560, 0.04);
    document.getElementById('contactModalBackdrop').classList.remove('hidden');
  });
});
document.getElementById('closeContactModal').addEventListener('click', () => document.getElementById('contactModalBackdrop').classList.add('hidden'));
document.getElementById('closeProductModal').addEventListener('click', () => document.getElementById('productModalBackdrop').classList.add('hidden'));

['productModalBackdrop', 'quizModalBackdrop', 'contactModalBackdrop'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('click', (e) => { if (e.target === el) el.classList.add('hidden'); });
});
