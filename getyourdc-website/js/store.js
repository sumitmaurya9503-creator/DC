// =========================================================================
// getyourDC — Shared Multi-Page State & Global Layout (localStorage Synced)
// =========================================================================
const STORAGE_KEY = 'getyourdc_multipage_v1';

const DEFAULT_STATE = {
  freeShippingThreshold: 1499,
  cms: {
    announcement: 'Free shipping over ₹1,499 — Use code DCFIRST for 10% off',
    eyebrow: 'Drop 04 — Mumbai',
    headline: 'The Oversized Drop.',
    subtext: '240–380 GSM French terry and washed cotton twill. Boxy silhouettes cut for everyday Indian street wear.',
    cta: 'Shop Drop 04',
    showLookbook: true,
    categories: [
      { id: 'tees', label: 'Oversized Tees' },
      { id: 'cargos', label: 'Cargo Pants' },
      { id: 'hoodies', label: 'Hoodies' }
    ]
  },
  seo: {
    title: 'getyourDC — Drop 04 | Heavyweight Indian Streetwear',
    description: 'Independent Indian streetwear built around 240–380 GSM heavyweight fabrics and quiet, enduring silhouettes.'
  },
  products: [
    {
      id: 'boxy-tee-charcoal',
      name: 'Heavyweight Boxy Tee',
      color: 'Washed Charcoal',
      colorHex: '#2E3033',
      category: 'tees',
      fabric: '240 GSM French Terry Cotton',
      price: 1299,
      compareAt: 1999,
      tag: 'New',
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 14, M: 22, L: 18, XL: 9 },
      image: 'assets/images/boxy-tee-charcoal.jpg',
      description: 'Garment-washed 240 GSM combed cotton with a dense 1.2-inch ribbed collar and dropped shoulder seam. Holds a crisp, structured silhouette all day.'
    },
    {
      id: 'utility-cargo-olive',
      name: 'Relaxed Utility Cargo',
      color: 'Forest Olive',
      colorHex: '#46543E',
      category: 'cargos',
      fabric: '100% Brushed Cotton Twill',
      price: 1899,
      compareAt: null,
      tag: '',
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 8, M: 16, L: 12, XL: 6 },
      image: 'assets/images/utility-cargo-olive.jpg',
      description: 'Wide-leg articulated utility trouser crafted in sturdy olive cotton twill with gusseted bellow pockets and subtle knee darts for clean drape over sneakers.'
    },
    {
      id: 'terry-hoodie-bone',
      name: 'Boxy Terry Hoodie',
      color: 'Warm Bone',
      colorHex: '#E8E2D5',
      category: 'hoodies',
      fabric: '380 GSM Heavyweight Terry',
      price: 2299,
      compareAt: null,
      tag: 'Low Stock',
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 2, M: 4, L: 3, XL: 0 },
      image: 'assets/images/terry-hoodie-bone.jpg',
      description: 'Drawstring-free double-lined hood with a cropped boxy torso and heavy rib cuffs. Engineered from 380 GSM loop-back French terry in warm bone ecru.'
    },
    {
      id: 'boxy-tee-cobalt',
      name: 'Heavyweight Boxy Tee',
      color: 'Muted Cobalt',
      colorHex: '#3A5376',
      category: 'tees',
      fabric: '240 GSM French Terry Cotton',
      price: 1499,
      compareAt: null,
      tag: '',
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 11, M: 19, L: 15, XL: 8 },
      image: 'assets/images/boxy-tee-cobalt.jpg',
      description: 'Our signature 240 GSM boxy cut finished in a muted mineral cobalt dye. Pre-shrunk and enzyme-washed for a matte, lived-in handfeel.'
    }
  ],
  bag: [],
  wishlist: [],
  appliedCouponCode: null,
  userProfile: {
    name: 'Kabir Sharma',
    email: 'kabir.s@gmail.com',
    phone: '+91 98200 12345',
    address: 'Flat 402, Bandra West',
    city: 'Mumbai',
    pin: '400050'
  },
  orders: [
    { id: 'DC-4092', customer: 'Kabir Sharma', city: 'Mumbai', items: 'Heavyweight Boxy Tee (M), Relaxed Utility Cargo (L)', payment: 'UPI (Razorpay)', total: 2999, status: 'Shipped', courier: 'BlueDart Air', awb: 'BD88410294IN', date: 'Dec 09, 2026' },
    { id: 'DC-4091', customer: 'Rhea Nair', city: 'Bengaluru', items: 'Boxy Terry Hoodie (S)', payment: 'Card', total: 2299, status: 'Delivered', courier: 'Delhivery', awb: 'DL99204118IN', date: 'Dec 05, 2026' },
    { id: 'DC-4090', customer: 'Devansh Kapoor', city: 'New Delhi', items: 'Heavyweight Boxy Tee Cobalt (L)', payment: 'COD', total: 1499, status: 'Return Requested', courier: 'Delhivery', awb: 'DL99188210IN', date: 'Dec 03, 2026' },
    { id: 'DC-4089', customer: 'Ananya Joshi', city: 'Pune', items: 'Relaxed Utility Cargo Olive (M)', payment: 'UPI (Razorpay)', total: 1899, status: 'Confirmed', courier: 'Shiprocket Mumbai', awb: 'SR55029184IN', date: 'Dec 01, 2026' }
  ],
  coupons: [
    { code: 'DCFIRST', type: 'percent', value: 10, active: true, uses: 142 },
    { code: 'DROP04', type: 'flat', value: 300, active: true, uses: 64 }
  ],
  customers: [
    { name: 'Kabir Sharma', email: 'kabir.s@gmail.com', city: 'Mumbai', orders: 4, spend: 9496, segment: 'VIP Repeat' },
    { name: 'Rhea Nair', email: 'rhea.nair@outlook.com', city: 'Bengaluru', orders: 3, spend: 6797, segment: 'Repeat' },
    { name: 'Devansh Kapoor', email: 'devansh.k@gmail.com', city: 'New Delhi', orders: 1, spend: 1499, segment: 'New' },
    { name: 'Ananya Joshi', email: 'ananya.j@icloud.com', city: 'Pune', orders: 2, spend: 4198, segment: 'Repeat' }
  ],
  roles: [
    { name: 'Founder / Owner', member: 'You (Primary)', perms: 'Full Store, Billing, Roles & Code-Free CMS', active: true },
    { name: 'Store Operations', member: 'Operations Lead', perms: 'Products, Inventory, Orders & Returns', active: true },
    { name: 'Fulfillment Desk', member: 'Warehouse Team', perms: 'Shipping, AWB Labels & Dispatch Only', active: true },
    { name: 'Marketing Editor', member: 'Brand Studio', perms: 'Banners, Lookbook & Coupons Only', active: false }
  ],
  activityLogs: [
    { time: 'Just now', actor: 'System', action: 'Drop 04 multi-page storefront synced with Admin Studio.' },
    { time: '14 mins ago', actor: 'Operations Lead', action: 'Marked Order DC-4092 as Shipped via BlueDart Air.' },
    { time: '1 hr ago', actor: 'Brand Studio', action: 'Activated launch promo code DCFIRST (10% off).' }
  ]
};

function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...deepClone(DEFAULT_STATE),
      ...parsed,
      cms: { ...deepClone(DEFAULT_STATE.cms), ...(parsed.cms || {}) },
      seo: { ...deepClone(DEFAULT_STATE.seo), ...(parsed.seo || {}) }
    };
  } catch (e) {
    return deepClone(DEFAULT_STATE);
  }
}

const DCStore = {
  state: loadState(),

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
  },

  resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    this.state = deepClone(DEFAULT_STATE);
    this.save();
  },

  formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  },

  logActivity(actor, action) {
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    this.state.activityLogs.unshift({ time, actor, action });
    if (this.state.activityLogs.length > 30) this.state.activityLogs.pop();
    this.save();
  },

  copyCode(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    this.showToast(`Copied promo code ${code} — apply at bag or checkout`);
  },

  applyCouponFromDrawer(codeRaw) {
    const code = (codeRaw || '').trim().toUpperCase();
    const found = this.state.coupons.find(c => c.code === code && c.active);
    if (found) {
      this.state.appliedCouponCode = found.code;
      this.save();
      this.renderBagDrawer();
      this.showToast(`Code ${found.code} applied!`);
    } else {
      this.showToast('Invalid code. Try DCFIRST or DROP04.');
    }
  },

  showToast(message) {
    let el = document.getElementById('dc-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dc-toast';
      el.className = 'fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[70] bg-ink text-alabaster text-[12px] tracking-[0.04em] px-5 py-3 pointer-events-none opacity-0 transition-opacity duration-200';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.remove('opacity-0');
    el.classList.add('opacity-100');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      el.classList.remove('opacity-100');
      el.classList.add('opacity-0');
    }, 2600);
  },

  getAppliedCoupon() {
    if (!this.state.appliedCouponCode) return null;
    return this.state.coupons.find(c => c.code === this.state.appliedCouponCode && c.active) || null;
  },

  calculateBagTotals() {
    let subtotal = 0;
    let hasCharcoalTee = false;
    let hasOliveCargo = false;
    this.state.bag.forEach(item => {
      const p = this.state.products.find(x => x.id === item.productId);
      if (!p) return;
      subtotal += p.price * item.qty;
      if (p.id === 'boxy-tee-charcoal') hasCharcoalTee = true;
      if (p.id === 'utility-cargo-olive') hasOliveCargo = true;
    });
    const bundleDiscount = (hasCharcoalTee && hasOliveCargo) ? 199 : 0;
    const afterBundle = Math.max(0, subtotal - bundleDiscount);
    const coupon = this.getAppliedCoupon();
    let promoDiscount = 0;
    if (coupon) {
      promoDiscount = coupon.type === 'percent'
        ? Math.round(afterBundle * (coupon.value / 100))
        : Math.min(afterBundle, coupon.value);
    }
    const shipping = (subtotal === 0 || subtotal >= this.state.freeShippingThreshold) ? 0 : 99;
    const finalTotal = Math.max(0, afterBundle - promoDiscount) + shipping;
    return { subtotal, bundleDiscount, promoDiscount, shipping, finalTotal, coupon };
  },

  addToBag(productId, size = 'M', openDrawer = true) {
    const p = this.state.products.find(x => x.id === productId);
    if (!p) return;
    if (p.stock && (p.stock[size] ?? 0) <= 0) {
      this.showToast(`Size ${size} is currently out of stock`);
      return;
    }
    const key = `${productId}__${size}`;
    const existing = this.state.bag.find(i => i.key === key);
    if (existing) existing.qty += 1;
    else this.state.bag.push({ key, productId, size, qty: 1 });
    this.save();
    this.updateHeaderBadges();
    this.renderBagDrawer();
    this.showToast(`Added ${p.name} (${size}) to bag`);
    if (openDrawer) this.openBagDrawer();
  },

  updateBagQty(key, delta) {
    const idx = this.state.bag.findIndex(i => i.key === key);
    if (idx === -1) return;
    this.state.bag[idx].qty += delta;
    if (this.state.bag[idx].qty <= 0) this.state.bag.splice(idx, 1);
    this.save();
    this.updateHeaderBadges();
    this.renderBagDrawer();
  },

  removeFromBag(key) {
    this.state.bag = this.state.bag.filter(i => i.key !== key);
    this.save();
    this.updateHeaderBadges();
    this.renderBagDrawer();
  },

  toggleWishlist(productId) {
    const idx = this.state.wishlist.indexOf(productId);
    if (idx >= 0) {
      this.state.wishlist.splice(idx, 1);
      this.showToast('Removed from wishlist');
    } else {
      this.state.wishlist.push(productId);
      this.showToast('Saved to wishlist');
    }
    this.save();
    this.updateHeaderBadges();
  },

  isWished(productId) {
    return this.state.wishlist.includes(productId);
  },

  updateHeaderBadges() {
    const count = this.state.bag.reduce((s, i) => s + i.qty, 0);
    const bagEl = document.getElementById('bag-count');
    if (bagEl) bagEl.textContent = `(${count})`;
    const drawerEl = document.getElementById('drawer-bag-count');
    if (drawerEl) drawerEl.textContent = `(${count})`;
    const mobileEl = document.getElementById('mobile-bar-bag-label');
    if (mobileEl) mobileEl.textContent = `Bag (${count})`;

    const wishBadge = document.getElementById('wishlist-badge');
    if (wishBadge) {
      wishBadge.textContent = this.state.wishlist.length;
      wishBadge.classList.toggle('hidden', this.state.wishlist.length === 0);
    }
  },

  openBagDrawer() {
    const ov = document.getElementById('bag-overlay');
    if (ov) {
      this.renderBagDrawer();
      ov.classList.remove('hidden');
    }
  },

  closeBagDrawer() {
    const ov = document.getElementById('bag-overlay');
    if (ov) ov.classList.add('hidden');
  },

  renderBagDrawer() {
    const itemsEl = document.getElementById('drawer-bag-items');
    const footerEl = document.getElementById('drawer-bag-footer');
    if (!itemsEl || !footerEl) return;

    const { subtotal, bundleDiscount, promoDiscount, finalTotal, coupon } = this.calculateBagTotals();
    const threshold = this.state.freeShippingThreshold;
    const pct = threshold > 0 ? Math.min(100, Math.round((subtotal / threshold) * 100)) : 100;
    const bar = document.getElementById('drawer-shipping-bar');
    const st = document.getElementById('drawer-shipping-status');
    if (bar) bar.style.width = `${pct}%`;
    if (st) {
      st.textContent = subtotal >= threshold
        ? 'Complimentary express shipping unlocked across India.'
        : `Add ${this.formatINR(threshold - subtotal)} more for free shipping.`;
    }

    if (this.state.bag.length === 0) {
      itemsEl.innerHTML = `
        <div class="py-20 text-center">
          <p class="font-display text-lg text-ink mb-2">Your bag is empty</p>
          <p class="text-[13px] text-muted mb-6">Explore Drop 04 heavyweight essentials.</p>
          <a href="shop.html" class="inline-block border border-ink px-6 py-2.5 text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-alabaster transition-colors">
            Shop Drop 04
          </a>
        </div>`;
      footerEl.classList.add('hidden');
      return;
    }

    footerEl.classList.remove('hidden');
    itemsEl.innerHTML = this.state.bag.map(item => {
      const p = this.state.products.find(x => x.id === item.productId);
      if (!p) return '';
      return `
        <div class="py-4 flex gap-4">
          <a href="product.html?id=${p.id}" class="shrink-0">
            <img src="${p.image}" alt="${p.name}" class="w-16 h-20 object-cover bg-stone" />
          </a>
          <div class="flex-1 flex flex-col justify-between">
            <div class="flex items-start justify-between gap-2">
              <div>
                <a href="product.html?id=${p.id}" class="text-[13px] font-medium text-ink hover:text-olive">${p.name}</a>
                <p class="text-[12px] text-muted">${p.color} · Size ${item.size}</p>
              </div>
              <p class="text-[13px] font-medium text-ink tabular-nums">${this.formatINR(p.price * item.qty)}</p>
            </div>
            <div class="flex items-center justify-between mt-3">
              <div class="inline-flex items-center border border-hairline">
                <button type="button" onclick="DCStore.updateBagQty('${item.key}', -1)" class="px-2.5 py-1 text-[13px] hover:bg-stone">−</button>
                <span class="px-2.5 text-[12px] tabular-nums">${item.qty}</span>
                <button type="button" onclick="DCStore.updateBagQty('${item.key}', 1)" class="px-2.5 py-1 text-[13px] hover:bg-stone">+</button>
              </div>
              <button type="button" onclick="DCStore.removeFromBag('${item.key}')" class="text-[11px] uppercase tracking-[0.1em] text-muted hover:text-ink underline underline-offset-2">Remove</button>
            </div>
          </div>
        </div>`;
    }).join('');

    document.getElementById('drawer-subtotal').textContent = this.formatINR(subtotal);
    const bdRow = document.getElementById('drawer-bundle-row');
    if (bdRow) bdRow.classList.toggle('hidden', bundleDiscount === 0);
    const prRow = document.getElementById('drawer-promo-row');
    if (prRow) {
      prRow.classList.toggle('hidden', promoDiscount === 0);
      if (coupon) {
        document.getElementById('drawer-promo-label').textContent = `Code ${coupon.code}`;
        document.getElementById('drawer-promo-val').textContent = `−${this.formatINR(promoDiscount)}`;
      }
    }
    document.getElementById('drawer-total').textContent = this.formatINR(finalTotal);
  },

  renderProductCard(p, opts = {}) {
    const wished = this.isWished(p.id);
    const isFeatured = opts.variant === 'featured';
    const aspectClass = isFeatured ? 'aspect-[4/5]' : 'aspect-[3/4]';
    const titleClass = isFeatured ? 'text-[17px] md:text-[19px]' : 'text-[13.5px] md:text-[15px]';
    const priceClass = isFeatured ? 'text-[17px] md:text-[18px]' : 'text-[13.5px] md:text-[15px]';
    const swatchHex = p.colorHex || '#161614';
    const totalStock = p.stock ? Object.values(p.stock).reduce((a, b) => a + b, 0) : 20;
    const defaultSize = p.sizes.find(sz => (p.stock?.[sz] ?? 0) > 0) || 'M';
    const fabricShort = p.fabric.split(' ').slice(0, 2).join(' ');

    return `
      <article class="product-card group flex flex-col">
        <div class="relative ${aspectClass} w-full overflow-hidden bg-stone mb-3.5 border border-hairline/80">
          <a href="product.html?id=${p.id}" class="block w-full h-full">
            <img src="${p.image}" alt="${p.name} — ${p.color}" class="product-img w-full h-full object-cover" />
          </a>
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/18 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <!-- Top-left Editorial Tags -->
          <div class="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            ${p.tag ? `<span class="text-[9.5px] uppercase tracking-[0.14em] font-medium px-2 py-0.5 ${p.tag === 'Low Stock' ? 'bg-olive text-alabaster' : 'bg-alabaster/95 text-ink'}">${p.tag}</span>` : ''}
            <span class="hidden sm:inline-block text-[9.5px] uppercase tracking-[0.12em] bg-alabaster/90 text-muted px-2 py-0.5">${fabricShort}</span>
          </div>

          <!-- Top-right Action Stack (Wishlist + Quick View) -->
          <div class="absolute top-3 right-3 flex flex-col gap-1.5">
            <button type="button" data-wish-card="${p.id}" aria-label="Wishlist" class="w-8 h-8 flex items-center justify-center bg-alabaster/92 hover:bg-alabaster text-ink border border-hairline/70 transition-all ${wished ? 'opacity-100' : 'opacity-90 md:opacity-0 md:group-hover:opacity-100'}">
              <i data-lucide="heart" class="w-3.5 h-3.5 stroke-[1.6] ${wished ? 'fill-ink text-ink' : ''}"></i>
            </button>
            <button type="button" onclick="DCStore.openQuickView('${p.id}')" aria-label="Quick View" title="Quick View" class="hidden md:flex w-8 h-8 items-center justify-center bg-alabaster/92 hover:bg-ink hover:text-alabaster text-ink border border-hairline/70 opacity-0 group-hover:opacity-100 transition-all">
              <i data-lucide="eye" class="w-3.5 h-3.5 stroke-[1.6]"></i>
            </button>
          </div>

          <!-- Desktop Hover Quick-Add Size Bar -->
          <div class="quick-add-bar hidden md:block absolute inset-x-2.5 bottom-2.5 bg-alabaster/95 backdrop-blur-md border border-hairline p-2.5 shadow-sm">
            <div class="flex items-center justify-between mb-1.5">
              <p class="text-[9.5px] uppercase tracking-[0.14em] text-muted">Quick Add</p>
              <span class="text-[9.5px] text-olive font-medium">${totalStock <= 10 ? `Only ${totalStock} left` : 'In Stock'}</span>
            </div>
            <div class="grid grid-cols-4 gap-1">
              ${p.sizes.map(sz => {
                const oos = (p.stock && (p.stock[sz] ?? 0) <= 0);
                return `<button type="button" ${oos ? 'disabled' : `onclick="DCStore.addToBag('${p.id}','${sz}',true)"`} class="py-1.5 text-[11px] font-medium border transition-colors ${oos ? 'border-hairline/60 text-muted/40 line-through cursor-not-allowed' : 'border-hairline text-ink hover:bg-ink hover:text-alabaster hover:border-ink'}">${sz}</button>`;
              }).join('')}
            </div>
          </div>

          <!-- Mobile Quick Add Pill -->
          <button type="button" onclick="DCStore.addToBag('${p.id}','${defaultSize}',true)" class="md:hidden absolute right-2.5 bottom-2.5 bg-alabaster/95 text-ink border border-hairline px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.12em] active:bg-ink active:text-alabaster">
            + Add (${defaultSize})
          </button>
        </div>

        <div class="flex items-start justify-between gap-2.5 px-0.5">
          <a href="product.html?id=${p.id}" class="block flex-1 min-w-0">
            <div class="flex items-center gap-1.5 mb-1">
              <span class="w-2 h-2 rounded-full border border-ink/20 shrink-0" style="background-color: ${swatchHex};"></span>
              <span class="text-[10.5px] uppercase tracking-[0.11em] text-muted truncate">${p.color}</span>
            </div>
            <h3 class="font-display ${titleClass} font-medium text-ink leading-snug group-hover:text-olive transition-colors truncate">${p.name}</h3>
            <p class="text-[12px] text-muted mt-0.5 truncate">${p.fabric}</p>
            <div class="flex items-center gap-1 mt-2">
              ${p.sizes.map(sz => {
                const oos = (p.stock && (p.stock[sz] ?? 0) <= 0);
                return `<span class="text-[9.5px] px-1.5 py-0.5 border ${oos ? 'border-hairline/50 text-muted/40 line-through' : 'border-hairline text-muted'}">${sz}</span>`;
              }).join('')}
            </div>
          </a>
          <div class="text-right shrink-0 tabular-nums pt-0.5">
            <p class="font-display ${priceClass} font-medium text-ink">${this.formatINR(p.price)}</p>
            ${p.compareAt ? `<p class="text-[11px] text-muted line-through mt-0.5">${this.formatINR(p.compareAt)}</p>` : ''}
          </div>
        </div>
      </article>`;
  },

  openQuickView(productId) {
    const p = this.state.products.find(x => x.id === productId);
    if (!p) return;
    let modal = document.getElementById('dc-qv-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'dc-qv-modal';
      modal.className = 'fixed inset-0 z-[60] bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4';
      modal.addEventListener('click', (e) => { if (e.target.id === 'dc-qv-modal') this.closeQuickView(); });
      document.body.appendChild(modal);
    }
    let selectedSz = p.sizes.find(sz => (p.stock?.[sz] ?? 0) > 0) || 'M';
    const renderModal = () => {
      modal.innerHTML = `
        <div class="bg-alabaster border border-hairline max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden fade-in relative">
          <button type="button" onclick="DCStore.closeQuickView()" aria-label="Close" class="absolute top-3.5 right-3.5 z-10 w-8 h-8 bg-alabaster/90 border border-hairline flex items-center justify-center text-ink hover:bg-ink hover:text-alabaster">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
          <div class="aspect-[4/5] md:aspect-auto bg-stone overflow-hidden">
            <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
          </div>
          <div class="p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <div class="flex items-center gap-2 mb-2">
                <span class="w-2.5 h-2.5 rounded-full border border-ink/20" style="background-color:${p.colorHex || '#161614'}"></span>
                <span class="text-[11px] uppercase tracking-[0.14em] text-muted">${p.color} · ${p.tag || 'Drop 04'}</span>
              </div>
              <h3 class="font-display text-2xl font-medium tracking-[-0.02em]">${p.name}</h3>
              <p class="text-[12.5px] text-muted mt-1">${p.fabric}</p>
              <div class="font-display text-xl font-medium mt-3 tabular-nums">
                ${this.formatINR(p.price)}
                ${p.compareAt ? `<span class="text-[13px] text-muted line-through font-normal ml-2">${this.formatINR(p.compareAt)}</span>` : ''}
              </div>
              <p class="text-[13px] text-ink/80 leading-relaxed mt-3">${p.description}</p>
              <div class="mt-5">
                <p class="text-[10px] uppercase tracking-[0.14em] text-muted mb-2">Select Size</p>
                <div class="grid grid-cols-4 gap-2" id="qv-size-btns">
                  ${p.sizes.map(sz => {
                    const oos = (p.stock?.[sz] ?? 0) <= 0;
                    const on = sz === selectedSz && !oos;
                    return `<button type="button" data-qvsz="${sz}" ${oos ? 'disabled' : ''} class="py-2.5 text-[12px] font-medium border transition-colors ${oos ? 'border-hairline text-muted/40 line-through cursor-not-allowed' : on ? 'border-ink bg-ink text-alabaster' : 'border-hairline hover:border-ink'}">${sz}</button>`;
                  }).join('')}
                </div>
              </div>
            </div>
            <div class="space-y-2.5">
              <button type="button" id="qv-add-btn" class="w-full bg-olive hover:bg-olive-dark text-alabaster py-3.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors">Add to Bag — ${this.formatINR(p.price)}</button>
              <a href="product.html?id=${p.id}" class="block text-center text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink underline underline-offset-4 py-1">View Full Details & Pincode Check →</a>
            </div>
          </div>
        </div>`;
      modal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
      modal.querySelectorAll('[data-qvsz]').forEach(b => {
        b.addEventListener('click', () => {
          if (b.disabled) return;
          selectedSz = b.dataset.qvsz;
          renderModal();
        });
      });
      document.getElementById('qv-add-btn')?.addEventListener('click', () => {
        this.closeQuickView();
        this.addToBag(p.id, selectedSz, true);
      });
    };
    renderModal();
  },

  closeQuickView() {
    const modal = document.getElementById('dc-qv-modal');
    if (modal) modal.classList.add('hidden');
  },

  initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
  },

  mountLayout(activePage) {
    const headerHost = document.getElementById('dc-header-host');
    const footerHost = document.getElementById('dc-footer-host');

    const navLink = (href, label, key) =>
      `<a href="${href}" class="${activePage === key ? 'text-ink font-medium border-b border-ink pb-0.5' : 'text-ink/75 hover:text-ink'} transition-colors">${label}</a>`;

    if (headerHost) {
      headerHost.innerHTML = `
        <div id="announcement-bar" class="bg-olive text-alabaster text-[11px] tracking-[0.14em] uppercase py-2.5 px-4 text-center flex items-center justify-center flex-wrap gap-2">
          <span>${this.state.cms.announcement}</span>
          <button type="button" onclick="DCStore.copyCode('DCFIRST')" class="border border-alabaster/40 hover:border-alabaster px-2 py-0.5 text-[10px] tracking-[0.16em] transition-colors">Copy DCFIRST</button>
        </div>
        <header class="sticky top-0 z-40 bg-alabaster/95 backdrop-blur-md border-b border-hairline">
          <div class="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
            <div class="flex items-center gap-7 flex-1">
              <button id="mobile-menu-btn" type="button" aria-label="Menu" class="md:hidden p-1.5 -ml-1.5 text-ink hover:text-olive">
                <i data-lucide="menu" class="w-5 h-5 stroke-[1.6]"></i>
              </button>
              <nav class="hidden md:flex items-center gap-7 text-[13px] tracking-[0.02em]">
                ${navLink('index.html', 'Home', 'home')}
                ${navLink('shop.html', 'Shop Drop 04', 'shop')}
                ${navLink('size-guide.html', 'Size & Craft', 'size')}
                ${navLink('account.html', 'My Orders', 'account')}
              </nav>
            </div>
            <a href="index.html" class="font-display text-[20px] md:text-[22px] font-semibold tracking-[-0.04em] text-ink">getyourDC</a>
            <div class="flex items-center justify-end gap-4 md:gap-5 flex-1">
              <a href="admin.html" class="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-muted hover:text-ink border border-hairline hover:border-ink px-2.5 py-1 transition-colors">
                <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 stroke-[1.6]"></i>
                <span>Admin</span>
              </a>
              <button id="search-toggle-btn" type="button" aria-label="Search" class="p-1 text-ink/85 hover:text-ink">
                <i data-lucide="search" class="w-[18px] h-[18px] stroke-[1.6]"></i>
              </button>
              <a href="account.html" aria-label="Account" class="p-1 text-ink/85 hover:text-ink">
                <i data-lucide="user" class="w-[18px] h-[18px] stroke-[1.6]"></i>
              </a>
              <a href="account.html#wishlist" aria-label="Wishlist" class="relative p-1 text-ink/85 hover:text-ink">
                <i data-lucide="heart" class="w-[18px] h-[18px] stroke-[1.6]"></i>
                <span id="wishlist-badge" class="hidden absolute -top-0.5 -right-1.5 min-w-[15px] h-[15px] px-1 bg-ink text-alabaster text-[9px] font-medium flex items-center justify-center">0</span>
              </a>
              <button id="bag-open-btn" type="button" aria-label="Shopping Bag" class="flex items-center gap-1.5 text-[13px] text-ink hover:text-olive">
                <i data-lucide="shopping-bag" class="w-[18px] h-[18px] stroke-[1.6]"></i>
                <span id="bag-count" class="text-[12px] font-medium tabular-nums">(0)</span>
              </button>
            </div>
          </div>

          <!-- Global Slide-down Search -->
          <div id="search-drawer" class="hidden border-t border-hairline bg-alabaster">
            <div class="max-w-[1440px] mx-auto px-5 md:px-10 py-4">
              <div class="flex items-center gap-3">
                <i data-lucide="search" class="w-4 h-4 text-muted stroke-[1.6]"></i>
                <input id="global-search-input" type="text" placeholder="Search tees, cargos, hoodies, GSM..." class="w-full bg-transparent text-[14px] text-ink placeholder:text-muted focus:outline-none" />
                <button id="search-close-btn" type="button" class="text-[12px] uppercase tracking-[0.1em] text-muted hover:text-ink">Close</button>
              </div>
              <div id="global-search-results" class="hidden mt-4 pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"></div>
            </div>
          </div>
        </header>

        <!-- Mobile Menu Drawer -->
        <div id="mobile-menu-overlay" class="hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]">
          <div class="w-72 h-full bg-alabaster p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between pb-5 border-b border-hairline">
                <span class="font-display text-lg font-semibold tracking-[-0.03em]">getyourDC</span>
                <button id="mobile-menu-close" type="button" class="p-1 text-muted hover:text-ink"><i data-lucide="x" class="w-5 h-5"></i></button>
              </div>
              <nav class="mt-6 flex flex-col gap-4 text-[15px]">
                <a href="index.html" class="hover:text-olive">Home</a>
                <a href="shop.html" class="hover:text-olive">Shop Drop 04</a>
                <a href="cart.html" class="hover:text-olive">Shopping Bag</a>
                <a href="checkout.html" class="hover:text-olive">Express Checkout</a>
                <a href="account.html" class="hover:text-olive">My Account & Orders</a>
                <a href="size-guide.html" class="hover:text-olive">Size & Fabric Guide</a>
                <a href="admin.html" class="pt-4 border-t border-hairline text-olive font-medium">Admin Studio</a>
              </nav>
            </div>
            <p class="text-[11px] uppercase tracking-[0.14em] text-muted">Drop 04 — Mumbai</p>
          </div>
        </div>

        <!-- Global Slide-Over Bag Drawer -->
        <div id="bag-overlay" class="hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-end">
          <div class="w-full max-w-md h-full bg-alabaster flex flex-col border-l border-hairline">
            <div class="px-6 py-5 border-b border-hairline flex items-center justify-between">
              <h2 class="font-display text-lg font-medium">Your Bag <span id="drawer-bag-count" class="text-muted font-normal">(0)</span></h2>
              <button id="bag-close-btn" type="button" class="p-1 text-muted hover:text-ink"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div class="px-6 py-3 bg-stone/70 border-b border-hairline">
              <p id="drawer-shipping-status" class="text-[12px] text-ink/85 mb-2"></p>
              <div class="w-full h-1 bg-hairline overflow-hidden"><div id="drawer-shipping-bar" class="h-full bg-olive transition-all duration-300" style="width:0%"></div></div>
            </div>
            <div id="drawer-bag-items" class="flex-1 overflow-y-auto px-6 divide-y divide-hairline"></div>
            <div id="drawer-bag-footer" class="hidden px-6 py-5 border-t border-hairline bg-alabaster space-y-3">
              <form id="drawer-promo-form" class="flex gap-2">
                <input id="drawer-promo-input" type="text" placeholder="Promo code (DCFIRST)" class="flex-1 bg-white/70 border border-hairline px-3 py-2 text-[12px] uppercase focus:outline-none focus:border-ink" />
                <button type="submit" class="border border-ink px-3.5 py-2 text-[10px] uppercase tracking-[0.12em] hover:bg-ink hover:text-alabaster transition-colors">Apply</button>
              </form>
              <div class="space-y-1.5 text-[13px]">
                <div class="flex justify-between text-muted"><span>Subtotal</span><span id="drawer-subtotal" class="tabular-nums">₹0</span></div>
                <div id="drawer-bundle-row" class="hidden flex justify-between text-olive"><span>Utility Pairing Bundle</span><span>−₹199</span></div>
                <div id="drawer-promo-row" class="hidden flex justify-between text-olive"><span id="drawer-promo-label">Promo</span><span id="drawer-promo-val">−₹0</span></div>
                <div class="flex justify-between font-medium text-ink pt-2 border-t border-hairline"><span>Estimated Total</span><span id="drawer-total" class="tabular-nums">₹0</span></div>
              </div>
              <div class="grid grid-cols-2 gap-2.5 pt-1">
                <a href="cart.html" class="text-center border border-ink py-3 text-[11px] uppercase tracking-[0.14em] hover:bg-stone transition-colors">View Bag</a>
                <a href="checkout.html" class="text-center bg-olive hover:bg-olive-dark text-alabaster py-3 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors">Checkout</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile Bottom Nav Bar -->
        <nav class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-alabaster/95 backdrop-blur-md border-t border-hairline grid grid-cols-5 h-14 text-[10px] uppercase tracking-[0.08em]">
          <a href="index.html" class="flex flex-col items-center justify-center gap-0.5 ${activePage==='home'?'text-olive font-medium':'text-muted'}"><i data-lucide="home" class="w-4 h-4"></i><span>Home</span></a>
          <a href="shop.html" class="flex flex-col items-center justify-center gap-0.5 ${activePage==='shop'?'text-olive font-medium':'text-muted'}"><i data-lucide="grid" class="w-4 h-4"></i><span>Shop</span></a>
          <button type="button" onclick="DCStore.openBagDrawer()" class="flex flex-col items-center justify-center gap-0.5 text-ink"><i data-lucide="shopping-bag" class="w-4 h-4"></i><span id="mobile-bar-bag-label">Bag (0)</span></button>
          <a href="account.html" class="flex flex-col items-center justify-center gap-0.5 ${activePage==='account'?'text-olive font-medium':'text-muted'}"><i data-lucide="user" class="w-4 h-4"></i><span>Orders</span></a>
          <a href="admin.html" class="flex flex-col items-center justify-center gap-0.5 text-muted"><i data-lucide="sliders-horizontal" class="w-4 h-4"></i><span>Admin</span></a>
        </nav>`;
    }

    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="border-t border-hairline bg-alabaster mt-16 pb-20 md:pb-0">
          <div class="max-w-[1440px] mx-auto px-5 md:px-10 py-14 grid grid-cols-2 md:grid-cols-4 gap-10 text-[13px]">
            <div class="col-span-2 md:col-span-1">
              <a href="index.html" class="font-display text-xl font-semibold tracking-[-0.04em] text-ink">getyourDC</a>
              <p class="text-muted mt-3 leading-relaxed max-w-xs">Independent Mumbai streetwear label built on 240–380 GSM heavyweight fabrics and clean architectural silhouettes.</p>
            </div>
            <div>
              <p class="text-[11px] uppercase tracking-[0.14em] text-muted mb-3">Shop</p>
              <ul class="space-y-2 text-ink/80">
                <li><a href="shop.html" class="hover:text-olive">All Drop 04</a></li>
                <li><a href="shop.html?cat=tees" class="hover:text-olive">Oversized Tees</a></li>
                <li><a href="shop.html?cat=cargos" class="hover:text-olive">Cargo Pants</a></li>
                <li><a href="shop.html?cat=hoodies" class="hover:text-olive">Heavyweight Hoodies</a></li>
              </ul>
            </div>
            <div>
              <p class="text-[11px] uppercase tracking-[0.14em] text-muted mb-3">Customer Care</p>
              <ul class="space-y-2 text-ink/80">
                <li><a href="account.html" class="hover:text-olive">Track Order & Returns</a></li>
                <li><a href="size-guide.html" class="hover:text-olive">Size & Fabric Guide</a></li>
                <li><a href="cart.html" class="hover:text-olive">Shopping Bag</a></li>
                <li><a href="checkout.html" class="hover:text-olive">Express Checkout</a></li>
              </ul>
            </div>
            <div>
              <p class="text-[11px] uppercase tracking-[0.14em] text-muted mb-3">Store Management</p>
              <ul class="space-y-2 text-ink/80">
                <li><a href="admin.html" class="text-olive font-medium hover:underline">Open Admin Studio →</a></li>
                <li class="text-muted text-[12px] pt-2">One-Tap UPI · Cards · COD</li>
                <li class="text-muted text-[12px]">7–14 Day Easy Returns</li>
              </ul>
            </div>
          </div>
          <div class="border-t border-hairline py-5 px-5 md:px-10 max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-muted">
            <span>© 2026 getyourDC. All rights reserved.</span>
            <span>Mumbai, India · Prices inclusive of all taxes</span>
          </div>
        </footer>`;
    }

    // Wire header controls
    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => document.getElementById('mobile-menu-overlay').classList.remove('hidden'));
    document.getElementById('mobile-menu-close')?.addEventListener('click', () => document.getElementById('mobile-menu-overlay').classList.add('hidden'));
    document.getElementById('mobile-menu-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'mobile-menu-overlay') e.target.classList.add('hidden'); });
    document.getElementById('bag-open-btn')?.addEventListener('click', () => this.openBagDrawer());
    document.getElementById('bag-close-btn')?.addEventListener('click', () => this.closeBagDrawer());
    document.getElementById('bag-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'bag-overlay') this.closeBagDrawer(); });

    const sDrawer = document.getElementById('search-drawer');
    const sInput = document.getElementById('global-search-input');
    const sRes = document.getElementById('global-search-results');
    document.getElementById('search-toggle-btn')?.addEventListener('click', () => {
      sDrawer.classList.toggle('hidden');
      if (!sDrawer.classList.contains('hidden')) sInput.focus();
    });
    document.getElementById('search-close-btn')?.addEventListener('click', () => {
      sDrawer.classList.add('hidden');
      sInput.value = '';
      sRes.classList.add('hidden');
    });
    sInput?.addEventListener('input', () => {
      const q = sInput.value.trim().toLowerCase();
      if (!q) { sRes.classList.add('hidden'); return; }
      const matches = this.state.products.filter(p => `${p.name} ${p.color} ${p.fabric} ${p.category}`.toLowerCase().includes(q));
      sRes.classList.remove('hidden');
      if (!matches.length) {
        sRes.innerHTML = `<p class="text-[13px] text-muted col-span-full py-2">No pieces matching "${q}".</p>`;
        return;
      }
      sRes.innerHTML = matches.map(p => `
        <a href="product.html?id=${p.id}" class="flex items-center gap-3 p-2 hover:bg-stone transition-colors">
          <img src="${p.image}" alt="${p.name}" class="w-11 h-14 object-cover bg-stone shrink-0" />
          <div>
            <p class="text-[13px] font-medium text-ink">${p.name}</p>
            <p class="text-[12px] text-muted">${p.color} · ${this.formatINR(p.price)}</p>
          </div>
        </a>`).join('');
    });

    // Global wishlist card clicks
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wish-card]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      this.toggleWishlist(btn.dataset.wishCard);
      const icon = btn.querySelector('svg, i');
      const wished = this.isWished(btn.dataset.wishCard);
      if (icon) icon.classList.toggle('fill-ink', wished);
      btn.classList.toggle('opacity-100', wished);
    });

    // Back to Top floating button (desktop)
    if (!document.getElementById('dc-btt')) {
      const btt = document.createElement('button');
      btt.id = 'dc-btt';
      btt.type = 'button';
      btt.setAttribute('aria-label', 'Back to top');
      btt.className = 'hidden md:flex fixed bottom-6 right-6 z-40 w-10 h-10 bg-alabaster/95 border border-hairline hover:border-ink hover:bg-ink hover:text-alabaster items-center justify-center transition-all opacity-0 pointer-events-none';
      btt.innerHTML = '<i data-lucide="arrow-up" class="w-4 h-4"></i>';
      btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.appendChild(btt);
      window.addEventListener('scroll', () => {
        const show = window.scrollY > 480;
        btt.classList.toggle('opacity-100', show);
        btt.classList.toggle('pointer-events-auto', show);
        btt.classList.toggle('opacity-0', !show);
        btt.classList.toggle('pointer-events-none', !show);
      }, { passive: true });
    }

    this.updateHeaderBadges();
    if (window.lucide) lucide.createIcons();
  }
};
