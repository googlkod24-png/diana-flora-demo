(() => {
  'use strict';

  /* ========================================================================
     CATALOG, ADDONS & ULAN-UDE 9-DISTRICT DELIVERY DATA
     ======================================================================== */
  const PRODUCTS = [
    {
      id: 'pudrovy-shelk',
      name: 'Пудровый шёлк',
      tags: ['author', 'pastel'],
      occasions: ['romance', 'birthday', 'thanks'],
      palette: 'pastel',
      basePrice: 4000,
      oldPrice: null,
      badge: 'Хит',
      isSale: false,
      image: './assets/pudrovy-shelk.jpg',
      composition: 'Гортензия, кремовые французские розы, нежная эустома, эвкалипт и матовая упаковка с атласной лентой.',
      deliveryNote: 'Соберём за 25 мин',
      sizes: [
        { key: 'S', label: 'S · 35 см', mult: 1.0, detail: 'Компактный букет (35 см)' },
        { key: 'M', label: 'M · 45 см', mult: 1.3, detail: 'Пышный авторский объём (45 см)' },
        { key: 'L', label: 'L · 55 см', mult: 1.65, detail: 'Крупный праздничный букет (55 см)' },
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
      badge: 'Выбор флориста',
      isSale: false,
      image: './assets/malinovy-barhat.jpg',
      composition: 'Малиновые кустовые розы, бордовый ранункулюс, розовый диантус, свежий эвкалипт и атласная лента.',
      deliveryNote: 'В наличии сейчас',
      sizes: [
        { key: 'S', label: 'S · 35 см', mult: 1.0, detail: 'Классический формат (35 см)' },
        { key: 'M', label: 'M · 45 см', mult: 1.3, detail: 'Увеличенный состав (+30%)' },
        { key: 'L', label: 'L · 55 см', mult: 1.65, detail: 'Большой букет для торжества' },
      ],
    },
    {
      id: 'winter-ilex',
      name: 'Зимний набор с илексом',
      tags: ['winter', 'crimson'],
      occasions: ['newyear', 'thanks', 'birthday'],
      palette: 'winter',
      basePrice: 4600,
      oldPrice: null,
      badge: 'Зима',
      isSale: false,
      image: './assets/winter-ilex.jpg',
      composition: 'Ветки зимнего илекса (3 шт.), ароматный нобилис, стеклянная ваза-цилиндр и секатор.',
      deliveryNote: 'Стоит до 3 недель',
      sizes: [
        { key: 'S', label: '3 ветки', mult: 1.0, detail: 'Илекс 3 шт. + ваза + секатор' },
        { key: 'M', label: '5 веток', mult: 1.28, detail: 'Илекс 5 шт. + нобилис + ваза + секатор' },
        { key: 'L', label: '7 веток', mult: 1.55, detail: 'Пышная композиция + ваза + секатор' },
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
      composition: 'Бархатные садовые розы, кремовые пионовидные розы, белые ранункулюсы и ветки эвкалипта.',
      deliveryNote: 'Свободен к доставке',
      sizes: [
        { key: 'S', label: 'M · Стандарт', mult: 1.0, detail: 'Букет как на фото' },
        { key: 'M', label: 'L · Пышный', mult: 1.25, detail: 'На 25% больше садовых роз' },
        { key: 'L', label: 'XL · Гранд', mult: 1.55, detail: 'Максимальный объём' },
      ],
    },
    {
      id: 'roses-17',
      name: 'Эквадорские красные розы',
      tags: ['roses', 'crimson'],
      occasions: ['romance', 'birthday'],
      palette: 'crimson',
      basePrice: 6400,
      oldPrice: null,
      badge: 'Эквадор 60 см',
      isSale: false,
      image: './assets/roses-17.jpg',
      composition: 'Бархатные эквадорские розы с крупным бутоном, свежая зелень, матовая упаковка и атласная лента.',
      deliveryNote: 'Классика в наличии',
      sizes: [
        { key: 'S', label: '17 роз', mult: 1.0, detail: '17 эквадорских роз (60 см)' },
        { key: 'M', label: '25 роз', mult: 1.42, detail: '25 эквадорских роз (60 см)' },
        { key: 'L', label: '51 роза', mult: 2.49, detail: '51 красная роза (15 950 ₽)' },
      ],
    },
  ];

  const ADDONS = [
    { id: 'card', name: 'Открытка с вашей подписью', price: 50 },
    { id: 'raffaello', name: 'Конфеты Raffaello (150 г)', price: 900 },
    { id: 'balloons', name: 'Шары с гелием (5 шт.)', price: 1050 },
  ];

  const DELIVERY_ZONES = [
    { id: 'z1', price: 450, districts: 'Центр, Шишковка, Октябрь, Ж/Д, ПВЗ, Элеватор, Кирзавод' },
    { id: 'z2', price: 550, districts: 'Аршан, Стрелка, Мелькомбинат, Мясокомбинат, Комушка, Солнечный, 100-е кварталы' },
    { id: 'z3', price: 650, districts: 'Зеленхоз, Полигон, Машзавод, Загорск, Зелёный, Стеклозавод, Дивизионная' },
    { id: 'z4', price: 750, districts: 'Левый берег, Бурвод, Восточный, Светлый, Матросова, Площадка, Гавань' },
    { id: 'z5', price: 850, districts: 'Поселье, Исток, Солдатский, Сужа, Нурселение, Сокол, Вахмистрово, Сотниково, Тулунжа' },
    { id: 'z6', price: 950, districts: 'Спиртзаводская трасса, Тальцы, Гурульба, Зверосовхоз, Эрхирик, Нижний Саянтуй, Аэропорт' },
    { id: 'z7', price: 1050, districts: 'Хойтобэе, Нижняя Иволга, Вознесеновка' },
    { id: 'z8', price: 1200, districts: 'Иволга, ДНТ Кедр' },
    { id: 'z9', price: 1350, districts: 'Звёздный, Сосновый бор' },
  ];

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
  PRODUCTS.forEach((p) => { state.selectedSizeByProduct[p.id] = p.sizes[0].key; });

  // Restore saved cart & delivery zone across refreshes (safe fallback)
  const STORAGE_KEY = 'diana_flora_state_v1';
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        cart: state.cart,
        selectedZoneId: state.selectedZoneId,
        selectedAddons: Array.from(state.selectedAddons),
      }));
    } catch { /* ignore private mode quota */ }
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.cart)) {
        state.cart = saved.cart.filter((c) => c && PRODUCTS.some((p) => p.id === c.productId) && c.qty > 0);
      }
      if (saved.selectedZoneId && DELIVERY_ZONES.some((z) => z.id === saved.selectedZoneId)) {
        state.selectedZoneId = saved.selectedZoneId;
      }
      if (Array.isArray(saved.selectedAddons)) {
        state.selectedAddons = new Set(saved.selectedAddons);
      }
    }
  } catch { /* ignore corrupt storage */ }

  /* ========================================================================
     HELPERS
     ======================================================================== */
  function formatPrice(num) {
    return Math.round(num).toLocaleString('ru-RU') + ' ₽';
  }

  function pluralBouquets(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} букет`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} букета`;
    return `${n} букетов`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getProductPrice(product, sizeKey) {
    const size = product.sizes.find((s) => s.key === sizeKey) || product.sizes[0];
    if (product.id === 'roses-17' && sizeKey === 'L') return 15950;
    return Math.round((product.basePrice * size.mult) / 50) * 50;
  }

  function getProductOldPrice(product, sizeKey) {
    if (!product.oldPrice) return null;
    const size = product.sizes.find((s) => s.key === sizeKey) || product.sizes[0];
    return Math.round((product.oldPrice * size.mult) / 50) * 50;
  }

  function getCartQty(productId, sizeKey) {
    const found = state.cart.find((c) => c.productId === productId && c.sizeKey === sizeKey);
    return found ? found.qty : 0;
  }

  function getCartTotals() {
    let itemsSum = 0;
    let totalCount = 0;
    state.cart.forEach((item) => {
      const p = PRODUCTS.find((x) => x.id === item.productId);
      if (!p) return;
      itemsSum += getProductPrice(p, item.sizeKey) * item.qty;
      totalCount += item.qty;
    });
    let addonsSum = 0;
    if (totalCount > 0) {
      ADDONS.forEach((a) => {
        if (state.selectedAddons.has(a.id)) addonsSum += a.price;
      });
    }
    const zone = DELIVERY_ZONES.find((z) => z.id === state.selectedZoneId) || DELIVERY_ZONES[0];
    const deliveryFee = totalCount > 0 && state.fulfillment === 'delivery' ? zone.price : 0;
    const grandTotal = itemsSum + addonsSum + deliveryFee;
    const udsBonus = Math.round(grandTotal * 0.05);
    return { itemsSum, addonsSum, deliveryFee, grandTotal, totalCount, udsBonus, zone };
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function syncModalLock() {
    const anyOpen = !document.getElementById('cartDrawer').classList.contains('hidden')
      || !document.getElementById('productModalBackdrop').classList.contains('hidden')
      || !document.getElementById('quizModalBackdrop').classList.contains('hidden')
      || !document.getElementById('contactModalBackdrop').classList.contains('hidden');
    document.body.classList.toggle('modal-open', anyOpen);
  }

  /* ========================================================================
     RENDERING
     ======================================================================== */
  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    const list = PRODUCTS.filter((p) => state.category === 'all' || p.tags.includes(state.category));

    const customCard = state.category === 'all' ? `
      <article class="card card--bespoke">
        <div class="card__body card__body--bespoke">
          <span class="info-card__label">Индивидуальная сборка</span>
          <h3 class="card__title">Букет под ваш бюджет</h3>
          <p class="card__desc">
            Расскажите повод и желаемую гамму — флорист соберёт свежую композицию из лучшей поставки и пришлёт фото перед отправкой.
          </p>
          <div class="bespoke-budgets">
            <span>от 3 000 ₽</span>
            <span>5 000 ₽</span>
            <span>от 7 000 ₽</span>
          </div>
          <div class="bespoke-actions">
            <button type="button" class="btn btn--primary btn--full" data-action="contact">Написать флористу</button>
            <button type="button" class="btn btn--secondary btn--full" data-action="quiz">Экспресс-подбор</button>
          </div>
        </div>
      </article>
    ` : '';

    grid.innerHTML = list.map((p) => {
      const activeSize = state.selectedSizeByProduct[p.id];
      const price = getProductPrice(p, activeSize);
      const oldPrice = getProductOldPrice(p, activeSize);
      const qty = getCartQty(p.id, activeSize);

      return `
        <article class="card" data-product-card="${p.id}">
          <div class="card__media" data-action="quickview" data-id="${p.id}">
            <img src="${p.image}" alt="${p.name}" width="720" height="720" loading="lazy" decoding="async" />
            ${p.badge ? `<span class="card__badge ${p.isSale ? 'card__badge--sale' : ''}">${p.badge}</span>` : ''}
          </div>
          <div class="card__body">
            <div class="card__meta">${p.deliveryNote}</div>
            <h3 class="card__title" data-action="quickview" data-id="${p.id}">${p.name}</h3>
            <p class="card__desc">${p.composition}</p>

            <div class="size-switch" role="group" aria-label="Размер букета">
              ${p.sizes.map((s) => `
                <button
                  type="button"
                  class="size-btn ${s.key === activeSize ? 'is-active' : ''}"
                  data-action="size"
                  data-id="${p.id}"
                  data-size="${s.key}"
                >${s.label}</button>
              `).join('')}
            </div>

            <div class="card__footer">
              <div class="price">
                ${oldPrice ? `<span class="price__old">${formatPrice(oldPrice)}</span>` : ''}
                <span class="price__now">${formatPrice(price)}</span>
              </div>
              ${qty > 0 ? `
                <div class="qty-stepper">
                  <button type="button" data-action="dec" data-id="${p.id}" data-size="${activeSize}" aria-label="Уменьшить">−</button>
                  <span>${qty}</span>
                  <button type="button" data-action="inc" data-id="${p.id}" data-size="${activeSize}" aria-label="Увеличить">+</button>
                </div>
              ` : `
                <button type="button" class="card__add" data-action="add" data-id="${p.id}" data-size="${activeSize}">В корзину</button>
              `}
            </div>
          </div>
        </article>
      `;
    }).join('') + customCard;
  }

  /**
   * Fast in-place card update (zero full-grid rebuild, zero image flicker on weak phones!)
   */
  function updateSingleCard(productId) {
    const card = document.querySelector(`[data-product-card="${productId}"]`);
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!card || !p) return;

    const activeSize = state.selectedSizeByProduct[p.id];
    const price = getProductPrice(p, activeSize);
    const oldPrice = getProductOldPrice(p, activeSize);
    const qty = getCartQty(p.id, activeSize);

    card.querySelectorAll('.size-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.size === activeSize);
    });

    const footer = card.querySelector('.card__footer');
    if (footer) {
      footer.innerHTML = `
        <div class="price">
          ${oldPrice ? `<span class="price__old">${formatPrice(oldPrice)}</span>` : ''}
          <span class="price__now">${formatPrice(price)}</span>
        </div>
        ${qty > 0 ? `
          <div class="qty-stepper">
            <button type="button" data-action="dec" data-id="${p.id}" data-size="${activeSize}" aria-label="Уменьшить">−</button>
            <span>${qty}</span>
            <button type="button" data-action="inc" data-id="${p.id}" data-size="${activeSize}" aria-label="Увеличить">+</button>
          </div>
        ` : `
          <button type="button" class="card__add" data-action="add" data-id="${p.id}" data-size="${activeSize}">В корзину</button>
        `}
      `;
    }
  }

  function renderDeliveryZones(query = '') {
    const list = document.getElementById('zonesList');
    const q = query.trim().toLowerCase();
    const matches = DELIVERY_ZONES.filter((z) => !q || z.districts.toLowerCase().includes(q));

    if (!matches.length) {
      list.innerHTML = `<div class="zone-item"><span class="zone-item__districts">Не нашли свой район? Уточним тариф по телефону +7 (924) 458-65-86</span></div>`;
      return;
    }

    list.innerHTML = matches.map((z) => `
      <button type="button" class="zone-item ${z.id === state.selectedZoneId ? 'is-selected' : ''}" data-zone-pick="${z.id}">
        <span class="zone-item__districts">${z.districts}</span>
        <span class="zone-item__price">${formatPrice(z.price)}</span>
      </button>
    `).join('');
  }

  function updateCartUI() {
    const { itemsSum, totalCount } = getCartTotals();
    const badge = document.getElementById('headerCartCount');
    badge.textContent = totalCount;
    badge.classList.toggle('hidden', totalCount === 0);

    const clearWrap = document.getElementById('clearCartMorph');
    if (clearWrap) {
      clearWrap.classList.toggle('hidden', totalCount === 0);
      if (totalCount === 0) clearWrap.dataset.state = 'closed';
    }

    const mobileBar = document.getElementById('mobileCartBar');
    const mobileSummary = document.getElementById('mobileCartSummary');
    if (totalCount > 0) {
      mobileSummary.textContent = `${pluralBouquets(totalCount)} · ${formatPrice(itemsSum)}`;
      mobileBar.classList.remove('hidden');
      document.body.classList.add('has-mobile-bar');
    } else {
      mobileBar.classList.add('hidden');
      document.body.classList.remove('has-mobile-bar');
    }
  }

  function updateCartItem(productId, sizeKey, delta) {
    state.orderSubmitted = null;
    const idx = state.cart.findIndex((c) => c.productId === productId && c.sizeKey === sizeKey);
    if (idx === -1 && delta > 0) {
      state.cart.push({ productId, sizeKey, qty: delta });
      const p = PRODUCTS.find((x) => x.id === productId);
      showToast(`«${p.name}» добавлен в корзину`);
    } else if (idx !== -1) {
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    }
    saveState();
    updateCartUI();
    updateSingleCard(productId);
    if (!document.getElementById('cartDrawer').classList.contains('hidden')) {
      renderCartDrawer();
    }
  }

  /* ========================================================================
     CART DRAWER & CHECKOUT
     ======================================================================== */
  function openCart() {
    document.getElementById('cartBackdrop').classList.remove('hidden');
    document.getElementById('cartDrawer').classList.remove('hidden');
    renderCartDrawer();
    syncModalLock();
  }

  function closeCart() {
    document.getElementById('cartBackdrop').classList.add('hidden');
    document.getElementById('cartDrawer').classList.add('hidden');
    syncModalLock();
  }

  function renderCartDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const subtitle = document.getElementById('drawerItemSummary');
    const { itemsSum, addonsSum, deliveryFee, grandTotal, totalCount, udsBonus, zone } = getCartTotals();

    if (state.orderSubmitted) {
      const ord = state.orderSubmitted;
      subtitle.textContent = `Заказ № ${ord.number}`;
      const tgText = encodeURIComponent(
        `Здравствуйте! Заказ № ${ord.number}\n${ord.itemsText}\nПолучение: ${ord.fulfillmentText}\nИнтервал: ${ord.slot}\nТелефон: ${ord.phone}\nИтого: ${formatPrice(ord.total)}`
      );
      body.innerHTML = `
        <div class="order-done">
          <div class="order-done__icon" aria-hidden="true">✓</div>
          <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:28px;">Заказ оформлен</h3>
          <p style="margin:0;font-size:14px;color:var(--ink-secondary);">Флорист свяжется с вами и отправит фото готового букета до выезда курьера.</p>
          <div class="order-receipt">
            <strong>Номер:</strong> ${ord.number}<br/>
            <strong>Состав:</strong> ${escapeHtml(ord.itemsText)}<br/>
            <strong>Получение:</strong> ${escapeHtml(ord.fulfillmentText)}<br/>
            <strong>Интервал:</strong> ${escapeHtml(ord.slot)}<br/>
            <strong>Телефон:</strong> ${escapeHtml(ord.phone)}<br/>
            ${ord.cardMessage ? `<strong>Открытка:</strong> «${escapeHtml(ord.cardMessage)}»<br/>` : ''}
            <strong>Итого:</strong> ${formatPrice(ord.total)}
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <a href="https://t.me/+79244586586?text=${tgText}" target="_blank" rel="noopener" class="btn btn--primary btn--full">Отправить детали в Telegram</a>
            <button type="button" class="btn btn--secondary btn--full" id="closeSuccessBtn">Вернуться в каталог</button>
          </div>
        </div>
      `;
      document.getElementById('closeSuccessBtn').onclick = () => {
        state.orderSubmitted = null;
        closeCart();
      };
      return;
    }

    if (totalCount === 0) {
      subtitle.textContent = 'Корзина пока пуста';
      body.innerHTML = `
        <p style="margin:8px 0 18px;font-size:14.5px;color:var(--ink-secondary);">
          Добавьте букет из витрины — здесь можно выбрать открытку, сладости, шары и сразу рассчитать доставку по вашему району.
        </p>
        <button type="button" class="btn btn--primary btn--full" id="emptyGoCatalog">Перейти к букетам</button>
      `;
      document.getElementById('emptyGoCatalog').onclick = () => {
        closeCart();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      };
      return;
    }

    subtitle.textContent = `${pluralBouquets(totalCount)} · ${formatPrice(itemsSum)}`;
    body.innerHTML = `
      <div>
        ${state.cart.map((item) => {
          const p = PRODUCTS.find((x) => x.id === item.productId);
          const s = p.sizes.find((sz) => sz.key === item.sizeKey) || p.sizes[0];
          const unit = getProductPrice(p, item.sizeKey);
          return `
            <div class="cart-item">
              <img class="cart-item__img" src="${p.image}" alt="${p.name}" />
              <div class="cart-item__info">
                <div class="cart-item__name">${p.name}</div>
                <div class="cart-item__size">${s.label}</div>
                <div class="cart-item__row">
                  <div class="mini-qty">
                    <button type="button" data-cart-dec="${p.id}|${item.sizeKey}" aria-label="Уменьшить">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${p.id}|${item.sizeKey}" aria-label="Увеличить">+</button>
                  </div>
                  <span class="cart-item__price">${formatPrice(unit * item.qty)}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="drawer-section">
        <div class="drawer-section__title">Дополнение к букету</div>
        ${ADDONS.map((a) => `
          <label class="addon-row">
            <span class="addon-row__left">
              <input type="checkbox" data-addon="${a.id}" ${state.selectedAddons.has(a.id) ? 'checked' : ''} />
              <span>${a.name}</span>
            </span>
            <span class="addon-row__price">+${formatPrice(a.price)}</span>
          </label>
        `).join('')}
      </div>

      <div class="drawer-section">
        <div class="drawer-section__title">Получение заказа</div>
        <div class="segmented">
          <button type="button" class="segmented__btn ${state.fulfillment === 'delivery' ? 'is-active' : ''}" data-fulfill="delivery">Доставка</button>
          <button type="button" class="segmented__btn ${state.fulfillment === 'pickup' ? 'is-active' : ''}" data-fulfill="pickup">Самовывоз · 0 ₽</button>
        </div>

        ${state.fulfillment === 'delivery' ? `
          <div class="field">
            <label for="checkoutZone">Район доставки</label>
            <select id="checkoutZone" class="select">
              ${DELIVERY_ZONES.map((z) => {
                const shortDist = z.districts.length > 44 ? z.districts.slice(0, 44).trim() + '…' : z.districts;
                return `<option value="${z.id}" ${z.id === state.selectedZoneId ? 'selected' : ''}>${formatPrice(z.price)} — ${shortDist}</option>`;
              }).join('')}
            </select>
          </div>
          <label class="check-row">
            <input type="checkbox" id="surpriseToggle" ${state.isSurprise ? 'checked' : ''} />
            <span>Сюрприз — не знаю адрес, уточните у получателя</span>
          </label>
          ${!state.isSurprise ? `
            <div class="field">
              <label for="recipientAddress">Адрес доставки</label>
              <input type="text" id="recipientAddress" class="input" placeholder="Улица, дом, квартира или офис" value="${escapeHtml(state.recipientAddress)}" />
            </div>
          ` : ''}
        ` : `
          <div class="field">
            <label for="pickupStudioSelect">Салон (ежедневно 09:00–21:00)</label>
            <select id="pickupStudioSelect" class="select">
              <option value="ул. Балтахинова, 36" ${state.pickupStudio === 'ул. Балтахинова, 36' ? 'selected' : ''}>ул. Балтахинова, 36 (Центральный рынок)</option>
              <option value="ул. Терешковой, 11" ${state.pickupStudio === 'ул. Терешковой, 11' ? 'selected' : ''}>ул. Терешковой, 11 (Респ. больница)</option>
            </select>
          </div>
        `}

        <div class="field">
          <label for="deliverySlotSelect">Время доставки</label>
          <select id="deliverySlotSelect" class="select">
            ${[
              'Ближайшая (в течение 1 часа)',
              'Сегодня · 16:00–17:00',
              'Сегодня · 19:00–20:00',
              'Завтра · 10:00–12:00',
              'Предзаказ · 14 февраля',
              'Предзаказ · 8 марта',
            ].map((s) => `<option ${state.deliverySlot === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>

        <div class="field">
          <label for="customerPhone">Ваш телефон (для фото букета перед отправкой)</label>
          <input type="tel" id="customerPhone" class="input" placeholder="+7 (924) 000-00-00" value="${escapeHtml(state.customerPhone)}" />
        </div>

        ${state.selectedAddons.has('card') ? `
          <div class="field">
            <label for="cardMessage">Текст открытки</label>
            <textarea id="cardMessage" class="textarea" rows="2" placeholder="Напишите тёплые слова...">${escapeHtml(state.cardMessage)}</textarea>
          </div>
        ` : ''}
      </div>

      <div class="totals-box">
        <div class="totals-line"><span>Букеты</span><span>${formatPrice(itemsSum)}</span></div>
        ${addonsSum > 0 ? `<div class="totals-line"><span>Дополнения</span><span>${formatPrice(addonsSum)}</span></div>` : ''}
        <div class="totals-line"><span>${state.fulfillment === 'delivery' ? 'Доставка' : 'Самовывоз'}</span><span>${deliveryFee > 0 ? formatPrice(deliveryFee) : 'Бесплатно'}</span></div>
        <div class="totals-line totals-line--grand"><span>Итого</span><span>${formatPrice(grandTotal)}</span></div>
        <div class="uds-line">+${udsBonus} бонусов UDS (код ebqp5882)</div>
      </div>

      <button type="button" class="btn btn--primary btn--full" id="submitOrderBtn">
        Оформить заказ · ${formatPrice(grandTotal)}
      </button>
    `;

    body.querySelectorAll('[data-cart-dec]').forEach((b) => {
      b.onclick = () => {
        const [p, s] = b.dataset.cartDec.split('|');
        updateCartItem(p, s, -1);
      };
    });
    body.querySelectorAll('[data-cart-inc]').forEach((b) => {
      b.onclick = () => {
        const [p, s] = b.dataset.cartInc.split('|');
        updateCartItem(p, s, 1);
      };
    });
    body.querySelectorAll('[data-addon]').forEach((cb) => {
      cb.onchange = () => {
        if (cb.checked) state.selectedAddons.add(cb.dataset.addon);
        else state.selectedAddons.delete(cb.dataset.addon);
        saveState();
        renderCartDrawer();
      };
    });
    body.querySelectorAll('[data-fulfill]').forEach((b) => {
      b.onclick = () => {
        state.fulfillment = b.dataset.fulfill;
        renderCartDrawer();
      };
    });

    const zSel = document.getElementById('checkoutZone');
    if (zSel) zSel.onchange = () => { state.selectedZoneId = zSel.value; saveState(); renderDeliveryZones(document.getElementById('districtSearch').value); renderCartDrawer(); };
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
      const itemsText = state.cart.map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.productId);
        return `${p.name} (${item.sizeKey}) × ${item.qty}`;
      }).join(', ');

      state.orderSubmitted = {
        number: 'DF-' + Math.floor(1100 + Math.random() * 8800),
        itemsText,
        fulfillmentText: state.fulfillment === 'pickup'
          ? `Самовывоз (${state.pickupStudio})`
          : state.isSurprise
            ? `Доставка-сюрприз (${formatPrice(zone.price)})`
            : `Доставка (${formatPrice(zone.price)})${state.recipientAddress.trim() ? ', ' + state.recipientAddress.trim() : ''}`,
        slot: state.deliverySlot,
        phone: state.customerPhone.trim() || 'Уточнить по звонку',
        cardMessage: state.selectedAddons.has('card') ? state.cardMessage.trim() : '',
        total: grandTotal,
      };
      state.cart = [];
      saveState();
      updateCartUI();
      renderCatalog();
      renderCartDrawer();
    };
  }

  /* ========================================================================
     PRODUCT QUICK VIEW & QUIZ MODALS
     ======================================================================== */
  function openProductModal(productId) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    const activeSize = state.selectedSizeByProduct[p.id];
    const price = getProductPrice(p, activeSize);
    const oldPrice = getProductOldPrice(p, activeSize);
    const sizeObj = p.sizes.find((s) => s.key === activeSize) || p.sizes[0];

    const content = document.getElementById('productModalContent');
    content.innerHTML = `
      <img class="pm-img" src="${p.image}" alt="${p.name}" />
      <div>
        <div class="card__meta">${p.deliveryNote}</div>
        <h2 class="modal__title" id="pmTitle">${p.name}</h2>
        <p class="modal__subtitle">${p.composition}</p>

        <div class="size-switch">
          ${p.sizes.map((s) => `<button type="button" class="size-btn ${s.key === activeSize ? 'is-active' : ''}" data-pm-size="${s.key}">${s.label}</button>`).join('')}
        </div>

        <ul class="pm-details">
          <li><strong>Размер:</strong> ${sizeObj.detail}</li>
          <li><strong>Перед отправкой:</strong> пришлём живое фото в Telegram или MAX</li>
          <li><strong>В комплекте:</strong> подкормка Chrysal и памятка по уходу</li>
        </ul>

        <div class="card__footer" style="border-top:none;padding-top:0;">
          <div class="price">
            ${oldPrice ? `<span class="price__old">${formatPrice(oldPrice)}</span>` : ''}
            <span class="price__now" style="font-size:24px;">${formatPrice(price)}</span>
          </div>
          <button type="button" class="btn btn--primary" id="pmAddBtn">В корзину</button>
        </div>
      </div>
    `;

    content.querySelectorAll('[data-pm-size]').forEach((btn) => {
      btn.onclick = () => {
        state.selectedSizeByProduct[p.id] = btn.dataset.pmSize;
        renderCatalog();
        openProductModal(p.id);
      };
    });
    document.getElementById('pmAddBtn').onclick = () => {
      updateCartItem(p.id, state.selectedSizeByProduct[p.id], 1);
      document.getElementById('productModalBackdrop').classList.add('hidden');
      openCart();
    };
    document.getElementById('productModalBackdrop').classList.remove('hidden');
    syncModalLock();
  }

  function renderQuizModal() {
    const body = document.getElementById('quizBody');
    const { occasion, budget, palette } = state.quiz;
    const matches = PRODUCTS.filter((p) => {
      const occOk = p.occasions.includes(occasion);
      const budOk = budget === 'low' ? p.basePrice <= 4500 : budget === 'mid' ? p.basePrice <= 7000 : p.basePrice >= 4600;
      const palOk = palette === 'any' || p.palette === palette;
      return occOk && budOk && palOk;
    });
    const display = matches.length ? matches.slice(0, 3) : PRODUCTS.slice(0, 3);

    body.innerHTML = `
      <div class="quiz-label">Повод</div>
      <div class="quiz-options">
        ${[['romance', 'Любимой'], ['birthday', 'День рождения'], ['newyear', 'Праздник'], ['thanks', 'Коллеге']].map(([k, l]) => `
          <button type="button" class="quiz-opt ${occasion === k ? 'is-active' : ''}" data-q-occ="${k}">${l}</button>
        `).join('')}
      </div>

      <div class="quiz-label">Бюджет</div>
      <div class="quiz-options">
        ${[['low', 'До 4 500 ₽'], ['mid', '4 000 – 7 000 ₽'], ['high', 'От 4 600 ₽']].map(([k, l]) => `
          <button type="button" class="quiz-opt ${budget === k ? 'is-active' : ''}" data-q-bud="${k}">${l}</button>
        `).join('')}
      </div>

      <div class="quiz-label">Оттенок</div>
      <div class="quiz-options">
        ${[['any', 'Любой'], ['pastel', 'Нежный'], ['crimson', 'Яркий'], ['winter', 'Зимний']].map(([k, l]) => `
          <button type="button" class="quiz-opt ${palette === k ? 'is-active' : ''}" data-q-pal="${k}">${l}</button>
        `).join('')}
      </div>

      <div class="quiz-label">Подходящие букеты</div>
      <div class="quiz-results">
        ${display.map((p) => `
          <div class="quiz-row">
            <img src="${p.image}" alt="${p.name}" />
            <div class="quiz-row__meta">
              <div class="quiz-row__name">${p.name}</div>
              <div class="quiz-row__price">${formatPrice(p.basePrice)} · ${p.deliveryNote}</div>
            </div>
            <button type="button" class="btn btn--primary btn--sm" data-q-add="${p.id}">В корзину</button>
          </div>
        `).join('')}
      </div>
    `;

    body.querySelectorAll('[data-q-occ]').forEach((b) => { b.onclick = () => { state.quiz.occasion = b.dataset.qOcc; renderQuizModal(); }; });
    body.querySelectorAll('[data-q-bud]').forEach((b) => { b.onclick = () => { state.quiz.budget = b.dataset.qBud; renderQuizModal(); }; });
    body.querySelectorAll('[data-q-pal]').forEach((b) => { b.onclick = () => { state.quiz.palette = b.dataset.qPal; renderQuizModal(); }; });
    body.querySelectorAll('[data-q-add]').forEach((b) => {
      b.onclick = () => {
        updateCartItem(b.dataset.qAdd, state.selectedSizeByProduct[b.dataset.qAdd], 1);
        document.getElementById('quizModalBackdrop').classList.add('hidden');
        openCart();
      };
    });
  }

  /* ========================================================================
     EVENTS & INITIALIZATION
     ======================================================================== */
  document.getElementById('catalogGrid').addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const { action, id, size } = target.dataset;
    if (action === 'size') {
      state.selectedSizeByProduct[id] = size;
      updateSingleCard(id);
    } else if (action === 'add' || action === 'inc') {
      updateCartItem(id, size, 1);
    } else if (action === 'dec') {
      updateCartItem(id, size, -1);
    } else if (action === 'quickview') {
      openProductModal(id);
    } else if (action === 'contact') {
      document.getElementById('contactModalBackdrop').classList.remove('hidden');
      syncModalLock();
    } else if (action === 'quiz') {
      renderQuizModal();
      document.getElementById('quizModalBackdrop').classList.remove('hidden');
      syncModalLock();
    }
  });

  document.getElementById('categoryFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    state.category = btn.dataset.category;
    document.querySelectorAll('.filter-chip').forEach((c) => {
      const active = c === btn;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-selected', String(active));
    });
    renderCatalog();
  });

  document.getElementById('districtSearch').addEventListener('input', (e) => {
    renderDeliveryZones(e.target.value);
  });

  document.getElementById('zonesList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-zone-pick]');
    if (!btn) return;
    state.selectedZoneId = btn.dataset.zonePick;
    saveState();
    const z = DELIVERY_ZONES.find((x) => x.id === state.selectedZoneId);
    renderDeliveryZones(document.getElementById('districtSearch').value);
    showToast(`Выбран тариф доставки: ${formatPrice(z.price)}`);
  });

  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('mobileCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);

  ['openQuizBtn', 'conciergeQuizBtn'].forEach((id) => {
    document.getElementById(id).addEventListener('click', () => {
      renderQuizModal();
      document.getElementById('quizModalBackdrop').classList.remove('hidden');
      syncModalLock();
    });
  });

  document.getElementById('openContactBtn').addEventListener('click', () => {
    document.getElementById('contactModalBackdrop').classList.remove('hidden');
    syncModalLock();
  });

  document.getElementById('closeProductModal').addEventListener('click', () => {
    document.getElementById('productModalBackdrop').classList.add('hidden');
    syncModalLock();
  });
  document.getElementById('closeQuizModal').addEventListener('click', () => {
    document.getElementById('quizModalBackdrop').classList.add('hidden');
    syncModalLock();
  });
  document.getElementById('closeContactModal').addEventListener('click', () => {
    document.getElementById('contactModalBackdrop').classList.add('hidden');
    syncModalLock();
  });

  ['productModalBackdrop', 'quizModalBackdrop', 'contactModalBackdrop'].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        el.classList.add('hidden');
        syncModalLock();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      document.getElementById('productModalBackdrop').classList.add('hidden');
      document.getElementById('quizModalBackdrop').classList.add('hidden');
      document.getElementById('contactModalBackdrop').classList.add('hidden');
      if (typeof setHeroMenuOpen === 'function') setHeroMenuOpen(false);
      if (typeof setClearOpen === 'function') setClearOpen(false);
      if (typeof setSearchOpen === 'function') setSearchOpen(false);
      syncModalLock();
    }
  });

  document.getElementById('copyUdsBtn').addEventListener('click', async () => {
    const code = 'ebqp5882';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      }
      showToast('Промокод ebqp5882 скопирован');
    } catch {
      showToast('Промокод UDS: ebqp5882');
    }
  });

  /* ========================================================================
     LIQUID MORPH CONTROLS (button becomes menu / search / confirm question)
     ======================================================================== */
  // 1. Header quick menu button ⋮ -> smoothly flows into menu
  const heroMorph = document.getElementById('headerMorphMenu');
  const heroMorphBtn = document.getElementById('headerMorphTrigger');
  function setHeroMenuOpen(open) {
    if (!heroMorph) return;
    heroMorph.dataset.state = open ? 'open' : 'closed';
    heroMorphBtn.setAttribute('aria-expanded', String(open));
  }
  if (heroMorphBtn) {
    heroMorphBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setHeroMenuOpen(heroMorph.dataset.state !== 'open');
    });
    document.getElementById('headerMorphPanel').addEventListener('click', (e) => {
      const act = e.target.closest('[data-morph-action]');
      setHeroMenuOpen(false);
      if (!act) return;
      const action = act.dataset.morphAction;
      if (action === 'quiz') {
        renderQuizModal();
        document.getElementById('quizModalBackdrop').classList.remove('hidden');
        syncModalLock();
      } else if (action === 'catalog') {
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'delivery') {
        document.getElementById('delivery').scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'studios') {
        document.getElementById('studios').scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 2. Delivery search button 🔍 -> expands smoothly into search input
  const searchWrap = document.getElementById('districtMorphSearch');
  const searchToggle = document.getElementById('districtSearchToggle');
  const searchInput = document.getElementById('districtSearch');
  const searchClose = document.getElementById('districtSearchClose');
  const zonesHead = searchWrap ? searchWrap.closest('.zones-panel__head') : null;
  function setSearchOpen(open) {
    if (!searchWrap) return;
    searchWrap.dataset.state = open ? 'open' : 'closed';
    searchToggle.setAttribute('aria-expanded', String(open));
    if (zonesHead) zonesHead.classList.toggle('is-searching', open);
    if (open) {
      setTimeout(() => searchInput.focus(), 140);
    } else if (searchInput.value) {
      searchInput.value = '';
      renderDeliveryZones('');
    }
  }
  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      if (searchWrap.dataset.state !== 'open') setSearchOpen(true);
      else searchInput.focus();
    });
    searchClose.addEventListener('click', () => setSearchOpen(false));
  }

  // 3. Cart clear trash button 🗑 -> flows into confirmation dialog
  const clearMorph = document.getElementById('clearCartMorph');
  const clearTrigger = document.getElementById('clearCartTrigger');
  const clearYes = document.getElementById('clearCartYes');
  const clearNo = document.getElementById('clearCartNo');
  const clearSub = document.getElementById('clearCartSub');
  function setClearOpen(open) {
    if (!clearMorph) return;
    if (open && clearSub) {
      const { totalCount } = getCartTotals();
      clearSub.textContent = `В корзине ${pluralBouquets(totalCount)}`;
    }
    clearMorph.dataset.state = open ? 'open' : 'closed';
    clearTrigger.setAttribute('aria-expanded', String(open));
  }
  if (clearTrigger) {
    clearTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setClearOpen(clearMorph.dataset.state !== 'open');
    });
    clearNo.addEventListener('click', () => setClearOpen(false));
    clearYes.addEventListener('click', () => {
      state.cart = [];
      state.orderSubmitted = null;
      saveState();
      setClearOpen(false);
      updateCartUI();
      renderCatalog();
      renderCartDrawer();
      showToast('Корзина очищена');
    });
  }

  // Close morph popovers when tapping outside
  document.addEventListener('click', (e) => {
    if (heroMorph && heroMorph.dataset.state === 'open' && !heroMorph.contains(e.target)) {
      setHeroMenuOpen(false);
    }
    if (clearMorph && clearMorph.dataset.state === 'open' && !clearMorph.contains(e.target)) {
      setClearOpen(false);
    }
  });

  // Passive sticky header elevation on scroll (zero rAF, zero layout thrashing)
  const siteHeader = document.getElementById('siteHeader');
  let headerScrolled = false;
  window.addEventListener('scroll', () => {
    const next = window.scrollY > 12;
    if (next !== headerScrolled) {
      headerScrolled = next;
      siteHeader.classList.toggle('is-scrolled', next);
    }
  }, { passive: true });

  renderCatalog();
  renderDeliveryZones();
  updateCartUI();
})();
