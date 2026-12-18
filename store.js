(() => {
  const PRODUCTS = [
    {
      slug: "glp1-weekly-care",
      name: "GLP-1 Weekly Care",
      badge: "Rx",
      badgeClass: "product-badge--rx",
      category: "Weight Management",
      meta: "Weight Management · Free 2-day shipping",
      shortDesc:
        "Once-weekly clinician-prescribed metabolic therapy with ongoing virtual check-ins.",
      longDesc:
        "Clinician-prescribed once-weekly GLP-1 treatment designed to regulate appetite signaling, slow gastric emptying, and support steady, sustainable metabolic weight loss under ongoing physician supervision.",
      image: "assets/product-glp1.jpg",
      price: 149,
      unit: "/mo",
      requiresQuiz: true,
      rating: "4.9",
      reviewCount: "4,820",
      plans: [
        { id: "monthly", label: "Monthly Plan", price: 149, note: "Billed every 4 weeks" },
        { id: "quarterly", label: "3-Month Supply (Save 15%)", price: 379, note: "$126/mo · Best value" },
      ],
      highlights: [
        "Board-certified clinician intake & personalized titration plan",
        "Pre-filled weekly injector pen & temperature-controlled 2-day shipping",
        "Unlimited messaging with your Leanora medical team",
        "App-based nutrition, protein, and hydration tracking included",
      ],
      safetyNote:
        "Prescription GLP-1 medications require clinical eligibility review. Not recommended for individuals with a personal or family history of medullary thyroid carcinoma (MTC) or MEN 2.",
    },
    {
      slug: "metabolic-balance",
      name: "Metabolic Balance",
      badge: "Rx",
      badgeClass: "product-badge--rx",
      category: "Daily Oral",
      meta: "Daily Oral · Doctor consultation included",
      shortDesc:
        "Daily prescription capsule support designed to curb cravings and steady energy.",
      longDesc:
        "Needle-free daily oral prescription capsules formulated to support insulin sensitivity, reduce late-night cravings, and stabilize daytime energy—paired with Leanora’s Core habit coaching.",
      image: "assets/product-metabolic.jpg",
      price: 79,
      unit: "/mo",
      requiresQuiz: true,
      rating: "4.8",
      reviewCount: "3,140",
      plans: [
        { id: "monthly", label: "Monthly Bottle (60 Capsules)", price: 79, note: "Billed monthly" },
        { id: "quarterly", label: "3-Month Supply (Save 15%)", price: 201, note: "$67/mo · Free shipping" },
      ],
      highlights: [
        "100% oral capsule regimen—no injections required",
        "Physician evaluation and customized dosing schedule",
        "Pairs seamlessly with Leanora Core nutrition coaching",
        "Discreet 2-day delivery directly from licensed US pharmacies",
      ],
      safetyNote:
        "Requires brief online physician screening. Inform your Leanora clinician about current blood sugar or blood pressure medications.",
    },
    {
      slug: "biomarker-lab-kit",
      name: "Biomarker Lab Kit",
      badge: "Lab Kit",
      badgeClass: "product-badge--kit",
      category: "At-Home Diagnostics",
      meta: "At-Home Diagnostics · CLIA lab review",
      shortDesc:
        "Comprehensive at-home blood panel analyzing 45+ metabolic & heart markers.",
      longDesc:
        "Measure what matters without waiting rooms. Collect a quick sample at home, mail it with prepaid express shipping to a CLIA-certified lab, and receive a full physician-annotated breakdown of 45+ key biomarkers.",
      image: "assets/product-bloodkit.jpg",
      price: 99,
      unit: "/kit",
      requiresQuiz: false,
      rating: "4.9",
      reviewCount: "2,980",
      plans: [
        { id: "single", label: "Single Comprehensive Kit", price: 99, note: "One-time purchase" },
        { id: "biannual", label: "2-Kit Tracking Bundle (Save 15%)", price: 168, note: "Baseline + 6-month retest" },
      ],
      highlights: [
        "Tests HbA1c, fasting insulin, ApoB, lipid panel, thyroid & vitamin D",
        "Prepaid 2-day return mailer to CLIA-certified lab",
        "Plain-language physician video & written action plan",
        "HSA / FSA eligible diagnostic testing",
      ],
      safetyNote:
        "Designed for preventive metabolic insight and wellness tracking. Share critical lab flags directly with your Leanora or primary physician.",
    },
    {
      slug: "scalp-density-serum",
      name: "Scalp Density Serum",
      badge: "Rx",
      badgeClass: "product-badge--rx",
      category: "Hair Restoration",
      meta: "Hair Restoration · Dermatologist-backed",
      shortDesc:
        "Targeted clinical dropper formula crafted to promote thicker, fuller hair growth.",
      longDesc:
        "Dermatologist-compounded topical serum combining clinically studied follicle stimulants in a fast-drying, non-greasy base to reduce shedding and visibly thicken hair density over 12–16 weeks.",
      image: "assets/product-hairserum.jpg",
      price: 59,
      unit: "/mo",
      requiresQuiz: true,
      rating: "4.8",
      reviewCount: "1,890",
      plans: [
        { id: "monthly", label: "50 mL Monthly Dropper", price: 59, note: "30-day supply" },
        { id: "quarterly", label: "3-Month Regimen (Save 15%)", price: 150, note: "$50/mo · Recommended" },
      ],
      highlights: [
        "Reviewed by board-certified dermatology clinicians",
        "Lightweight, residue-free precision dropper application",
        "Targets shedding and supports fuller hairline density",
        "Free refills and progress photo check-ins",
      ],
      safetyNote:
        "Topical prescription product reviewed during your online intake. Avoid use if pregnant or nursing.",
    },
    {
      slug: "restorative-sleep-drops",
      name: "Restorative Sleep Drops",
      badge: "Wellness",
      badgeClass: "product-badge--wellness",
      category: "Sleep & Calm",
      meta: "Sleep & Calm · Pharmacist formulated",
      shortDesc:
        "Fast-absorbing nighttime botanical drops to help calm your mind and deepen rest.",
      longDesc:
        "Pharmacist-formulated sublingual botanical blend crafted with L-theanine, magnesium glycinate, and gentle calming extracts to quiet racing evening thoughts without next-day grogginess.",
      image: "assets/product-sleepdrops.jpg",
      price: 49,
      unit: "/mo",
      requiresQuiz: false,
      rating: "4.9",
      reviewCount: "1,370",
      plans: [
        { id: "monthly", label: "50 mL Nighttime Bottle", price: 49, note: "30 nightly servings" },
        { id: "quarterly", label: "3-Month Calm Bundle (Save 15%)", price: 125, note: "$41.60/mo" },
      ],
      highlights: [
        "Non-habit-forming, melatonin-light calming formulation",
        "Fast-absorbing dropper format for quick evening wind-down",
        "Third-party purity and potency lab tested",
        "Zero morning grogginess or heavy sedative feel",
      ],
      safetyNote:
        "Dietary sleep support supplement. Consult your clinician before combining with prescription sedatives.",
    },
  ];

  const BLOG_POSTS = [
    {
      slug: "glp1-metabolic-science-explained",
      category: "Metabolic Science",
      title: "How GLP-1 Care Resets Appetite & Metabolic Signaling",
      excerpt:
        "Why sustainable weight care is driven by biology—not willpower—and how weekly clinician-guided protocols protect lean muscle.",
      image: "assets/product-glp1.jpg",
      author: "Dr. Elena Ashton, MD",
      role: "Chief Medical Advisor · Endocrinology",
      date: "Dec 10, 2026",
      readTime: "5 min read",
      recommendedProduct: "glp1-weekly-care",
      sections: [
        {
          heading: "Beyond Calories: The Hormonal Hunger Loop",
          body: "For decades, traditional weight-loss advice focused exclusively on calorie restriction. Yet when calorie intake drops sharply, gut-brain hormones like ghrelin surge while satiety signals drop—triggering strong biological rebound cravings.",
        },
        {
          heading: "What GLP-1 Receptor Agonists Actually Do",
          body: "GLP-1 medications mimic an endogenous gut hormone released naturally after meals. They communicate directly with appetite centers in the hypothalamus, slow gastric emptying so meals feel satisfying longer, and smooth post-meal glucose spikes.",
        },
        {
          heading: "Protecting Lean Muscle & Long-Term Results",
          body: "At Leanora, clinicians pair gradual dose titration with protein targets (0.7–1.0g per pound of goal body weight), resistance habits, and periodic biomarker screening so weight loss comes predominantly from fat mass rather than lean muscle.",
        },
      ],
    },
    {
      slug: "five-blood-biomarkers-beyond-bmi",
      category: "Lab Diagnostics",
      title: "5 Blood Biomarkers That Matter More Than the Scale Alone",
      excerpt:
        "From ApoB to fasting insulin and hs-CRP, discover the key blood markers Leanora doctors evaluate to catch silent metabolic shifts early.",
      image: "assets/video-lab-thumb.jpg",
      author: "Dr. Marcus Brooks, PhD",
      role: "Director of Clinical Biomarkers",
      date: "Dec 04, 2026",
      readTime: "6 min read",
      recommendedProduct: "biomarker-lab-kit",
      sections: [
        {
          heading: "Why Standard Annual Panels Miss Early Metabolic Drift",
          body: "A routine physical often checks basic fasting glucose and total cholesterol—markers that can stay deceptively normal for years even while insulin resistance or arterial particle burden quietly rises.",
        },
        {
          heading: "1. Fasting Insulin & HOMA-IR vs. Glucose Alone",
          body: "Fasting insulin often begins climbing 5 to 10 years before HbA1c crosses the pre-diabetic threshold. Measuring both together gives your clinician an early window to personalize nutrition, movement, or oral metabolic care.",
        },
        {
          heading: "2. ApoB, Thyroid Function & hs-CRP",
          body: "Apolipoprotein B counts the exact number of atherogenic particles circulating in your bloodstream, while thyroid markers (TSH, Free T3/T4) and hs-CRP reveal energy metabolism and low-grade systemic inflammation.",
        },
      ],
    },
    {
      slug: "sleep-cortisol-and-metabolic-recovery",
      category: "Sleep & Recovery",
      title: "Why Poor Sleep Spikes Cravings—and How to Reset Cortisol",
      excerpt:
        "Even two nights of fragmented sleep alter leptin and cortisol rhythms. Here is the clinical evening protocol our physicians recommend.",
      image: "assets/member-4.jpg",
      author: "Dr. Claire Vance, NP",
      role: "Lifestyle & Sleep Medicine Lead",
      date: "Nov 26, 2026",
      readTime: "4 min read",
      recommendedProduct: "restorative-sleep-drops",
      sections: [
        {
          heading: "The 24-Hour Link Between Sleep Debt and Appetite",
          body: "Clinical sleep studies show that sleeping under 6 hours elevates evening cortisol and reduces leptin (your fullness hormone) by nearly 18% the very next day—making late-night high-sugar cravings far harder to resist.",
        },
        {
          heading: "Building a Low-Friction Wind-Down Window",
          body: "Start dimming overhead blue-rich lighting 60 minutes before bed, keep your bedroom cool (65–67°F), and avoid heavy meals within 2.5 hours of sleep so nighttime heart rate drops cleanly into restorative slow-wave stages.",
        },
        {
          heading: "Targeted Botanical & Mineral Support",
          body: "Non-sedating nutrients such as L-theanine and magnesium glycinate—featured in Leanora’s Restorative Sleep Drops—calm sympathetic nervous system activity without causing grogginess the following morning.",
        },
      ],
    },
  ];

  const KEYS = {
    CART: "leanora_cart_v1",
    QUIZ: "leanora_quiz_v1",
    ORDER: "leanora_order_v1",
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable
    }
  }

  function getProductBySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  }

  function getBlogBySlug(slug) {
    return BLOG_POSTS.find((b) => b.slug === slug) || BLOG_POSTS[0];
  }

  function getCart() {
    const items = readJson(KEYS.CART, []);
    return Array.isArray(items) ? items : [];
  }

  function saveCart(items) {
    writeJson(KEYS.CART, items);
    updateHeaderCartBadge();
  }

  function addToCart({ slug, planId, quantity = 1 }) {
    const product = getProductBySlug(slug);
    const plan = product.plans.find((pl) => pl.id === planId) || product.plans[0];
    const cart = getCart();
    const existing = cart.find((item) => item.slug === product.slug && item.planId === plan.id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        slug: product.slug,
        name: product.name,
        image: product.image,
        badge: product.badge,
        requiresQuiz: product.requiresQuiz,
        planId: plan.id,
        planLabel: plan.label,
        unitPrice: plan.price,
        quantity,
      });
    }

    saveCart(cart);
    return cart;
  }

  function updateCartItemQty(slug, planId, delta) {
    const cart = getCart()
      .map((item) => {
        if (item.slug === slug && item.planId === planId) {
          return { ...item, quantity: item.quantity + delta };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    saveCart(cart);
    return cart;
  }

  function removeCartItem(slug, planId) {
    const cart = getCart().filter((item) => !(item.slug === slug && item.planId === planId));
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + (item.quantity || 1), 0);
  }

  function getQuizResult() {
    return readJson(KEYS.QUIZ, null);
  }

  function saveQuizResult(result) {
    writeJson(KEYS.QUIZ, result);
  }

  function isProductEligible(slug) {
    const product = getProductBySlug(slug);
    if (!product.requiresQuiz) return true;
    const quiz = getQuizResult();
    return Boolean(quiz && quiz.eligible);
  }

  function getLastOrder() {
    return readJson(KEYS.ORDER, null);
  }

  function saveOrder(order) {
    writeJson(KEYS.ORDER, order);
  }

  function formatCurrency(amount) {
    return `$${Number(amount).toLocaleString("en-US", {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  }

  function updateHeaderCartBadge() {
    const badges = document.querySelectorAll("[data-cart-count]");
    const count = getCartCount();
    badges.forEach((badge) => {
      badge.textContent = String(count);
      badge.hidden = count === 0;
    });
  }

  window.LeanoraStore = {
    PRODUCTS,
    BLOG_POSTS,
    getProductBySlug,
    getBlogBySlug,
    getCart,
    addToCart,
    updateCartItemQty,
    removeCartItem,
    clearCart,
    getCartCount,
    getQuizResult,
    saveQuizResult,
    isProductEligible,
    getLastOrder,
    saveOrder,
    formatCurrency,
    updateHeaderCartBadge,
  };

  document.addEventListener("DOMContentLoaded", updateHeaderCartBadge);
})();
