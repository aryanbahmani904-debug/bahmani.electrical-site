/**
 * الکتریکی بهمنی — هسته مشترک رابط کاربری (Header / Footer / Search / Wishlist / FAQ / Toast)
 */

window.BahmaniUI = (function () {
  const WISHLIST_KEY = 'bahmani_wishlist_v1';
  const AUTH_KEY = 'bahmani_auth_user_v1';
  let otpState = { phone: '', code: '', timerId: null, secondsLeft: 0 };

  const ICONS = {
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    lightbulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    cable: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2h2"/><path d="M21 7v6a4 4 0 0 1-4 4"/><circle cx="7" cy="3" r="1"/><circle cx="21" cy="5" r="1"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>',
    toggle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="5" width="22" height="14" rx="7"/><circle cx="8" cy="12" r="3"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
  };

  const NAV_ITEMS = [
    { key: 'home', label: 'صفحه اصلی', href: 'index.html' },
    { key: 'products', label: 'فروشگاه', href: 'products.html' },
    { key: 'categories', label: 'دسته‌بندی‌ها', href: 'categories.html' },
    { key: 'about', label: 'درباره ما', href: 'about.html' },
    { key: 'contact', label: 'تماس با ما', href: 'contact.html' },
    { key: 'faq', label: 'سوالات متداول', href: 'faq.html' }
  ];

  function icon(name) {
    return ICONS[name] || ICONS.box;
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toPersianDigits(input) {
    const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(input ?? '').replace(/\d/g, (d) => map[d]);
  }

  function toLatinDigits(input) {
    return String(input ?? '')
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  }

  function formatPrice(amount) {
    const num = Number(amount) || 0;
    return num.toLocaleString('fa-IR');
  }

  function discountPercent(price, discountPrice) {
    if (!discountPrice || discountPrice >= price) return 0;
    return Math.round(((price - discountPrice) / price) * 100);
  }

  // Wishlist (LocalStorage)
  function getWishlist() {
    try {
      const list = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    let list = getWishlist();
    let added = false;
    if (list.includes(productId)) {
      list = list.filter((id) => id !== productId);
    } else {
      list.push(productId);
      added = true;
    }
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    updateWishlistBadges();
    document.querySelectorAll(`[data-wish-id="${productId}"]`).forEach((btn) => {
      btn.classList.toggle('active', added);
      btn.setAttribute('aria-pressed', added ? 'true' : 'false');
      btn.innerHTML = added ? icon('heartFill') : icon('heart');
    });
    showToast(added ? 'به فهرست علاقه‌مندی‌ها اضافه شد.' : 'از فهرست علاقه‌مندی‌ها حذف شد.');
    return added;
  }

  function updateCartBadges() {
    const count = window.BahmaniCart ? window.BahmaniCart.getItemCount() : 0;
    document.querySelectorAll('.js-cart-count').forEach((el) => {
      el.textContent = toPersianDigits(count);
    });
  }

  function updateWishlistBadges() {
    const count = getWishlist().length;
    document.querySelectorAll('.js-wish-count').forEach((el) => {
      el.textContent = toPersianDigits(count);
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  }

  // Toast notifications
  function showToast(message) {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `${icon('check')}<span>${escapeHtml(message)}</span>`;
    wrap.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  // Reusable Product Card
  function renderProductCard(product, options = {}) {
    const mode = options.mode || 'default'; // 'default' | 'compact' | 'offer'
    const hasDiscount = product.discountPrice !== null && product.discountPrice < product.price;
    const pct = discountPercent(product.price, product.discountPrice);
    const activePrice = hasDiscount ? product.discountPrice : product.price;
    const wished = isWishlisted(product.id);
    const detailUrl = `product.html?id=${encodeURIComponent(product.id)}`;

    if (mode === 'compact') {
      return `
        <article class="product-card product-card-compact">
          <a href="${detailUrl}" class="product-card-media">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
          </a>
          <div class="product-card-body">
            <h3 class="product-card-title">
              <a href="${detailUrl}">${escapeHtml(product.shortName || product.name)}</a>
            </h3>
            <div class="product-card-footer">
              <span class="price-current">${formatPrice(activePrice)} <span class="price-unit">تومان</span></span>
              <a href="${detailUrl}" class="btn btn-outline btn-sm">مشاهده</a>
            </div>
          </div>
        </article>
      `;
    }

    if (mode === 'offer') {
      return `
        <article class="product-card">
          <div class="product-card-media">
            <a href="${detailUrl}" style="display:block;width:100%;height:100%;">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
            </a>
            ${pct > 0 ? `<span class="product-discount-tag">${toPersianDigits(pct)}٪ تخفیف</span>` : ''}
          </div>
          <div class="product-card-body">
            <h3 class="product-card-title">
              <a href="${detailUrl}">${escapeHtml(product.shortName || product.name)}</a>
            </h3>
            <div class="product-card-price-row" style="margin-bottom:0;padding-top:12px;">
              <div class="price-block">
                ${hasDiscount ? `<span class="price-old">${formatPrice(product.price)} تومان</span>` : ''}
                <span class="price-current">${formatPrice(activePrice)} <span class="price-unit">تومان</span></span>
              </div>
              <a href="${detailUrl}" class="btn btn-primary btn-sm">مشاهده محصول</a>
            </div>
          </div>
        </article>
      `;
    }

    const showDualActions = options.dualActions !== false;
    return `
      <article class="product-card">
        <div class="product-card-media">
          <a href="${detailUrl}" style="display:block;width:100%;height:100%;">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
          </a>
          ${pct > 0 ? `<span class="product-discount-tag">${toPersianDigits(pct)}٪ تخفیف</span>` : ''}
          <button type="button" class="product-wish-btn ${wished ? 'active' : ''}" data-wish-id="${product.id}" aria-pressed="${wished ? 'true' : 'false'}" aria-label="افزودن به علاقه‌مندی‌ها">
            ${wished ? icon('heartFill') : icon('heart')}
          </button>
        </div>
        <div class="product-card-body">
          <div class="product-card-meta">
            <span>${escapeHtml(product.categoryLabel)}${options.showBrand ? ' · ' + escapeHtml(product.brand) : ''}</span>
            <span class="product-card-rating">${icon('star')} ${toPersianDigits(product.rating)}</span>
          </div>
          <h3 class="product-card-title">
            <a href="${detailUrl}">${escapeHtml(product.shortName || product.name)}</a>
          </h3>
          ${options.hideDesc ? '' : `<p class="product-card-desc">${escapeHtml(product.summary)}</p>`}
          <div class="product-card-price-row">
            <div class="price-block">
              ${hasDiscount ? `<span class="price-old">${formatPrice(product.price)} تومان</span>` : ''}
              <span class="price-current">${formatPrice(activePrice)} <span class="price-unit">تومان</span></span>
            </div>
            <span class="stock-label ${product.inStock ? 'stock-in' : 'stock-out'}">
              ${product.inStock ? 'موجود' : 'ناموجود'}
            </span>
          </div>
          <div class="product-card-actions ${showDualActions ? '' : 'single'}">
            ${
              product.inStock
                ? `<button type="button" class="btn btn-primary btn-sm" data-add-cart="${product.id}">${icon('cart')} افزودن به سبد خرید</button>`
                : `<button type="button" class="btn btn-primary btn-sm" disabled>ناموجود</button>`
            }
            ${showDualActions ? `<a href="${detailUrl}" class="btn btn-outline btn-sm">مشاهده محصول</a>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCardEvents(root = document) {
    root.querySelectorAll('[data-add-cart]').forEach((btn) => {
      if (btn.dataset.bound === '1') return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        const res = window.BahmaniCart.addItem(btn.dataset.addCart, 1);
        showToast(res.message);
      });
    });

    root.querySelectorAll('[data-wish-id]').forEach((btn) => {
      if (btn.dataset.bound === '1') return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleWishlist(btn.dataset.wishId);
      });
    });
  }

  // Modals (Wishlist & Recent Local Orders)
  function ensureModalRoot() {
    let modal = document.getElementById('bahmani-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'bahmani-modal';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="bahmani-modal-title">
          <div class="modal-head">
            <h3 id="bahmani-modal-title"></h3>
            <button type="button" class="modal-close" id="bahmani-modal-close" aria-label="بستن">${icon('close')}</button>
          </div>
          <div class="modal-body" id="bahmani-modal-body"></div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      modal.querySelector('#bahmani-modal-close').addEventListener('click', closeModal);
    }
    return modal;
  }

  function openModal(title, htmlContent) {
    const modal = ensureModalRoot();
    modal.querySelector('#bahmani-modal-title').textContent = title;
    modal.querySelector('#bahmani-modal-body').innerHTML = htmlContent;
    modal.classList.add('open');
  }

  function closeModal() {
    stopOtpTimer();
    const modal = document.getElementById('bahmani-modal');
    if (modal) modal.classList.remove('open');
  }

  function openWishlistModal() {
    const ids = getWishlist();
    const products = (window.BAHMANI_PRODUCTS || []).filter((p) => ids.includes(p.id));
    if (products.length === 0) {
      openModal(
        'علاقه‌مندی‌های شما',
        '<p style="text-align:center;color:var(--color-text-muted);padding:24px 0;">هنوز محصولی به فهرست علاقه‌مندی‌ها اضافه نکرده‌اید.</p>'
      );
      return;
    }
    const html = products
      .map((p) => {
        const price = window.BahmaniCart.getEffectivePrice(p);
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--color-border);">
            <a href="product.html?id=${encodeURIComponent(p.id)}" style="display:flex;align-items:center;gap:12px;min-width:0;">
              <img src="${p.image}" alt="${escapeHtml(p.name)}" style="width:56px;height:44px;object-fit:cover;border-radius:6px;border:1px solid var(--color-border);flex-shrink:0;" />
              <div style="min-width:0;">
                <div style="font-weight:700;font-size:0.9rem;color:var(--color-navy);">${escapeHtml(p.shortName || p.name)}</div>
                <div style="font-size:0.82rem;color:var(--color-text-muted);">${formatPrice(price)} تومان</div>
              </div>
            </a>
            <button type="button" class="cart-remove-btn" data-remove-wish="${p.id}">${icon('trash')}</button>
          </div>
        `;
      })
      .join('');
    openModal('علاقه‌مندی‌های شما', html);
    document.querySelectorAll('[data-remove-wish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleWishlist(btn.dataset.removeWish);
        openWishlistModal();
      });
    });
  }

  // Auth Phone Verification (Demo LocalStorage OTP — ready for real SMS backend)
  function getAuthUser() {
    try {
      const data = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
      return data && data.phone ? data : null;
    } catch {
      return null;
    }
  }

  function setAuthUser(phone) {
    try {
      localStorage.setItem(
        AUTH_KEY,
        JSON.stringify({ phone, verifiedAt: new Date().toISOString() })
      );
    } catch {
      // ignore
    }
    updateAuthIcons();
  }

  function clearAuthUser() {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
    updateAuthIcons();
  }

  function updateAuthIcons() {
    const user = getAuthUser();
    document.querySelectorAll('.js-open-auth').forEach((btn) => {
      btn.setAttribute(
        'title',
        user ? `حساب کاربری (${user.phone})` : 'ورود با شماره موبایل'
      );
      btn.setAttribute(
        'aria-label',
        user ? `حساب کاربری (${user.phone})` : 'ورود با شماره موبایل'
      );
    });
  }

  function stopOtpTimer() {
    if (otpState.timerId) {
      clearInterval(otpState.timerId);
      otpState.timerId = null;
    }
  }

  function openAuthModal() {
    stopOtpTimer();
    const user = getAuthUser();
    if (user) {
      const orders = window.BahmaniOrder ? window.BahmaniOrder.getOrders() : [];
      openModal(
        'حساب کاربری شما',
        `
        <div style="text-align:center;padding:8px 0 18px;border-bottom:1px solid var(--color-border);margin-bottom:16px;">
          <div style="width:52px;height:52px;border-radius:9999px;background:var(--color-success-bg);color:var(--color-success);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">
            ${icon('check')}
          </div>
          <div style="font-weight:700;color:var(--color-navy);font-size:1rem;">شماره موبایل تایید شده است</div>
          <div dir="ltr" style="margin-top:6px;font-weight:800;font-size:1.05rem;color:var(--color-text);">${escapeHtml(user.phone)}</div>
        </div>
        <div style="display:grid;gap:10px;">
          <button type="button" class="btn btn-outline btn-block" id="auth-view-orders-btn">
            ${icon('box')}
            مشاهده سفارش‌های محلی (${toPersianDigits(orders.length)})
          </button>
          <button type="button" class="btn btn-outline btn-block" id="auth-logout-btn" style="color:var(--color-danger);border-color:#FECACA;">
            خروج از حساب کاربری
          </button>
        </div>
        `
      );
      document.getElementById('auth-view-orders-btn')?.addEventListener('click', openOrdersModal);
      document.getElementById('auth-logout-btn')?.addEventListener('click', () => {
        clearAuthUser();
        closeModal();
        showToast('از حساب کاربری خارج شدید.');
      });
      return;
    }

    renderAuthPhoneStep();
  }

  function renderAuthPhoneStep(prefillPhone = '') {
    stopOtpTimer();
    openModal(
      'ورود / تایید شماره موبایل',
      `
      <form id="auth-phone-form" novalidate>
        <p style="font-size:0.9rem;color:var(--color-text-muted);margin-bottom:16px;line-height:1.7;">
          برای ورود یا پیگیری سفارش‌های خود، شماره موبایل‌تان را وارد کنید تا کد تایید برای شما ارسال شود.
        </p>
        <div class="form-field">
          <label for="auth-phone-input">شماره موبایل <span class="form-required">*</span></label>
          <input
            type="tel"
            id="auth-phone-input"
            class="form-control"
            placeholder="09123456789"
            dir="ltr"
            maxlength="11"
            value="${escapeHtml(prefillPhone)}"
            required
          />
          <span class="field-error" id="auth-phone-error"></span>
        </div>
        <button type="submit" class="btn btn-primary btn-block btn-lg">تایید شماره موبایل</button>
        <p style="font-size:0.78rem;color:var(--color-text-muted);margin-top:12px;line-height:1.6;">
          در نسخه استاتیک فعلی، پنل پیامک واقعی متصل نیست و یک کد تایید آزمایشی در همین پنجره نمایش داده می‌شود.
        </p>
      </form>
      `
    );

    const form = document.getElementById('auth-phone-form');
    const input = document.getElementById('auth-phone-input');
    const err = document.getElementById('auth-phone-error');
    setTimeout(() => input?.focus(), 60);

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = toLatinDigits(input.value.trim()).replace(/[\s-]/g, '');
      if (!/^09\d{9}$/.test(raw)) {
        err.textContent = 'لطفاً شماره موبایل معتبر ۱۱ رقمی با شروع 09 وارد کنید.';
        input.classList.add('invalid');
        return;
      }
      err.textContent = '';
      input.classList.remove('invalid');
      const code = String(Math.floor(10000 + Math.random() * 90000));
      otpState = { phone: raw, code, timerId: null, secondsLeft: 60 };
      renderAuthOtpStep();
    });
  }

  function renderAuthOtpStep() {
    stopOtpTimer();
    openModal(
      'وارد کردن کد تایید',
      `
      <form id="auth-otp-form" novalidate>
        <p style="font-size:0.9rem;color:var(--color-text-muted);margin-bottom:14px;line-height:1.7;">
          کد تایید ۵ رقمی برای شماره <strong dir="ltr" style="color:var(--color-navy);">${escapeHtml(otpState.phone)}</strong> آماده شده است. لطفاً آن را در کادر زیر وارد کنید.
        </p>
        <div class="otp-demo-box">
          <strong>حالت آزمایشی (بدون سرویس پیامک واقعی):</strong>
          <div>کد تایید شما برای تست این مرحله:</div>
          <span class="otp-demo-code">${escapeHtml(otpState.code)}</span>
        </div>
        <div class="form-field">
          <label for="auth-otp-input">کد تایید ۵ رقمی <span class="form-required">*</span></label>
          <input
            type="text"
            id="auth-otp-input"
            class="form-control otp-code-input"
            inputmode="numeric"
            maxlength="5"
            placeholder="-----"
            required
          />
          <span class="field-error" id="auth-otp-error"></span>
        </div>
        <button type="submit" class="btn btn-primary btn-block btn-lg">بررسی کد و ورود</button>
        <div class="auth-meta-row">
          <button type="button" class="auth-link-btn" id="auth-change-phone-btn">تغییر شماره موبایل</button>
          <button type="button" class="auth-link-btn" id="auth-resend-btn" disabled>ارسال مجدد (<span id="auth-timer">۶۰</span> ثانیه)</button>
        </div>
      </form>
      `
    );

    const form = document.getElementById('auth-otp-form');
    const input = document.getElementById('auth-otp-input');
    const err = document.getElementById('auth-otp-error');
    const timerSpan = document.getElementById('auth-timer');
    const resendBtn = document.getElementById('auth-resend-btn');
    setTimeout(() => input?.focus(), 60);

    otpState.secondsLeft = 60;
    otpState.timerId = setInterval(() => {
      otpState.secondsLeft -= 1;
      if (otpState.secondsLeft <= 0) {
        stopOtpTimer();
        if (resendBtn) {
          resendBtn.disabled = false;
          resendBtn.textContent = 'ارسال مجدد کد';
        }
      } else if (timerSpan) {
        timerSpan.textContent = toPersianDigits(otpState.secondsLeft);
      }
    }, 1000);

    document.getElementById('auth-change-phone-btn')?.addEventListener('click', () => {
      renderAuthPhoneStep(otpState.phone);
    });

    resendBtn?.addEventListener('click', () => {
      otpState.code = String(Math.floor(10000 + Math.random() * 90000));
      renderAuthOtpStep();
      showToast('کد تایید آزمایشی جدید تولید شد.');
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = toLatinDigits(input.value.trim()).replace(/\D/g, '');
      if (entered.length !== 5) {
        err.textContent = 'لطفاً کد ۵ رقمی را به‌طور کامل وارد کنید.';
        input.classList.add('invalid');
        return;
      }
      if (entered !== otpState.code) {
        err.textContent = 'کد واردشده صحیح نیست. لطفاً دوباره بررسی کنید.';
        input.classList.add('invalid');
        return;
      }
      stopOtpTimer();
      setAuthUser(otpState.phone);
      closeModal();
      showToast(`شماره ${otpState.phone} با موفقیت تایید شد.`);
    });
  }

  function openOrdersModal() {
    const orders = window.BahmaniOrder ? window.BahmaniOrder.getOrders() : [];
    if (orders.length === 0) {
      openModal(
        'سفارش‌های ثبت‌شده در این مرورگر',
        `<div style="text-align:center;padding:24px 0;">
          <p style="color:var(--color-text-muted);margin-bottom:16px;">هنوز سفارشی در این مرورگر ثبت نشده است.</p>
          <a href="products.html" class="btn btn-primary btn-sm">مشاهده فروشگاه</a>
        </div>`
      );
      return;
    }
    const html = orders
      .map(
        (o) => `
        <a href="order-success.html?order=${encodeURIComponent(o.orderNumber)}" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid var(--color-border);border-radius:var(--radius-sm);margin-bottom:10px;">
          <div>
            <div style="font-weight:700;color:var(--color-navy);direction:ltr;text-align:right;">${escapeHtml(o.orderNumber)}</div>
            <div style="font-size:0.82rem;color:var(--color-text-muted);">${formatPrice(o.pricing.grandTotal)} تومان</div>
          </div>
          <span class="order-status-badge order-status-${o.status}">${escapeHtml(window.BahmaniOrder.getStatusLabel(o.status))}</span>
        </a>
      `
      )
      .join('');
    openModal('سفارش‌های محلی شما', `<p style="font-size:0.82rem;color:var(--color-text-muted);margin-bottom:14px;">این سفارش‌ها به‌صورت آزمایشی در مرورگر شما ذخیره شده‌اند.</p>${html}`);
  }

  // Render Header
  function renderHeader(activePage) {
    const host = document.getElementById('site-header');
    if (!host) return;
    const initialQuery = new URLSearchParams(window.location.search).get('q') || '';
    const navHtml = NAV_ITEMS.map(
      (item) =>
        `<a href="${item.href}" class="nav-link ${activePage === item.key ? 'active' : ''}">${item.label}</a>`
    ).join('');

    const drawerNavHtml = NAV_ITEMS.map(
      (item) =>
        `<a href="${item.href}" class="mobile-drawer-link ${activePage === item.key ? 'active' : ''}"><span>${item.label}</span>${icon('chevronLeft')}</a>`
    ).join('');

    host.className = 'site-header';
    host.innerHTML = `
      <div class="header-main">
        <div class="container">
          <div class="header-main-inner">
            <div class="header-brand-wrap">
              <button type="button" class="mobile-menu-btn" id="open-drawer-btn" aria-label="باز کردن منو">
                ${icon('menu')}
              </button>
              <a href="index.html" class="brand-logo" aria-label="صفحه اصلی الکتریکی بهمنی">
                <span class="brand-icon">${icon('bolt')}</span>
                <span class="brand-text">
                  <span class="brand-title">الکتریکی بهمنی</span>
                  <span class="brand-subtitle">Bahmani Electrical</span>
                </span>
              </a>
            </div>

            <form class="header-search header-search-desktop js-global-search" action="products.html" method="get" role="search">
              <input type="search" name="q" value="${escapeHtml(initialQuery)}" placeholder="جستجوی بخاری برقی، لامپ LED، محافظ..." aria-label="جستجوی محصولات" />
              <button type="submit" class="header-search-btn" aria-label="جستجو">${icon('search')}</button>
            </form>

            <div class="header-actions">
              <button type="button" class="icon-action-btn js-open-auth" aria-label="ورود با شماره موبایل" title="ورود با شماره موبایل">
                ${icon('user')}
              </button>
              <button type="button" class="icon-action-btn header-wish-desktop js-open-wishlist" aria-label="علاقه‌مندی‌ها" title="علاقه‌مندی‌ها">
                ${icon('heart')}
                <span class="action-badge js-wish-count" style="display:none;">۰</span>
              </button>
              <a href="cart.html" class="header-cart-btn" aria-label="سبد خرید">
                ${icon('cart')}
                <span class="header-cart-label">سبد خرید</span>
                <span class="cart-count-pill js-cart-count">۰</span>
              </a>
            </div>
          </div>

          <form class="header-search header-search-mobile js-global-search" action="products.html" method="get" role="search">
            <input type="search" name="q" value="${escapeHtml(initialQuery)}" placeholder="جستجوی بخاری، لامپ LED، محافظ..." aria-label="جستجوی محصولات" />
            <button type="submit" class="header-search-btn" aria-label="جستجو">${icon('search')}</button>
          </form>
        </div>
      </div>

      <nav class="header-nav" aria-label="منوی اصلی">
        <div class="container header-nav-inner">
          <div class="nav-links">${navHtml}</div>
          <a href="contact.html" class="header-nav-note">
            ${icon('headset')}
            <span>مشاوره تخصصی انتخاب کالا</span>
          </a>
        </div>
      </nav>
    `;

    // Mobile drawer injected once at body level
    if (!document.getElementById('mobile-drawer')) {
      const backdrop = document.createElement('div');
      backdrop.className = 'drawer-backdrop';
      backdrop.id = 'drawer-backdrop';

      const drawer = document.createElement('aside');
      drawer.className = 'mobile-drawer';
      drawer.id = 'mobile-drawer';
      drawer.setAttribute('aria-label', 'منوی موبایل');
      drawer.innerHTML = `
        <div class="mobile-drawer-head">
          <span class="brand-logo">
            <span class="brand-icon">${icon('bolt')}</span>
            <span class="brand-text">
              <span class="brand-title">الکتریکی بهمنی</span>
              <span class="brand-subtitle">Bahmani Electrical</span>
            </span>
          </span>
          <button type="button" class="drawer-close-btn" id="close-drawer-btn" aria-label="بستن منو">${icon('close')}</button>
        </div>
        <div class="mobile-drawer-links">
          ${drawerNavHtml}
          <a href="cart.html" class="mobile-drawer-link"><span>سبد خرید (<span class="js-cart-count">۰</span>)</span>${icon('cart')}</a>
          <button type="button" class="mobile-drawer-link js-open-wishlist" style="width:100%;"><span>علاقه‌مندی‌ها</span>${icon('heart')}</button>
          <button type="button" class="mobile-drawer-link js-open-auth" style="width:100%;"><span>ورود با شماره موبایل</span>${icon('user')}</button>
          <button type="button" class="mobile-drawer-link js-open-orders" style="width:100%;"><span>سفارش‌های محلی من</span>${icon('box')}</button>
        </div>
        <div class="mobile-drawer-footer">
          <a href="products.html" class="btn btn-primary btn-block">مشاهده همه محصولات</a>
        </div>
      `;
      document.body.appendChild(backdrop);
      document.body.appendChild(drawer);

      const closeDrawer = () => {
        backdrop.classList.remove('open');
        drawer.classList.remove('open');
      };
      backdrop.addEventListener('click', closeDrawer);
      drawer.querySelector('#close-drawer-btn').addEventListener('click', closeDrawer);
    }

    host.querySelector('#open-drawer-btn').addEventListener('click', () => {
      document.getElementById('drawer-backdrop').classList.add('open');
      document.getElementById('mobile-drawer').classList.add('open');
    });

    document.querySelectorAll('.js-open-wishlist').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('drawer-backdrop')?.classList.remove('open');
        document.getElementById('mobile-drawer')?.classList.remove('open');
        openWishlistModal();
      });
    });

    document.querySelectorAll('.js-open-auth').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('drawer-backdrop')?.classList.remove('open');
        document.getElementById('mobile-drawer')?.classList.remove('open');
        openAuthModal();
      });
    });

    document.querySelectorAll('.js-open-orders').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('drawer-backdrop')?.classList.remove('open');
        document.getElementById('mobile-drawer')?.classList.remove('open');
        openOrdersModal();
      });
    });

    updateAuthIcons();
    updateCartBadges();
    updateWishlistBadges();
  }

  // Render Footer
  function renderFooter(options = {}) {
    const host = document.getElementById('site-footer');
    if (!host) return;
    const ctaHtml = options.showCtaBand
      ? `
        <div class="site-cta-band">
          <div class="container">
            <h2>برای خریدی مطمئن آماده‌اید؟</h2>
            <p>محصول مورد نیازتان را پیدا کنید و با چند کلیک سفارش خود را ثبت نمایید.</p>
            <a href="products.html" class="btn btn-primary btn-lg">
              ${icon('store')}
              مشاهده فروشگاه
            </a>
          </div>
        </div>
      `
      : '';

    host.innerHTML = `
      ${ctaHtml}
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo">
                <span class="brand-icon">${icon('bolt')}</span>
                <span class="brand-text">
                  <span class="brand-title">الکتریکی بهمنی</span>
                  <span class="brand-subtitle">Bahmani Electrical</span>
                </span>
              </a>
              <p class="footer-brand-desc">
                مرجع تخصصی عرضه انواع تجهیزات الکتریکی، روشنایی، بخاری برقی، محافظ و سیم و کابل استاندارد.
              </p>
              <div class="footer-contact-info">
                <div class="footer-contact-row">
                  ${icon('mapPin')}
                  <span><strong>آدرس:</strong> ${escapeHtml((window.BAHMANI_CONFIG && window.BAHMANI_CONFIG.contact && window.BAHMANI_CONFIG.contact.address) || 'کردستان، سنندج، چهارراه وکیل به سمت پل مردوخ، روبه‌روی بیمه دانا، الکتریکی بهمنی')}</span>
                </div>
                <div class="footer-contact-row">
                  ${icon('phone')}
                  <span><strong>شماره تماس:</strong> <a href="tel:${escapeHtml((window.BAHMANI_CONFIG && window.BAHMANI_CONFIG.contact && window.BAHMANI_CONFIG.contact.phone) || '09186610054')}" dir="ltr" style="display:inline-block;color:inherit;text-decoration:none;">${escapeHtml((window.BAHMANI_CONFIG && window.BAHMANI_CONFIG.contact && window.BAHMANI_CONFIG.contact.phone) || '09186610054')}</a></span>
                </div>
              </div>
            </div>

            <div class="footer-col">
              <h4>دسترسی سریع</h4>
              <div class="footer-links">
                <a href="index.html">صفحه اصلی</a>
                <a href="products.html">فروشگاه</a>
                <a href="categories.html">دسته‌بندی‌ها</a>
                <a href="about.html">درباره ما</a>
                <a href="cart.html">سبد خرید</a>
              </div>
            </div>

            <div class="footer-col">
              <h4>دسته‌بندی‌ها</h4>
              <div class="footer-links">
                <a href="products.html?cat=heaters">بخاری برقی</a>
                <a href="products.html?cat=lighting">لامپ و روشنایی</a>
                <a href="products.html?cat=surge-protectors">محافظ برق</a>
                <a href="products.html?cat=cables">سیم و کابل</a>
                <a href="products.html?cat=power-strips">چندراهی برق</a>
              </div>
            </div>

            <div class="footer-col">
              <h4>پشتیبانی</h4>
              <div class="footer-links">
                <a href="contact.html">تماس با ما</a>
                <a href="faq.html">سوالات متداول</a>
                <a href="faq.html#shipping">شرایط ارسال</a>
                <button type="button" class="js-open-orders">پیگیری سفارش</button>
              </div>
            </div>

            <div class="footer-col">
              <h4>شبکه‌های اجتماعی</h4>
              <div class="footer-links">
                <a href="contact.html">Instagram (قابل ویرایش)</a>
                <a href="contact.html">Telegram (قابل ویرایش)</a>
                <a href="contact.html">WhatsApp (قابل ویرایش)</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p>تمامی حقوق برای فروشگاه الکتریکی بهمنی محفوظ است.</p>
            <p class="footer-note">نسخه نمایشی مستقل بدون وابستگی به پیام‌رسان — آماده اتصال به درگاه پرداخت آنلاین در آینده.</p>
          </div>
        </div>
      </footer>
    `;

    host.querySelectorAll('.js-open-orders').forEach((btn) => {
      btn.addEventListener('click', openOrdersModal);
    });
  }

  // Render FAQ Accordions
  function renderFaqGroups(containerId, groups) {
    const root = document.getElementById(containerId);
    if (!root) return;
    root.innerHTML = groups
      .map(
        (group, gIdx) => `
        <div class="faq-group" ${group.id ? `id="${group.id}"` : ''}>
          ${
            group.category
              ? `<h2 class="faq-group-title"><span class="faq-group-dot"></span>${escapeHtml(group.category)}</h2>`
              : ''
          }
          <div class="faq-list">
            ${group.items
              .map(
                (item, idx) => `
                <div class="faq-item ${gIdx === 0 && idx === 0 ? 'open' : ''}">
                  <button type="button" class="faq-trigger" aria-expanded="${gIdx === 0 && idx === 0 ? 'true' : 'false'}">
                    <span>${escapeHtml(item.q)}</span>
                    ${icon('chevronDown')}
                  </button>
                  <div class="faq-panel">${escapeHtml(item.a)}</div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      `
      )
      .join('');

    root.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  // Initialize common chrome
  document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const activePage = body.dataset.page || '';
    const showCtaBand = body.dataset.ctaBand === 'true';
    renderHeader(activePage);
    renderFooter({ showCtaBand });
    bindProductCardEvents(document);
    document.addEventListener('bahmani:cart-updated', updateCartBadges);
  });

  return {
    icon,
    escapeHtml,
    toPersianDigits,
    toLatinDigits,
    formatPrice,
    discountPercent,
    isWishlisted,
    toggleWishlist,
    updateCartBadges,
    showToast,
    renderProductCard,
    bindProductCardEvents,
    renderFaqGroups,
    openOrdersModal,
    openWishlistModal,
    openAuthModal
  };
})();
