// =========================================================================
// getyourDC (Dashing Clothes) — Master State & Cross-System Sync Engine v9
// Features:
//  - Left-logo Navbar + Category Hover Dropdown + Nested Size Chart Flyout
//  - Address Line 1 & 2 + Primary & Alternate Phone Numbers (Cart, Checkout, Account, Orders, Invoices)
//  - Live Admin Discount Engine (Product-Specific + Categorized: Old, New, Shirts, Tees, Pants/Cargos, Hoodies, Men/Women/Kids)
//  - Completely Hidden Admin Panel (Access via /admin-login.html or Ctrl+Shift+A)
// =========================================================================
const STORAGE_KEY = 'getyourdc_dashing_v9';

const DEFAULT_STATE = {
  storeSettings: {
    brandName: 'getyourDC',
    tagline: 'Dashing Clothes',
    supportEmail: 'care@getyourdc.in',
    supportPhone: '+91 98200 12345',
    city: 'Mumbai, Maharashtra',
    gstRate: 12,
    standardShippingFee: 99,
    expressShippingFee: 149,
    freeShippingThreshold: 1499,
    serviceablePrefixes: '400, 110, 560, 411, 500, 600, 700, 380, 302, 201'
  },
  cms: {
    announcement: 'Free shipping over ₹1,499 — Use code DCFIRST for 10% off',
    eyebrow: 'Drop 04 — Dashing Clothes · Mumbai',
    headline: 'The Oversized Drop.',
    subtext: '240–380 GSM French terry and brushed cotton twill. Architectural boxy fits for Men, Women & Kids.',
    cta: 'Shop Drop 04',
    flashOffer: 'FLASH SALE: Extra 10% off with DCFIRST · Bundle & Save ₹199',
    showLookbook: true
  },
  seo: {
    title: 'getyourDC (Dashing Clothes) — Drop 04 Heavyweight Streetwear',
    description: 'Urban Indian streetwear built around 240–380 GSM heavyweight fabrics. Shop Men, Women & Kids essentials with UPI & COD.'
  },
  staticPages: {
    about: 'getyourDC (Dashing Clothes) is an independent Mumbai streetwear label crafted around 240–380 GSM heavyweight combed cotton, enzyme washes, and clean everyday silhouettes for Men, Women, and Kids.',
    contact: 'Reach our Mumbai studio Monday–Saturday (10 AM – 7 PM IST) at care@getyourdc.in or WhatsApp +91 98200 12345. Warehouse: Lower Parel, Mumbai 400013.',
    faq: '1) Sizing: Drop 04 tees & hoodies follow a relaxed boxy fit — order your true size.\n2) Delivery: 24-hour dispatch from Mumbai via BlueDart Air & Delhivery (2–4 days metros, 4–6 days pan-India).\n3) Payments: One-Tap UPI, Cards, Net Banking & COD supported.\n4) Returns: Self-serve 7–14 day return or size exchange from My Orders.',
    shipping: 'Complimentary Standard Shipping on all orders over ₹1,499 (₹99 below threshold). Express 1–2 Day Air Delivery is available at ₹149 across major Indian pincodes.',
    returns: 'Enjoy 7–14 day hassle-free returns and instant size exchanges on unworn items with tags intact. Refunds are processed to original UPI/Card within 3–5 business days.',
    privacy: 'We use encrypted sessions and never share your phone number, address, or payment details with third-party marketers. Payments are processed via PCI-DSS compliant Razorpay gateways.',
    terms: 'All prices on getyourDC are listed in INR inclusive of GST. Promo codes apply to eligible cart totals and cannot be combined beyond active bundle rules.'
  },
  // Admin-Controlled Categorized & Targeted Discount Rules
  // scopeType: 'all' | 'stockAge' ('New'/'Old') | 'category' ('tees'/'shirts'/'cargos'/'pants'/'hoodies') | 'gender' ('Men'/'Women'/'Kids') | 'product' (productId)
  discountRules: [
    { id: 'DISC-101', name: 'Old Stock Clearance', scopeType: 'stockAge', scopeValue: 'Old', type: 'percent', value: 15, active: true },
    { id: 'DISC-102', name: 'New Drop Special', scopeType: 'stockAge', scopeValue: 'New', type: 'percent', value: 10, active: false },
    { id: 'DISC-103', name: 'Pants & Cargos Offer', scopeType: 'category', scopeValue: 'cargos', type: 'flat', value: 200, active: false }
  ],
  products: [
    {
      id: 'boxy-tee-charcoal',
      name: 'Heavyweight Boxy Tee',
      color: 'Washed Charcoal',
      colorHex: '#2E3033',
      gender: 'Men',
      category: 'tees',
      stockAge: 'New',
      collection: 'New Arrivals',
      brand: 'DC Core',
      fabric: '240 GSM French Terry Cotton',
      price: 1299,
      compareAt: 1999,
      customDiscountType: 'none',
      customDiscountValue: 0,
      tag: 'New',
      isBestSeller: true,
      isTrending: true,
      onSale: true,
      published: true,
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 14, M: 22, L: 18, XL: 9 },
      image: 'assets/images/boxy-tee-charcoal.jpg',
      gallery: ['assets/images/boxy-tee-charcoal.jpg', 'assets/images/lookbook.jpg'],
      description: 'Garment-washed 240 GSM combed cotton with a dense 1.2-inch ribbed collar and dropped shoulder seam. Holds a crisp, structured boxy silhouette all day.'
    },
    {
      id: 'utility-cargo-olive',
      name: 'Relaxed Utility Cargo Pant',
      color: 'Forest Olive',
      colorHex: '#46543E',
      gender: 'Men',
      category: 'cargos',
      stockAge: 'Old',
      collection: 'Archive / Old Stock',
      brand: 'DC Utility',
      fabric: '100% Brushed Cotton Twill',
      price: 1899,
      compareAt: 2499,
      customDiscountType: 'none',
      customDiscountValue: 0,
      tag: 'Old Stock',
      isBestSeller: true,
      isTrending: true,
      onSale: true,
      published: true,
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 8, M: 16, L: 12, XL: 6 },
      image: 'assets/images/utility-cargo-olive.jpg',
      gallery: ['assets/images/utility-cargo-olive.jpg', 'assets/images/lookbook.jpg'],
      description: 'Wide-leg articulated utility trouser crafted in sturdy olive cotton twill with gusseted bellow pockets and subtle knee darts for clean drape over sneakers.'
    },
    {
      id: 'terry-hoodie-bone',
      name: 'Boxy Terry Hoodie',
      color: 'Warm Bone',
      colorHex: '#E8E2D5',
      gender: 'Women',
      category: 'hoodies',
      stockAge: 'New',
      collection: 'Trending',
      brand: 'DC Studio',
      fabric: '380 GSM Heavyweight Terry',
      price: 2299,
      compareAt: 2899,
      customDiscountType: 'none',
      customDiscountValue: 0,
      tag: 'Low Stock',
      isBestSeller: true,
      isTrending: true,
      onSale: true,
      published: true,
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 2, M: 4, L: 3, XL: 0 },
      image: 'assets/images/terry-hoodie-bone.jpg',
      gallery: ['assets/images/terry-hoodie-bone.jpg', 'assets/images/hero.jpg'],
      description: 'Drawstring-free double-lined hood with a cropped boxy torso and heavy rib cuffs. Engineered from 380 GSM loop-back French terry in warm bone ecru.'
    },
    {
      id: 'boxy-tee-cobalt',
      name: 'Oversized Mineral Shirt Tee',
      color: 'Muted Cobalt',
      colorHex: '#3A5376',
      gender: 'Women',
      category: 'shirts',
      stockAge: 'New',
      collection: 'New Arrivals',
      brand: 'DC Core',
      fabric: '240 GSM French Terry Cotton',
      price: 1499,
      compareAt: 1899,
      customDiscountType: 'none',
      customDiscountValue: 0,
      tag: 'New',
      isBestSeller: false,
      isTrending: true,
      onSale: true,
      published: true,
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 11, M: 19, L: 15, XL: 8 },
      image: 'assets/images/boxy-tee-cobalt.jpg',
      gallery: ['assets/images/boxy-tee-cobalt.jpg', 'assets/images/hero.jpg'],
      description: 'Our signature 240 GSM boxy cut finished in a muted mineral cobalt dye. Pre-shrunk and enzyme-washed for a matte, lived-in handfeel.'
    },
    {
      id: 'jr-boxy-tee-charcoal',
      name: 'Junior Street Boxy Tee',
      color: 'Washed Charcoal',
      colorHex: '#2E3033',
      gender: 'Kids',
      category: 'tees',
      stockAge: 'New',
      collection: 'New Arrivals',
      brand: 'DC Junior',
      fabric: '220 GSM Combed Cotton',
      price: 999,
      compareAt: 1299,
      customDiscountType: 'none',
      customDiscountValue: 0,
      tag: 'Kids Drop',
      isBestSeller: false,
      isTrending: false,
      onSale: true,
      published: true,
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 12, M: 15, L: 10, XL: 5 },
      image: 'assets/images/boxy-tee-charcoal.jpg',
      gallery: ['assets/images/boxy-tee-charcoal.jpg'],
      description: 'Soft bio-washed 220 GSM streetwear tee tailored for kids with breathable dropped shoulders and zero itch neck tape.'
    },
    {
      id: 'jr-terry-hoodie-bone',
      name: 'Junior Cozy Terry Hoodie',
      color: 'Warm Bone',
      colorHex: '#E8E2D5',
      gender: 'Kids',
      category: 'hoodies',
      stockAge: 'Old',
      collection: 'Archive / Old Stock',
      brand: 'DC Junior',
      fabric: '320 GSM Loop-Back Terry',
      price: 1599,
      compareAt: 1999,
      customDiscountType: 'none',
      customDiscountValue: 0,
      tag: 'Old Stock',
      isBestSeller: true,
      isTrending: false,
      onSale: true,
      published: true,
      sizes: ['S', 'M', 'L', 'XL'],
      stock: { S: 9, M: 11, L: 8, XL: 4 },
      image: 'assets/images/terry-hoodie-bone.jpg',
      gallery: ['assets/images/terry-hoodie-bone.jpg'],
      description: 'Safe drawstring-free kid-friendly boxy hoodie crafted in breathable 320 GSM cotton French terry.'
    }
  ],
  currentUser: null,
  pendingCartItem: null,
  selectedAddressId: 'ADDR-1',
  registeredUsers: [
    {
      id: 'USR-101',
      name: 'Kabir Sharma',
      email: 'kabir.s@gmail.com',
      phone: '+91 98200 12345',
      altPhone: '+91 98200 67890',
      password: 'password123',
      loyaltyPoints: 450,
      addresses: [
        {
          id: 'ADDR-1',
          label: 'Home',
          name: 'Kabir Sharma',
          phone: '+91 98200 12345',
          altPhone: '+91 98200 67890',
          addressLine1: 'Flat 402, Sea Breeze Residency',
          addressLine2: 'Near Pali Hill, Bandra West',
          city: 'Mumbai',
          pin: '400050',
          isDefault: true
        },
        {
          id: 'ADDR-2',
          label: 'Office',
          name: 'Kabir Sharma',
          phone: '+91 98200 12345',
          altPhone: '+91 91670 44321',
          addressLine1: 'Floor 6, WeWork Enam Sambhav',
          addressLine2: 'G Block, Bandra Kurla Complex (BKC)',
          city: 'Mumbai',
          pin: '400051',
          isDefault: false
        }
      ],
      savedPayments: [
        { id: 'PAY-1', type: 'UPI', label: 'kabir.sharma@okhdfcbank' },
        { id: 'PAY-2', type: 'Card', label: 'HDFC Visa ending in •••• 4821' }
      ]
    }
  ],
  bag: [],
  wishlist: [],
  appliedCouponCode: null,
  orders: [
    {
      id: 'DC-4092',
      customer: 'Kabir Sharma',
      email: 'kabir.s@gmail.com',
      phone: '+91 98200 12345',
      altPhone: '+91 98200 67890',
      addressLine1: 'Flat 402, Sea Breeze Residency',
      addressLine2: 'Near Pali Hill, Bandra West',
      city: 'Mumbai',
      pin: '400050',
      address: 'Flat 402, Sea Breeze Residency, Near Pali Hill, Bandra West, Mumbai - 400050',
      itemsList: [
        { productId: 'boxy-tee-charcoal', name: 'Heavyweight Boxy Tee', color: 'Washed Charcoal', size: 'M', qty: 1, price: 1299 },
        { productId: 'utility-cargo-olive', name: 'Relaxed Utility Cargo Pant', color: 'Forest Olive', size: 'L', qty: 1, price: 1614 }
      ],
      items: 'Heavyweight Boxy Tee (M), Relaxed Utility Cargo Pant (L)',
      deliveryType: 'Express',
      payment: 'UPI',
      paymentStatus: 'Settled',
      subtotal: 2913,
      discount: 199,
      shipping: 0,
      gstAmount: 291,
      gstin: '',
      total: 2714,
      status: 'Shipped',
      courier: 'BlueDart Air',
      awb: 'BD88410294IN',
      expectedDelivery: 'Dec 14, 2026',
      date: 'Dec 09, 2026'
    },
    {
      id: 'DC-4091',
      customer: 'Kabir Sharma',
      email: 'kabir.s@gmail.com',
      phone: '+91 98200 12345',
      altPhone: '+91 98200 67890',
      addressLine1: 'Flat 402, Sea Breeze Residency',
      addressLine2: 'Near Pali Hill, Bandra West',
      city: 'Mumbai',
      pin: '400050',
      address: 'Flat 402, Sea Breeze Residency, Near Pali Hill, Bandra West, Mumbai - 400050',
      itemsList: [
        { productId: 'terry-hoodie-bone', name: 'Boxy Terry Hoodie', color: 'Warm Bone', size: 'S', qty: 1, price: 2299 }
      ],
      items: 'Boxy Terry Hoodie (S)',
      deliveryType: 'Standard',
      payment: 'Card',
      paymentStatus: 'Settled',
      subtotal: 2299,
      discount: 0,
      shipping: 0,
      gstAmount: 246,
      gstin: '',
      total: 2299,
      status: 'Delivered',
      courier: 'Delhivery',
      awb: 'DL99204118IN',
      expectedDelivery: 'Dec 08, 2026',
      date: 'Dec 05, 2026'
    },
    {
      id: 'DC-4090',
      customer: 'Devansh Kapoor',
      email: 'devansh.k@gmail.com',
      phone: '+91 98110 55432',
      altPhone: '+91 98110 88765',
      addressLine1: 'B-14, Hauz Khas Enclave',
      addressLine2: 'Opposite Deer Park Gate 2',
      city: 'New Delhi',
      pin: '110016',
      address: 'B-14, Hauz Khas Enclave, Opposite Deer Park Gate 2, New Delhi - 110016',
      itemsList: [
        { productId: 'boxy-tee-cobalt', name: 'Oversized Mineral Shirt Tee', color: 'Muted Cobalt', size: 'L', qty: 1, price: 1499 }
      ],
      items: 'Oversized Mineral Shirt Tee (L)',
      deliveryType: 'Standard',
      payment: 'COD',
      paymentStatus: 'Pending COD',
      subtotal: 1499,
      discount: 0,
      shipping: 0,
      gstAmount: 161,
      gstin: '',
      total: 1499,
      status: 'Return Requested',
      courier: 'Delhivery',
      awb: 'DL99188210IN',
      expectedDelivery: 'Dec 07, 2026',
      date: 'Dec 03, 2026'
    }
  ],
  returns: [
    { id: 'RET-201', orderId: 'DC-4090', customer: 'Devansh Kapoor', reason: 'Size exchange requested (L → XL)', amount: 1499, status: 'Pending Review', date: 'Dec 10, 2026' }
  ],
  refundLogs: [
    { id: 'REF-881', orderId: 'DC-4082', customer: 'Rhea Nair', method: 'UPI Auto-Refund', amount: 1299, status: 'Processed', date: 'Dec 02, 2026' }
  ],
  reviews: [
    { id: 'REV-1', productId: 'boxy-tee-charcoal', customer: 'Kabir S.', city: 'Mumbai', rating: 5, text: 'The 240 GSM charcoal tee holds its boxy shape even in Mumbai humidity. Collar stays crisp after 6 washes.', status: 'Approved', date: 'Dec 08, 2026' },
    { id: 'REV-2', productId: 'terry-hoodie-bone', customer: 'Rhea N.', city: 'Bengaluru', rating: 5, text: 'Warm Bone hoodie feels like double the price. Zero drawstrings, clean cropped hem, delivered in 2 days.', status: 'Approved', date: 'Dec 06, 2026' },
    { id: 'REV-3', productId: 'utility-cargo-olive', customer: 'Ananya J.', city: 'Pune', rating: 5, text: 'Olive cargos sit cleanly over chunky sneakers without dragging. Best utility fit under ₹2k.', status: 'Approved', date: 'Dec 04, 2026' }
  ],
  tickets: [
    { id: 'TKT-301', customer: 'Kabir Sharma', email: 'kabir.s@gmail.com', subject: 'Express delivery ETA for Bandra West', message: 'Hi team, can order DC-4092 be delivered before 6 PM?', status: 'Open', reply: '', date: 'Dec 11, 2026' }
  ],
  coupons: [
    { code: 'DCFIRST', type: 'percent', value: 10, active: true, uses: 142, minCart: 999 },
    { code: 'DROP04', type: 'flat', value: 300, active: true, uses: 64, minCart: 1999 }
  ],
  campaigns: [
    { id: 'CMP-1', channel: 'WhatsApp + Email', title: 'Drop 04 Early Access Launch', audience: 'All Subscribers (2,480)', sentAt: 'Dec 08, 2026' }
  ],
  customers: [
    { name: 'Kabir Sharma', email: 'kabir.s@gmail.com', city: 'Mumbai', orders: 4, spend: 9496, segment: 'VIP Repeat' },
    { name: 'Rhea Nair', email: 'rhea.nair@outlook.com', city: 'Bengaluru', orders: 3, spend: 6797, segment: 'Repeat' },
    { name: 'Devansh Kapoor', email: 'devansh.k@gmail.com', city: 'New Delhi', orders: 1, spend: 1499, segment: 'New' },
    { name: 'Ananya Joshi', email: 'ananya.j@icloud.com', city: 'Pune', orders: 2, spend: 4198, segment: 'Repeat' }
  ],
  stockHistory: [
    { time: 'Dec 11, 14:20', sku: 'boxy-tee-charcoal (M)', change: '+10', note: 'Restock batch #4B', actor: 'Owner' },
    { time: 'Dec 10, 18:05', sku: 'terry-hoodie-bone (XL)', change: '-2', note: 'Sold out on Drop 04', actor: 'System' }
  ],
  adminSession: null,
  staffAccounts: [
    { name: 'Aashutosh Yadav', email: 'owner@getyourdc.in', pass: 'admin123', role: 'Owner', perms: 'Full Store, Discounts, Payments, Content, Settings & Staff Roles', active: true },
    { name: 'Riya Deshmukh', email: 'manager@getyourdc.in', pass: 'manager123', role: 'Manager', perms: 'Products, Discounts, Inventory, Orders, Returns, Marketing & Reports', active: true },
    { name: 'Rohan Kulkarni', email: 'staff@getyourdc.in', pass: 'staff123', role: 'Staff', perms: 'Inventory Updates & Order Dispatch Only', active: true }
  ],
  activityLogs: [
    { time: 'Just now', actor: 'System', action: 'getyourdc (Dashing Clothes) v9 Storefront & Discount Engine active.' },
    { time: '10 mins ago', actor: 'Owner', action: 'Activated 15% Old Stock Clearance discount rule.' },
    { time: '25 mins ago', actor: 'Riya Deshmukh', action: 'Assigned BlueDart Air AWB BD88410294IN to Order #DC-4092.' }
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
      storeSettings: { ...deepClone(DEFAULT_STATE.storeSettings), ...(parsed.storeSettings || {}) },
      cms: { ...deepClone(DEFAULT_STATE.cms), ...(parsed.cms || {}) },
      seo: { ...deepClone(DEFAULT_STATE.seo), ...(parsed.seo || {}) },
      staticPages: { ...deepClone(DEFAULT_STATE.staticPages), ...(parsed.staticPages || {}) }
    };
  } catch (e) {
    return deepClone(DEFAULT_STATE);
  }
}

const DCStore = {
  state: loadState(),

  save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); }
    catch (e) { console.warn('State save error:', e); }
  },

  resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    this.state = deepClone(DEFAULT_STATE);
    this.save();
  },

  formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  },

  // =========================================================================
  // LIVE DISCOUNT ENGINE (Specific Product + Categorized Rules: Old, New, Shirts, Tees, Pants, Cargos, Hoodies, Men/Women/Kids)
  // Computes the cancelled old price (strikethrough) & new discounted price!
  // =========================================================================
  getPricing(p) {
    const basePrice = Number(p.price || 0);
    const mrp = p.compareAt && Number(p.compareAt) > basePrice ? Number(p.compareAt) : null;

    let bestSaving = 0;
    let appliedLabel = '';

    // 1. Check Product-Specific Admin Discount
    if (p.customDiscountType && p.customDiscountType !== 'none' && Number(p.customDiscountValue) > 0) {
      const val = Number(p.customDiscountValue);
      const sav = p.customDiscountType === 'percent'
        ? Math.round(basePrice * (val / 100))
        : Math.min(basePrice - 99, val);
      if (sav > bestSaving) {
        bestSaving = sav;
        appliedLabel = p.customDiscountType === 'percent' ? `${val}% OFF` : `₹${val} OFF`;
      }
    }

    // 2. Check Categorized / Targeted Admin Discount Rules
    const rules = (this.state.discountRules || []).filter(r => r.active);
    rules.forEach(r => {
      let matches = false;
      const sv = String(r.scopeValue || '').toLowerCase();
      if (r.scopeType === 'all') matches = true;
      else if (r.scopeType === 'stockAge') matches = String(p.stockAge || 'New').toLowerCase() === sv;
      else if (r.scopeType === 'gender') matches = String(p.gender || '').toLowerCase() === sv;
      else if (r.scopeType === 'product') matches = p.id === r.scopeValue;
      else if (r.scopeType === 'category') {
        const cat = String(p.category || '').toLowerCase();
        // Smart aliasing so "pants" also matches "cargos", and "shirts" also matches "tees" if selected as shirts/tees
        if (sv === 'pants') matches = (cat === 'pants' || cat === 'cargos');
        else if (sv === 'shirts-tees') matches = (cat === 'shirts' || cat === 'tees');
        else matches = (cat === sv);
      }

      if (matches && Number(r.value) > 0) {
        const val = Number(r.value);
        const sav = r.type === 'percent'
          ? Math.round(basePrice * (val / 100))
          : Math.min(basePrice - 99, val);
        if (sav > bestSaving) {
          bestSaving = sav;
          appliedLabel = r.name || (r.type === 'percent' ? `${val}% OFF` : `₹${val} OFF`);
        }
      }
    });

    if (bestSaving > 0) {
      const finalPrice = Math.max(99, basePrice - bestSaving);
      const oldPrice = basePrice; // Cancel the base price with a strikethrough line so the exact Admin discount is unmistakably visible!
      const discountPct = Math.round(((oldPrice - finalPrice) / oldPrice) * 100);
      return {
        finalPrice,
        oldPrice,
        mrp: mrp || oldPrice,
        discountPct,
        hasDiscount: true,
        hasAdminDiscount: true,
        discountLabel: appliedLabel
      };
    }

    // Fallback to MRP vs Base Price discount
    if (mrp && mrp > basePrice) {
      const discountPct = Math.round(((mrp - basePrice) / mrp) * 100);
      return {
        finalPrice: basePrice,
        oldPrice: mrp,
        mrp,
        discountPct,
        hasDiscount: true,
        hasAdminDiscount: false,
        discountLabel: `${discountPct}% OFF`
      };
    }

    return {
      finalPrice: basePrice,
      oldPrice: null,
      mrp: basePrice,
      discountPct: 0,
      hasDiscount: false,
      hasAdminDiscount: false,
      discountLabel: ''
    };
  },

  discountPercent(price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  },

  formatAddressLines(a) {
    if (!a) return '';
    const line1 = a.addressLine1 || a.line || '';
    const line2 = a.addressLine2 ? `, ${a.addressLine2}` : '';
    return `${line1}${line2}, ${a.city || ''} - ${a.pin || ''}`.replace(/^,\s*/, '');
  },

  getActiveAddress(userRec) {
    if (!userRec || !userRec.addresses || !userRec.addresses.length) return null;
    return userRec.addresses.find(a => a.id === this.state.selectedAddressId)
      || userRec.addresses.find(a => a.isDefault)
      || userRec.addresses[0];
  },

  getPublishedProducts() {
    return this.state.products.filter(p => p.published !== false);
  },

  logActivity(actor, action) {
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    this.state.activityLogs.unshift({ time, actor, action });
    if (this.state.activityLogs.length > 40) this.state.activityLogs.pop();
    this.save();
  },

  logStock(sku, change, note, actor) {
    const time = new Date().toLocaleDateString('en-IN', { month: 'short', day: '2-digit' }) + ', ' +
      new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    this.state.stockHistory.unshift({ time, sku, change, note, actor });
    if (this.state.stockHistory.length > 40) this.state.stockHistory.pop();
    this.save();
  },

  showToast(message) {
    let el = document.getElementById('dc-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dc-toast';
      el.className = 'fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[80] bg-ink text-alabaster text-[12px] tracking-[0.04em] px-5 py-3 pointer-events-none opacity-0 transition-opacity duration-200 shadow-lg';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.remove('opacity-0');
    el.classList.add('opacity-100');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      el.classList.remove('opacity-100');
      el.classList.add('opacity-0');
    }, 2800);
  },

  copyCode(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    this.showToast(`Copied code ${code} — apply in Bag`);
  },

  // =========================================================================
  // CUSTOMER AUTH & LOGIN GATE
  // =========================================================================
  isLoggedIn() {
    return !!this.state.currentUser;
  },

  getCurrentUserRecord() {
    if (!this.state.currentUser) return null;
    return this.state.registeredUsers.find(u => u.email === this.state.currentUser.email) || this.state.currentUser;
  },

  requireCustomerLogin(targetPage) {
    if (!this.isLoggedIn()) {
      window.location.href = `login.html?redirect=${encodeURIComponent(targetPage)}`;
      return false;
    }
    return true;
  },

  completeCustomerLogin(userObj, redirectUrl = 'index.html') {
    let existing = this.state.registeredUsers.find(u => u.email.toLowerCase() === userObj.email.toLowerCase());
    if (!existing) {
      existing = {
        id: 'USR-' + (101 + this.state.registeredUsers.length),
        name: userObj.name || 'DC Member',
        email: userObj.email,
        phone: userObj.phone || '+91 98200 00000',
        altPhone: userObj.altPhone || '',
        password: userObj.password || 'otp-user',
        loyaltyPoints: 150,
        addresses: [
          {
            id: 'ADDR-1',
            label: 'Home',
            name: userObj.name || 'DC Member',
            phone: userObj.phone || '+91 98200 00000',
            altPhone: userObj.altPhone || '',
            addressLine1: 'Flat 201, Link Road Residency',
            addressLine2: 'Near Lokhandwala Circle, Andheri West',
            city: 'Mumbai',
            pin: '400053',
            isDefault: true
          }
        ],
        savedPayments: [
          { id: 'PAY-1', type: 'UPI', label: `${(userObj.name || 'member').toLowerCase().replace(/\s+/g, '')}@okaxis` }
        ]
      };
      this.state.registeredUsers.push(existing);
    }
    this.state.currentUser = { id: existing.id, name: existing.name, email: existing.email, phone: existing.phone };
    if (existing.addresses && existing.addresses[0]) this.state.selectedAddressId = existing.addresses[0].id;

    let finalRedirect = redirectUrl || 'index.html';
    if (this.state.pendingCartItem) {
      const itemsToAdd = Array.isArray(this.state.pendingCartItem) ? this.state.pendingCartItem : [this.state.pendingCartItem];
      itemsToAdd.forEach(item => this._pushToBagDirect(item.productId, item.size || 'M'));
      this.state.pendingCartItem = null;
      finalRedirect = 'cart.html';
    }
    this.save();
    window.location.href = finalRedirect;
  },

  logoutCustomer() {
    this.state.currentUser = null;
    this.save();
    window.location.href = 'index.html';
  },

  _pushToBagDirect(productId, size = 'M') {
    const p = this.state.products.find(x => x.id === productId);
    if (!p) return false;
    if (p.stock && (p.stock[size] ?? 0) <= 0) {
      this.showToast(`Size ${size} is out of stock`);
      return false;
    }
    const key = `${productId}__${size}`;
    const existing = this.state.bag.find(i => i.key === key);
    if (existing) existing.qty += 1;
    else this.state.bag.push({ key, productId, size, qty: 1 });
    this.save();
    return true;
  },

  addToBag(productId, size = 'M', openDrawer = true) {
    const p = this.state.products.find(x => x.id === productId);
    if (!p) return;
    if (p.stock && (p.stock[size] ?? 0) <= 0) {
      this.showToast(`Size ${size} is currently out of stock`);
      return;
    }
    if (!this.isLoggedIn()) {
      this.state.pendingCartItem = { productId, size, name: p.name, color: p.color };
      this.save();
      window.location.href = 'login.html?reason=add_to_bag&redirect=cart.html';
      return;
    }
    if (this._pushToBagDirect(productId, size)) {
      this.updateHeaderBadges();
      this.renderBagDrawer();
      this.showToast(`Added ${p.name} (${size}) to bag`);
      if (openDrawer) this.openBagDrawer();
    }
  },

  addBundleToBag(itemsArr) {
    if (!this.isLoggedIn()) {
      this.state.pendingCartItem = itemsArr;
      this.save();
      window.location.href = 'login.html?reason=add_to_bag&redirect=cart.html';
      return;
    }
    itemsArr.forEach(it => this._pushToBagDirect(it.productId, it.size));
    this.updateHeaderBadges();
    this.renderBagDrawer();
    this.showToast('Utility Uniform added — ₹199 bundle savings applied');
    this.openBagDrawer();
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

  moveBagItemToWishlist(key) {
    const item = this.state.bag.find(i => i.key === key);
    if (!item) return;
    if (!this.state.wishlist.includes(item.productId)) {
      this.state.wishlist.push(item.productId);
    }
    this.removeFromBag(key);
    this.showToast('Moved item to wishlist');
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

  getAppliedCoupon() {
    if (!this.state.appliedCouponCode) return null;
    return this.state.coupons.find(c => c.code === this.state.appliedCouponCode && c.active) || null;
  },

  applyCouponCode(codeRaw) {
    const code = (codeRaw || '').trim().toUpperCase();
    const found = this.state.coupons.find(c => c.code === code && c.active);
    if (!found) return { ok: false, msg: 'Invalid or paused coupon. Try DCFIRST or DROP04.' };
    const { subtotal } = this.calculateBagTotals();
    if (found.minCart && subtotal < found.minCart) {
      return { ok: false, msg: `Minimum bag total ${this.formatINR(found.minCart)} required for ${found.code}.` };
    }
    this.state.appliedCouponCode = found.code;
    this.save();
    this.renderBagDrawer();
    return { ok: true, msg: `Code ${found.code} applied!` };
  },

  calculateBagTotals(deliveryMode = 'standard') {
    let mrpTotal = 0;
    let subtotal = 0;
    let hasCharcoalTee = false;
    let hasOliveCargo = false;
    this.state.bag.forEach(item => {
      const p = this.state.products.find(x => x.id === item.productId);
      if (!p) return;
      const pr = this.getPricing(p);
      subtotal += pr.finalPrice * item.qty;
      mrpTotal += (pr.oldPrice || pr.finalPrice) * item.qty;
      if (p.id === 'boxy-tee-charcoal') hasCharcoalTee = true;
      if (p.id === 'utility-cargo-olive') hasOliveCargo = true;
    });
    const mrpDiscount = Math.max(0, mrpTotal - subtotal);
    const bundleDiscount = (hasCharcoalTee && hasOliveCargo) ? 199 : 0;
    const afterBundle = Math.max(0, subtotal - bundleDiscount);
    const coupon = this.getAppliedCoupon();
    let promoDiscount = 0;
    if (coupon) {
      promoDiscount = coupon.type === 'percent'
        ? Math.round(afterBundle * (coupon.value / 100))
        : Math.min(afterBundle, coupon.value);
    }
    const threshold = this.state.storeSettings.freeShippingThreshold || 1499;
    let shipping = 0;
    if (subtotal > 0) {
      if (deliveryMode === 'express') shipping = this.state.storeSettings.expressShippingFee || 149;
      else shipping = subtotal >= threshold ? 0 : (this.state.storeSettings.standardShippingFee || 99);
    }
    const finalTotal = Math.max(0, afterBundle - promoDiscount) + shipping;
    const gstRate = this.state.storeSettings.gstRate || 12;
    const gstIncluded = Math.round(finalTotal - (finalTotal / (1 + gstRate / 100)));
    return { mrpTotal, mrpDiscount, subtotal, bundleDiscount, promoDiscount, shipping, finalTotal, gstIncluded, gstRate, coupon, threshold };
  },

  // =========================================================================
  // PRINTABLE GST INVOICE / PACKING SLIP (Includes Address Line 1 & 2 + Primary & Alt Phone)
  // =========================================================================
  openPrintableInvoice(orderId, mode = 'invoice') {
    const o = this.state.orders.find(x => x.id === orderId);
    if (!o) return;
    const st = this.state.storeSettings;
    const w = window.open('', '_blank', 'width=760,height=860');
    if (!w) { this.showToast('Allow popups to preview printable invoice'); return; }
    const rows = (o.itemsList && o.itemsList.length)
      ? o.itemsList.map(it => `<tr><td style="padding:8px;border-bottom:1px solid #ddd">${it.name} (${it.color} / ${it.size})</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:center">${it.qty}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right">₹${(it.price * it.qty).toLocaleString('en-IN')}</td></tr>`).join('')
      : `<tr><td style="padding:8px;border-bottom:1px solid #ddd">${o.items}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:center">1</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right">₹${o.total.toLocaleString('en-IN')}</td></tr>`;
    const addrBlock = o.addressLine1
      ? `${o.addressLine1}${o.addressLine2 ? '<br/>' + o.addressLine2 : ''}<br/>${o.city}${o.pin ? ' - ' + o.pin : ''}`
      : (o.address || o.city);
    const phoneBlock = `${o.phone ? 'Phone: ' + o.phone : ''}${o.altPhone ? ' | Alt Phone: ' + o.altPhone : ''}`;

    w.document.write(`<!DOCTYPE html><html><head><title>${mode === 'slip' ? 'Packing Slip' : 'Tax Invoice'} #${o.id}</title>
      <style>body{font-family:Inter,Arial,sans-serif;padding:32px;color:#161614;max-width:680px;margin:auto}h1{margin:0;font-size:22px}.muted{color:#666;font-size:12px}table{width:100%;border-collapse:collapse;margin-top:20px;font-size:13px}.btn{margin-top:24px;padding:10px 18px;background:#2E4A35;color:#fff;border:none;cursor:pointer}@media print{.btn{display:none}}</style>
      </head><body>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #2E4A35;padding-bottom:16px">
        <div><h1>${st.brandName} <span style="font-size:13px;font-weight:400">(${st.tagline})</span></h1><p class="muted">${st.city} · ${st.supportEmail} · GSTIN: 27AABCD1234F1Z5</p></div>
        <div style="text-align:right"><strong>${mode === 'slip' ? 'PACKING SLIP' : 'TAX INVOICE (GST)'}</strong><p class="muted">Order #${o.id}<br/>Date: ${o.date}<br/>Courier: ${o.courier} (${o.awb})</p></div>
      </div>
      <div style="margin-top:18px;font-size:13px;line-height:1.5">
        <strong>Ship To:</strong><br/>
        <strong>${o.customer}</strong><br/>
        ${addrBlock}<br/>
        ${phoneBlock ? `<span class="muted">${phoneBlock}</span><br/>` : ''}
        ${o.gstin ? `Buyer GSTIN: ${o.gstin}` : ''}
      </div>
      <table><thead><tr style="background:#EFECE6;text-align:left"><th style="padding:8px">Item</th><th style="padding:8px;text-align:center">Qty</th><th style="padding:8px;text-align:right">Amount</th></tr></thead><tbody>${rows}</tbody></table>
      ${mode === 'slip' ? '' : `<div style="margin-top:16px;text-align:right;font-size:13px">
        <p>Payment Method: <strong>${o.payment}</strong> (${o.paymentStatus || 'Settled'})</p>
        <p>Included GST (${st.gstRate}%): ₹${(o.gstAmount || Math.round(o.total * 0.107)).toLocaleString('en-IN')}</p>
        <p style="font-size:17px;font-weight:700">Grand Total: ₹${o.total.toLocaleString('en-IN')}</p>
      </div>`}
      <button class="btn" onclick="window.print()">Print / Save as PDF</button>
      </body></html>`);
    w.document.close();
  },

  // =========================================================================
  // UI RENDERERS (Product Card, Quick View, Bag Drawer, Global Layout)
  // =========================================================================
  updateHeaderBadges() {
    const count = this.state.bag.reduce((s, i) => s + i.qty, 0);
    ['bag-count', 'drawer-bag-count'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = `(${count})`;
    });
    const mobEl = document.getElementById('mobile-bar-bag-label');
    if (mobEl) mobEl.textContent = `Bag (${count})`;
    const wb = document.getElementById('wishlist-badge');
    if (wb) {
      wb.textContent = this.state.wishlist.length;
      wb.classList.toggle('hidden', this.state.wishlist.length === 0);
    }
  },

  openBagDrawer() {
    if (!this.isLoggedIn()) {
      window.location.href = 'login.html?redirect=cart.html';
      return;
    }
    const ov = document.getElementById('bag-overlay');
    if (ov) {
      this.renderBagDrawer();
      ov.classList.remove('hidden');
    }
  },

  closeBagDrawer() {
    document.getElementById('bag-overlay')?.classList.add('hidden');
  },

  renderBagDrawer() {
    const itemsEl = document.getElementById('drawer-bag-items');
    const footerEl = document.getElementById('drawer-bag-footer');
    const addrBar = document.getElementById('drawer-delivery-bar');
    if (!itemsEl || !footerEl) return;

    // Show active Delivery Address Line 1 & 2 + Phone / Alt Phone inside Bag Drawer
    if (addrBar) {
      const uRec = this.getCurrentUserRecord();
      const addr = this.getActiveAddress(uRec);
      if (addr) {
        addrBar.classList.remove('hidden');
        addrBar.innerHTML = `
          <div class="flex items-start justify-between gap-2 text-[11.5px]">
            <div class="min-w-0">
              <p class="uppercase tracking-[0.12em] text-olive text-[9.5px] font-medium">Delivering To (${addr.label})</p>
              <p class="text-ink font-medium truncate">${addr.addressLine1}${addr.addressLine2 ? ', ' + addr.addressLine2 : ''}</p>
              <p class="text-muted truncate">${addr.city} ${addr.pin} · ${addr.phone}${addr.altPhone ? ' / ' + addr.altPhone : ''}</p>
            </div>
            <a href="cart.html#delivery-contact" class="text-[10px] uppercase tracking-[0.1em] underline text-ink hover:text-olive shrink-0">Edit</a>
          </div>`;
      } else {
        addrBar.classList.add('hidden');
      }
    }

    const { subtotal, bundleDiscount, promoDiscount, finalTotal, coupon, threshold } = this.calculateBagTotals();
    const pct = threshold > 0 ? Math.min(100, Math.round((subtotal / threshold) * 100)) : 100;
    const bar = document.getElementById('drawer-shipping-bar');
    const st = document.getElementById('drawer-shipping-status');
    if (bar) bar.style.width = `${pct}%`;
    if (st) {
      st.textContent = subtotal >= threshold
        ? 'Complimentary standard shipping unlocked across India.'
        : `Add ${this.formatINR(threshold - subtotal)} more for free shipping.`;
    }

    if (this.state.bag.length === 0) {
      itemsEl.innerHTML = `
        <div class="py-20 text-center">
          <p class="font-display text-lg text-ink mb-2">Your bag is empty</p>
          <p class="text-[13px] text-muted mb-6">Explore Drop 04 heavyweight essentials.</p>
          <a href="shop.html" class="inline-block border border-ink px-6 py-2.5 text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-alabaster transition-colors">Shop Drop 04</a>
        </div>`;
      footerEl.classList.add('hidden');
      return;
    }

    footerEl.classList.remove('hidden');
    itemsEl.innerHTML = this.state.bag.map(item => {
      const p = this.state.products.find(x => x.id === item.productId);
      if (!p) return '';
      const pr = this.getPricing(p);
      return `
        <div class="py-4 flex gap-4">
          <a href="product.html?id=${p.id}" class="shrink-0"><img src="${p.image}" alt="${p.name}" class="w-16 h-20 object-cover bg-stone" /></a>
          <div class="flex-1 flex flex-col justify-between">
            <div class="flex items-start justify-between gap-2">
              <div>
                <a href="product.html?id=${p.id}" class="text-[13px] font-medium text-ink hover:text-olive">${p.name}</a>
                <p class="text-[12px] text-muted">${p.color} · Size ${item.size}</p>
              </div>
              <div class="text-right tabular-nums">
                <p class="text-[13px] font-medium text-ink">${this.formatINR(pr.finalPrice * item.qty)}</p>
                ${pr.oldPrice ? `<p class="text-[11px] text-muted line-through">${this.formatINR(pr.oldPrice * item.qty)}</p>` : ''}
              </div>
            </div>
            <div class="flex items-center justify-between mt-3">
              <div class="inline-flex items-center border border-hairline">
                <button type="button" onclick="DCStore.updateBagQty('${item.key}', -1)" class="px-2.5 py-1 text-[13px] hover:bg-stone">−</button>
                <span class="px-2.5 text-[12px] tabular-nums">${item.qty}</span>
                <button type="button" onclick="DCStore.updateBagQty('${item.key}', 1)" class="px-2.5 py-1 text-[13px] hover:bg-stone">+</button>
              </div>
              <div class="flex items-center gap-3">
                <button type="button" onclick="DCStore.moveBagItemToWishlist('${item.key}')" class="text-[10.5px] uppercase tracking-[0.08em] text-muted hover:text-olive">Wishlist</button>
                <button type="button" onclick="DCStore.removeFromBag('${item.key}')" class="text-[10.5px] uppercase tracking-[0.08em] text-muted hover:text-ink underline">Remove</button>
              </div>
            </div>
          </div>
        </div>`;
    }).join('');

    document.getElementById('drawer-subtotal').textContent = this.formatINR(subtotal);
    document.getElementById('drawer-bundle-row')?.classList.toggle('hidden', bundleDiscount === 0);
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

  renderProductCard(p) {
    const wished = this.isWished(p.id);
    const pr = this.getPricing(p);
    const swatchHex = p.colorHex || '#161614';
    const totalStock = p.stock ? Object.values(p.stock).reduce((a, b) => a + b, 0) : 20;
    const defaultSize = p.sizes.find(sz => (p.stock?.[sz] ?? 0) > 0) || 'M';

    return `
      <article class="product-card group flex flex-col">
        <div class="relative aspect-[3/4] w-full overflow-hidden bg-stone mb-3.5 border border-hairline/80">
          <a href="product.html?id=${p.id}" class="block w-full h-full">
            <img src="${p.image}" alt="${p.name} — ${p.color}" class="product-img w-full h-full object-cover" />
          </a>
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <div class="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            ${pr.discountPct > 0 ? `<span class="text-[9.5px] uppercase tracking-[0.12em] font-medium px-2 py-0.5 bg-olive text-alabaster">${pr.discountPct}% OFF</span>` : ''}
            ${p.stockAge ? `<span class="text-[9.5px] uppercase tracking-[0.12em] font-medium px-2 py-0.5 bg-alabaster/95 text-ink">${p.stockAge === 'Old' ? 'Archive' : 'New'}</span>` : ''}
          </div>

          <div class="absolute top-3 right-3 flex flex-col gap-1.5">
            <button type="button" data-wish-card="${p.id}" aria-label="Wishlist" class="w-8 h-8 flex items-center justify-center bg-alabaster/92 hover:bg-alabaster text-ink border border-hairline/70 transition-all ${wished ? 'opacity-100' : 'opacity-90 md:opacity-0 md:group-hover:opacity-100'}">
              <i data-lucide="heart" class="w-3.5 h-3.5 stroke-[1.6] ${wished ? 'fill-ink text-ink' : ''}"></i>
            </button>
            <button type="button" onclick="DCStore.openQuickView('${p.id}')" aria-label="Quick View" title="Quick View" class="hidden md:flex w-8 h-8 items-center justify-center bg-alabaster/92 hover:bg-ink hover:text-alabaster text-ink border border-hairline/70 opacity-0 group-hover:opacity-100 transition-all">
              <i data-lucide="eye" class="w-3.5 h-3.5 stroke-[1.6]"></i>
            </button>
          </div>

          <div class="quick-add-bar hidden md:block absolute inset-x-2.5 bottom-2.5 bg-alabaster/95 backdrop-blur-md border border-hairline p-2.5 shadow-sm">
            <div class="flex items-center justify-between mb-1.5">
              <p class="text-[9.5px] uppercase tracking-[0.14em] text-muted">Quick Add</p>
              <span class="text-[9.5px] text-olive font-medium">${totalStock <= 0 ? 'Sold Out' : totalStock <= 10 ? `Only ${totalStock} left` : 'In Stock'}</span>
            </div>
            <div class="grid grid-cols-4 gap-1">
              ${p.sizes.map(sz => {
                const oos = (p.stock && (p.stock[sz] ?? 0) <= 0);
                return `<button type="button" ${oos ? 'disabled' : `onclick="DCStore.addToBag('${p.id}','${sz}',true)"`} class="py-1.5 text-[11px] font-medium border transition-colors ${oos ? 'border-hairline/60 text-muted/40 line-through cursor-not-allowed' : 'border-hairline text-ink hover:bg-ink hover:text-alabaster hover:border-ink'}">${sz}</button>`;
              }).join('')}
            </div>
          </div>

          <button type="button" onclick="DCStore.addToBag('${p.id}','${defaultSize}',true)" class="md:hidden absolute right-2.5 bottom-2.5 bg-alabaster/95 text-ink border border-hairline px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.12em]">
            + Add (${defaultSize})
          </button>
        </div>

        <div class="flex items-start justify-between gap-2.5 px-0.5">
          <a href="product.html?id=${p.id}" class="block flex-1 min-w-0">
            <div class="flex items-center gap-1.5 mb-1">
              <span class="w-2 h-2 rounded-full border border-ink/20 shrink-0" style="background-color: ${swatchHex};"></span>
              <span class="text-[10px] uppercase tracking-[0.11em] text-muted truncate">${p.gender} · ${p.color}</span>
            </div>
            <h3 class="font-display text-[13.5px] md:text-[15px] font-medium text-ink leading-snug group-hover:text-olive transition-colors truncate">${p.name}</h3>
            <p class="text-[11.5px] text-muted mt-0.5 truncate">${p.fabric}</p>
            ${pr.hasAdminDiscount ? `<p class="text-[10px] text-olive font-medium mt-1 truncate">★ ${pr.discountLabel}</p>` : ''}
          </a>
          <div class="text-right shrink-0 tabular-nums pt-0.5">
            <p class="font-display text-[14px] md:text-[15.5px] font-semibold ${pr.hasAdminDiscount ? 'text-olive' : 'text-ink'}">${this.formatINR(pr.finalPrice)}</p>
            ${pr.oldPrice ? `<p class="text-[11.5px] text-muted line-through decoration-ink/60 mt-0.5">${this.formatINR(pr.oldPrice)}</p>` : ''}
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
    const pr = this.getPricing(p);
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
                <span class="text-[11px] uppercase tracking-[0.14em] text-muted">${p.gender} · ${p.stockAge || 'New'} · ${p.color}</span>
              </div>
              <h3 class="font-display text-2xl font-medium tracking-[-0.02em]">${p.name}</h3>
              <p class="text-[12.5px] text-muted mt-1">${p.fabric}</p>
              <div class="font-display text-xl font-semibold mt-3 tabular-nums flex items-baseline gap-2.5 flex-wrap">
                <span class="${pr.hasAdminDiscount ? 'text-olive' : 'text-ink'}">${this.formatINR(pr.finalPrice)}</span>
                ${pr.oldPrice ? `<span class="text-[14px] text-muted line-through font-normal">${this.formatINR(pr.oldPrice)}</span>` : ''}
                ${pr.discountPct > 0 ? `<span class="text-[11px] bg-olive text-alabaster px-2 py-0.5 font-medium">${pr.discountPct}% OFF</span>` : ''}
              </div>
              <p class="text-[13px] text-ink/80 leading-relaxed mt-3">${p.description}</p>
              <div class="mt-5">
                <p class="text-[10px] uppercase tracking-[0.14em] text-muted mb-2">Select Size</p>
                <div class="grid grid-cols-4 gap-2">
                  ${p.sizes.map(sz => {
                    const oos = (p.stock?.[sz] ?? 0) <= 0;
                    const on = sz === selectedSz && !oos;
                    return `<button type="button" data-qvsz="${sz}" ${oos ? 'disabled' : ''} class="py-2.5 text-[12px] font-medium border transition-colors ${oos ? 'border-hairline text-muted/40 line-through cursor-not-allowed' : on ? 'border-ink bg-ink text-alabaster' : 'border-hairline hover:border-ink'}">${sz}</button>`;
                  }).join('')}
                </div>
              </div>
            </div>
            <div class="space-y-2.5">
              <button type="button" id="qv-add-btn" class="w-full bg-olive hover:bg-olive-dark text-alabaster py-3.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors">Add to Bag — ${this.formatINR(pr.finalPrice)}</button>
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
    document.getElementById('dc-qv-modal')?.classList.add('hidden');
  },

  mountLayout(activePage) {
    const headerHost = document.getElementById('dc-header-host');
    const footerHost = document.getElementById('dc-footer-host');
    const user = this.state.currentUser;
    const st = this.state.storeSettings;

    const navLink = (href, label, key) =>
      `<a href="${href}" class="${activePage === key ? 'text-ink font-medium border-b border-ink pb-0.5' : 'text-ink/75 hover:text-ink'} transition-colors">${label}</a>`;

    const categoryNavItems = [
      {
        label: 'Men',
        sub: 'Heavyweight Tees & Cargos',
        href: 'shop.html?gender=Men',
        sizeQuery: 'gender=Men',
        chart: [
          { sz: 'S', chest: '42"', length: '27.5"', waist: '28–30"' },
          { sz: 'M', chest: '44"', length: '28.5"', waist: '31–32"' },
          { sz: 'L', chest: '46"', length: '29.5"', waist: '33–34"' },
          { sz: 'XL', chest: '48"', length: '30.5"', waist: '35–36"' }
        ]
      },
      {
        label: 'Women',
        sub: '380 GSM Hoodies & Boxy Fits',
        href: 'shop.html?gender=Women',
        sizeQuery: 'gender=Women',
        chart: [
          { sz: 'S', chest: '40"', length: '25.5"', waist: '26–28"' },
          { sz: 'M', chest: '42"', length: '26.5"', waist: '29–30"' },
          { sz: 'L', chest: '44"', length: '27.5"', waist: '31–32"' },
          { sz: 'XL', chest: '46"', length: '28.5"', waist: '33–34"' }
        ]
      },
      {
        label: 'Kids',
        sub: 'Bio-Washed Junior Drop',
        href: 'shop.html?gender=Kids',
        sizeQuery: 'gender=Kids',
        chart: [
          { sz: 'S', chest: '30"', length: '20.0"', waist: '5–7 Yrs' },
          { sz: 'M', chest: '32"', length: '21.5"', waist: '8–9 Yrs' },
          { sz: 'L', chest: '34"', length: '23.0"', waist: '10–11 Yrs' },
          { sz: 'XL', chest: '36"', length: '24.5"', waist: '12–14 Yrs' }
        ]
      },
      { divider: true },
      {
        label: 'Shirts & Tees',
        sub: '240 GSM French Terry',
        href: 'shop.html?cat=tees',
        sizeQuery: 'cat=tees',
        chart: [
          { sz: 'S', chest: '42"', length: '27.5"', waist: 'Shld 20"' },
          { sz: 'M', chest: '44"', length: '28.5"', waist: 'Shld 21"' },
          { sz: 'L', chest: '46"', length: '29.5"', waist: 'Shld 22"' },
          { sz: 'XL', chest: '48"', length: '30.5"', waist: 'Shld 23"' }
        ]
      },
      {
        label: 'Pants & Cargos',
        sub: '100% Brushed Twill',
        href: 'shop.html?cat=cargos',
        sizeQuery: 'cat=cargos',
        chart: [
          { sz: 'S', chest: 'Waist 28–30"', length: 'Inseam 30"', waist: 'Relaxed' },
          { sz: 'M', chest: 'Waist 31–32"', length: 'Inseam 31"', waist: 'Relaxed' },
          { sz: 'L', chest: 'Waist 33–34"', length: 'Inseam 31.5"', waist: 'Relaxed' },
          { sz: 'XL', chest: 'Waist 35–36"', length: 'Inseam 32"', waist: 'Relaxed' }
        ]
      },
      {
        label: 'Hoodies',
        sub: '380 GSM Heavyweight Terry',
        href: 'shop.html?cat=hoodies',
        sizeQuery: 'cat=hoodies',
        chart: [
          { sz: 'S', chest: '44"', length: '26.5"', waist: 'Boxy Crop' },
          { sz: 'M', chest: '46"', length: '27.5"', waist: 'Boxy Crop' },
          { sz: 'L', chest: '48"', length: '28.5"', waist: 'Boxy Crop' },
          { sz: 'XL', chest: '50"', length: '29.5"', waist: 'Boxy Crop' }
        ]
      }
    ];

    const renderCategoryDropdownRows = () => categoryNavItems.map(item => {
      if (item.divider) return `<div class="my-1.5 border-t border-hairline"></div>`;
      return `
        <div class="dc-cat-row relative">
          <a href="${item.href}" class="flex items-center justify-between px-4 py-2.5 hover:bg-stone/80 transition-colors group/row">
            <div>
              <p class="text-[13px] font-medium text-ink group-hover/row:text-olive transition-colors">${item.label}</p>
              <p class="text-[10.5px] text-muted">${item.sub}</p>
            </div>
            <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-muted group-hover/row:text-olive transition-colors shrink-0"></i>
          </a>

          <!-- Nested Size Chart & Size Selector Flyout on Hover -->
          <div class="dc-size-flyout absolute left-full top-0 pl-1.5 z-50">
            <div class="w-[310px] bg-alabaster border border-hairline shadow-xl p-4">
              <div class="flex items-center justify-between pb-2.5 mb-3 border-b border-hairline">
                <div>
                  <p class="text-[10px] uppercase tracking-[0.14em] text-olive font-medium">${item.label} · Size Chart</p>
                  <p class="text-[11px] text-muted">Click a size to filter & shop</p>
                </div>
                <a href="size-guide.html" class="text-[10px] uppercase tracking-[0.1em] underline text-muted hover:text-ink">Full Guide</a>
              </div>
              <div class="grid grid-cols-4 gap-1.5 mb-3">
                ${item.chart.map(c => `<a href="shop.html?${item.sizeQuery}&size=${c.sz}" class="text-center py-2 text-[12px] font-medium border border-hairline bg-white/70 hover:bg-olive hover:text-alabaster hover:border-olive transition-colors">${c.sz}</a>`).join('')}
              </div>
              <div class="border border-hairline bg-white/60 divide-y divide-hairline text-[11px] tabular-nums">
                <div class="grid grid-cols-4 px-2.5 py-1.5 bg-stone/70 text-[9.5px] uppercase tracking-[0.1em] text-muted font-medium">
                  <span>Size</span><span>Chest</span><span>Length</span><span>Fit / Waist</span>
                </div>
                ${item.chart.map(c => `
                  <a href="shop.html?${item.sizeQuery}&size=${c.sz}" class="grid grid-cols-4 px-2.5 py-1.5 hover:bg-stone/70 transition-colors text-ink/85">
                    <span class="font-semibold text-ink">${c.sz}</span><span>${c.chest}</span><span>${c.length}</span><span class="text-muted">${c.waist}</span>
                  </a>`).join('')}
              </div>
              <a href="${item.href}" class="mt-3 block text-center text-[10.5px] uppercase tracking-[0.14em] text-olive font-medium hover:underline">View All ${item.label} →</a>
            </div>
          </div>
        </div>`;
    }).join('');

    const renderMobileCategoryAccordion = () => categoryNavItems.filter(i => !i.divider).map(item => `
      <details class="border-b border-hairline/70 py-2">
        <summary class="flex items-center justify-between cursor-pointer list-none text-[13.5px] font-medium text-ink">
          <span>${item.label}</span><span class="acc-plus text-muted text-base">+</span>
        </summary>
        <div class="pt-2 pb-1 space-y-2">
          <div class="grid grid-cols-4 gap-1.5">
            ${item.chart.map(c => `<a href="shop.html?${item.sizeQuery}&size=${c.sz}" class="text-center py-1.5 text-[11px] border border-hairline bg-white/60 hover:bg-ink hover:text-alabaster">${c.sz}</a>`).join('')}
          </div>
          <a href="${item.href}" class="block text-[11px] uppercase tracking-[0.1em] text-olive underline">Shop all ${item.label} →</a>
        </div>
      </details>`).join('');

    const isCatActive = ['men', 'women', 'kids'].includes(activePage);

    if (headerHost) {
      headerHost.innerHTML = `
        <div id="announcement-bar" class="bg-olive text-alabaster text-[11px] tracking-[0.14em] uppercase py-2.5 px-4 text-center flex items-center justify-center flex-wrap gap-2">
          <span>${this.state.cms.announcement}</span>
          <button type="button" onclick="DCStore.copyCode('DCFIRST')" class="border border-alabaster/40 hover:border-alabaster px-2 py-0.5 text-[10px] tracking-[0.16em] transition-colors">Copy DCFIRST</button>
        </div>
        <header class="sticky top-0 z-40 bg-alabaster/95 backdrop-blur-md border-b border-hairline">
          <div class="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
            <!-- LEFT: Brand Logo + Mobile Menu -->
            <div class="flex items-center gap-3 flex-1">
              <button id="mobile-menu-btn" type="button" aria-label="Menu" class="md:hidden p-1.5 -ml-1.5 text-ink hover:text-olive">
                <i data-lucide="menu" class="w-5 h-5 stroke-[1.6]"></i>
              </button>
              <a href="index.html" class="font-display text-[21px] md:text-[23px] font-semibold tracking-[-0.04em] text-ink flex items-baseline gap-1.5">
                <span>${st.brandName}</span>
                <span class="hidden xl:inline text-[10px] font-sans font-normal uppercase tracking-[0.16em] text-muted">${st.tagline}</span>
              </a>
            </div>

            <!-- CENTER: Home, Shop, Category Hover Dropdown, My Orders, Size Guide -->
            <nav class="hidden md:flex items-center justify-center gap-7 text-[13px] tracking-[0.02em]">
              ${navLink('index.html', 'Home', 'home')}
              ${navLink('shop.html', 'Shop', 'shop')}

              <div class="dc-cat-trigger relative py-4 -my-4">
                <button type="button" class="inline-flex items-center gap-1.5 ${isCatActive ? 'text-ink font-medium border-b border-ink pb-0.5' : 'text-ink/80 hover:text-ink'} transition-colors cursor-pointer">
                  <span>Category</span>
                  <i data-lucide="chevron-down" class="w-3.5 h-3.5 stroke-[1.8]"></i>
                </button>
                <div class="dc-cat-menu absolute left-1/2 -translate-x-1/2 top-full pt-1 z-50">
                  <div class="w-60 bg-alabaster border border-hairline shadow-xl py-2">
                    <p class="px-4 pt-1 pb-2 text-[10px] uppercase tracking-[0.15em] text-muted border-b border-hairline mb-1">Hover a category for Size Chart</p>
                    ${renderCategoryDropdownRows()}
                    <div class="mt-1.5 pt-2 px-4 border-t border-hairline flex items-center justify-between text-[11px]">
                      <a href="shop.html?sale=1" class="uppercase tracking-[0.12em] text-olive font-medium hover:underline">Sale & Offers →</a>
                      <a href="size-guide.html" class="text-muted hover:text-ink underline">Size Guide</a>
                    </div>
                  </div>
                </div>
              </div>

              ${navLink('orders.html', 'My Orders', 'orders')}
              ${navLink('size-guide.html', 'Size Guide', 'size')}
            </nav>

            <!-- RIGHT: Search, Wishlist, Account/Login, Bag -->
            <div class="flex items-center justify-end gap-3.5 md:gap-5 flex-1">
              <button id="search-toggle-btn" type="button" aria-label="Search" class="p-1 text-ink/85 hover:text-ink">
                <i data-lucide="search" class="w-[18px] h-[18px] stroke-[1.6]"></i>
              </button>
              <a href="${user ? 'account.html#wishlist' : 'login.html?redirect=account.html'}" aria-label="Wishlist" class="relative p-1 text-ink/85 hover:text-ink">
                <i data-lucide="heart" class="w-[18px] h-[18px] stroke-[1.6]"></i>
                <span id="wishlist-badge" class="hidden absolute -top-0.5 -right-1.5 min-w-[15px] h-[15px] px-1 bg-ink text-alabaster text-[9px] font-medium flex items-center justify-center">0</span>
              </a>
              <a href="${user ? 'account.html' : 'login.html'}" class="hidden sm:inline-flex items-center gap-1.5 text-[12px] text-ink/85 hover:text-olive border border-hairline hover:border-ink px-2.5 py-1 transition-colors">
                <i data-lucide="user" class="w-3.5 h-3.5 stroke-[1.6]"></i>
                <span>${user ? user.name.split(' ')[0] : 'Login'}</span>
              </a>
              <button id="bag-open-btn" type="button" aria-label="Shopping Bag" class="flex items-center gap-1.5 text-[13px] text-ink hover:text-olive">
                <i data-lucide="shopping-bag" class="w-[18px] h-[18px] stroke-[1.6]"></i>
                <span id="bag-count" class="text-[12px] font-medium tabular-nums">(0)</span>
              </button>
            </div>
          </div>

          <div id="search-drawer" class="hidden border-t border-hairline bg-alabaster">
            <div class="max-w-[1440px] mx-auto px-5 md:px-10 py-4">
              <div class="flex items-center gap-3">
                <i data-lucide="search" class="w-4 h-4 text-muted stroke-[1.6]"></i>
                <input id="global-search-input" type="text" placeholder="Search Men, Women, Kids, shirts, pants, cargos, hoodies, GSM..." class="w-full bg-transparent text-[14px] text-ink placeholder:text-muted focus:outline-none" />
                <button id="search-close-btn" type="button" class="text-[12px] uppercase tracking-[0.1em] text-muted hover:text-ink">Close</button>
              </div>
              <div id="global-search-results" class="hidden mt-4 pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"></div>
            </div>
          </div>
        </header>

        <!-- Mobile Menu Drawer (Customer-Only — Admin Completely Hidden) -->
        <div id="mobile-menu-overlay" class="hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]">
          <div class="w-80 max-w-[85vw] h-full bg-alabaster p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div class="flex items-center justify-between pb-5 border-b border-hairline">
                <span class="font-display text-lg font-semibold tracking-[-0.03em]">${st.brandName}</span>
                <button id="mobile-menu-close" type="button" class="p-1 text-muted hover:text-ink"><i data-lucide="x" class="w-5 h-5"></i></button>
              </div>
              <nav class="mt-5 flex flex-col gap-3 text-[15px]">
                <a href="index.html" class="hover:text-olive font-medium">Home</a>
                <a href="shop.html" class="hover:text-olive font-medium">Shop All</a>
                <details class="border-t border-b border-hairline py-2.5" open>
                  <summary class="flex items-center justify-between cursor-pointer list-none font-medium text-olive">
                    <span>Category & Size Chart</span><span class="acc-plus text-lg">+</span>
                  </summary>
                  <div class="mt-2 pl-2">${renderMobileCategoryAccordion()}</div>
                </details>
                <a href="cart.html" class="hover:text-olive">Bag / Cart</a>
                <a href="orders.html" class="hover:text-olive">My Orders</a>
                <a href="${user ? 'account.html' : 'login.html'}" class="hover:text-olive">${user ? `Account (${user.name.split(' ')[0]})` : 'Login / Register'}</a>
                <a href="size-guide.html" class="hover:text-olive">Full Size & Fabric Guide</a>
                <a href="pages.html#about" class="hover:text-olive">About & Policies</a>
              </nav>
            </div>
            <p class="text-[11px] uppercase tracking-[0.14em] text-muted pt-6">${st.tagline} — Mumbai</p>
          </div>
        </div>

        <!-- Global Slide-Over Bag Drawer (With Delivery Address Line 1 & 2 + Phone Preview) -->
        <div id="bag-overlay" class="hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-end">
          <div class="w-full max-w-md h-full bg-alabaster flex flex-col border-l border-hairline">
            <div class="px-6 py-5 border-b border-hairline flex items-center justify-between">
              <h2 class="font-display text-lg font-medium">Your Bag <span id="drawer-bag-count" class="text-muted font-normal">(0)</span></h2>
              <button id="bag-close-btn" type="button" class="p-1 text-muted hover:text-ink"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div id="drawer-delivery-bar" class="hidden px-6 py-3 bg-white/75 border-b border-hairline"></div>
            <div class="px-6 py-3 bg-stone/70 border-b border-hairline">
              <p id="drawer-shipping-status" class="text-[12px] text-ink/85 mb-2"></p>
              <div class="w-full h-1 bg-hairline overflow-hidden"><div id="drawer-shipping-bar" class="h-full bg-olive transition-all duration-300" style="width:0%"></div></div>
            </div>
            <div id="drawer-bag-items" class="flex-1 overflow-y-auto px-6 divide-y divide-hairline"></div>
            <div id="drawer-bag-footer" class="hidden px-6 py-5 border-t border-hairline bg-alabaster space-y-3">
              <form id="drawer-promo-form" class="flex gap-2">
                <input id="drawer-promo-input" type="text" placeholder="Coupon (DCFIRST / DROP04)" class="flex-1 bg-white/70 border border-hairline px-3 py-2 text-[12px] uppercase focus:outline-none focus:border-ink" />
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

        <!-- Mobile Bottom Nav Bar (Customer-Only — Admin Completely Hidden) -->
        <nav class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-alabaster/95 backdrop-blur-md border-t border-hairline grid grid-cols-5 h-14 text-[10px] uppercase tracking-[0.08em]">
          <a href="index.html" class="flex flex-col items-center justify-center gap-0.5 ${activePage==='home'?'text-olive font-medium':'text-muted'}"><i data-lucide="home" class="w-4 h-4"></i><span>Home</span></a>
          <a href="shop.html" class="flex flex-col items-center justify-center gap-0.5 ${activePage==='shop'?'text-olive font-medium':'text-muted'}"><i data-lucide="grid" class="w-4 h-4"></i><span>Shop</span></a>
          <button type="button" onclick="DCStore.openBagDrawer()" class="flex flex-col items-center justify-center gap-0.5 text-ink"><i data-lucide="shopping-bag" class="w-4 h-4"></i><span id="mobile-bar-bag-label">Bag (0)</span></button>
          <a href="orders.html" class="flex flex-col items-center justify-center gap-0.5 ${activePage==='orders'?'text-olive font-medium':'text-muted'}"><i data-lucide="package" class="w-4 h-4"></i><span>Orders</span></a>
          <a href="${user ? 'account.html' : 'login.html'}" class="flex flex-col items-center justify-center gap-0.5 ${activePage==='account'?'text-olive font-medium':'text-muted'}"><i data-lucide="user" class="w-4 h-4"></i><span>${user ? 'Account' : 'Login'}</span></a>
        </nav>`;
    }

    // Footer: ZERO links to Admin Panel (100% hidden from users!)
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="border-t border-hairline bg-alabaster mt-16 pb-20 md:pb-0">
          <div class="max-w-[1440px] mx-auto px-5 md:px-10 py-14 grid grid-cols-2 md:grid-cols-4 gap-10 text-[13px]">
            <div class="col-span-2 md:col-span-1">
              <a href="index.html" class="font-display text-xl font-semibold tracking-[-0.04em] text-ink">${st.brandName}</a>
              <p class="text-[11px] uppercase tracking-[0.14em] text-olive mt-0.5">${st.tagline}</p>
              <p class="text-muted mt-3 leading-relaxed max-w-xs">Independent Mumbai streetwear label built on 240–380 GSM heavyweight fabrics for Men, Women & Kids.</p>
              <div class="flex items-center gap-3 mt-4 text-[12px] text-ink/70">
                <a href="index.html#instagram" class="hover:text-olive underline underline-offset-2">Instagram</a>
                <a href="pages.html#contact" class="hover:text-olive underline underline-offset-2">WhatsApp</a>
                <a href="pages.html#contact" class="hover:text-olive underline underline-offset-2">Email</a>
              </div>
            </div>
            <div>
              <p class="text-[11px] uppercase tracking-[0.14em] text-muted mb-3">Shop</p>
              <ul class="space-y-2 text-ink/80">
                <li><a href="shop.html" class="hover:text-olive">Shop All Drop 04</a></li>
                <li><a href="shop.html?gender=Men" class="hover:text-olive">Men Streetwear</a></li>
                <li><a href="shop.html?gender=Women" class="hover:text-olive">Women Streetwear</a></li>
                <li><a href="shop.html?gender=Kids" class="hover:text-olive">Kids Essentials</a></li>
                <li><a href="shop.html?sale=1" class="hover:text-olive text-olive font-medium">Sale & Offers</a></li>
              </ul>
            </div>
            <div>
              <p class="text-[11px] uppercase tracking-[0.14em] text-muted mb-3">Customer Care</p>
              <ul class="space-y-2 text-ink/80">
                <li><a href="orders.html" class="hover:text-olive">My Orders & Tracking</a></li>
                <li><a href="account.html" class="hover:text-olive">My Account & Loyalty</a></li>
                <li><a href="size-guide.html" class="hover:text-olive">Size & Fabric Guide</a></li>
                <li><a href="pages.html#faq" class="hover:text-olive">FAQ</a></li>
                <li><a href="pages.html#contact" class="hover:text-olive">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <p class="text-[11px] uppercase tracking-[0.14em] text-muted mb-3">Policies & Info</p>
              <ul class="space-y-2 text-ink/80">
                <li><a href="pages.html#about" class="hover:text-olive">About Us</a></li>
                <li><a href="pages.html#shipping" class="hover:text-olive">Shipping Policy</a></li>
                <li><a href="pages.html#returns" class="hover:text-olive">Return & Refund Policy</a></li>
                <li><a href="pages.html#privacy" class="hover:text-olive">Privacy Policy</a></li>
                <li><a href="pages.html#terms" class="hover:text-olive">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>
          <div class="border-t border-hairline py-5 px-5 md:px-10 max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-muted">
            <span>© 2026 ${st.brandName} (${st.tagline}). All rights reserved.</span>
            <span>${st.city} · UPI · Cards · Net Banking · COD</span>
          </div>
        </footer>`;
    }

    // Wire header & global keyboard controls
    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => document.getElementById('mobile-menu-overlay').classList.remove('hidden'));
    document.getElementById('mobile-menu-close')?.addEventListener('click', () => document.getElementById('mobile-menu-overlay').classList.add('hidden'));
    document.getElementById('mobile-menu-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'mobile-menu-overlay') e.target.classList.add('hidden'); });
    document.getElementById('bag-open-btn')?.addEventListener('click', () => this.openBagDrawer());
    document.getElementById('bag-close-btn')?.addEventListener('click', () => this.closeBagDrawer());
    document.getElementById('bag-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'bag-overlay') this.closeBagDrawer(); });

    document.getElementById('drawer-promo-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('drawer-promo-input');
      const res = this.applyCouponCode(inp.value);
      this.showToast(res.msg);
      if (res.ok) inp.value = '';
    });

    const sDrawer = document.getElementById('search-drawer');
    const sInput = document.getElementById('global-search-input');
    const sRes = document.getElementById('global-search-results');
    document.getElementById('search-toggle-btn')?.addEventListener('click', () => {
      sDrawer.classList.toggle('hidden');
      if (!sDrawer.classList.contains('hidden')) sInput.focus();
    });
    document.getElementById('search-close-btn')?.addEventListener('click', () => {
      sDrawer.classList.add('hidden'); sInput.value = ''; sRes.classList.add('hidden');
    });
    sInput?.addEventListener('input', () => {
      const q = sInput.value.trim().toLowerCase();
      if (!q) { sRes.classList.add('hidden'); return; }
      const matches = this.getPublishedProducts().filter(p => `${p.name} ${p.color} ${p.gender} ${p.fabric} ${p.category} ${p.brand} ${p.stockAge || ''}`.toLowerCase().includes(q));
      sRes.classList.remove('hidden');
      if (!matches.length) {
        sRes.innerHTML = `<p class="text-[13px] text-muted col-span-full py-2">No pieces matching "${q}".</p>`;
        return;
      }
      sRes.innerHTML = matches.slice(0, 4).map(p => {
        const pr = this.getPricing(p);
        return `
        <a href="product.html?id=${p.id}" class="flex items-center gap-3 p-2 hover:bg-stone transition-colors">
          <img src="${p.image}" alt="${p.name}" class="w-11 h-14 object-cover bg-stone shrink-0" />
          <div>
            <p class="text-[13px] font-medium text-ink">${p.name}</p>
            <p class="text-[12px] text-muted">${p.gender} · ${this.formatINR(pr.finalPrice)} ${pr.oldPrice ? `<span class="line-through ml-1">${this.formatINR(pr.oldPrice)}</span>` : ''}</p>
          </div>
        </a>`;
      }).join('');
    });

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

    // Global Keyboard Controls: ESC closes drawers/modals | Hidden Shortcut Ctrl+Shift+A opens Admin Login!
    if (!window._dcKeyBound) {
      window._dcKeyBound = true;
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeBagDrawer();
          this.closeQuickView();
          document.getElementById('mobile-menu-overlay')?.classList.add('hidden');
          document.getElementById('search-drawer')?.classList.add('hidden');
        }
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
          e.preventDefault();
          window.location.href = 'admin-login.html';
        }
      });
    }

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
