(() => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const allNavLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  }

  function syncActiveLink(targetHref) {
    allNavLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === targetHref);
    });
  }

  function updateHeaderScrollState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!currentlyOpen);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) {
        setDrawerOpen(false);
      }
    });
  }

  allNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (href) {
        syncActiveLink(href);
      }
      if (link.classList.contains("mobile-nav-link")) {
        setDrawerOpen(false);
      }
    });
  });

  window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
  updateHeaderScrollState();

  /* Vertical Member Slider Controls */
  const heroSlider = document.getElementById("hero-vertical-slider");
  const sliderToggle = document.getElementById("slider-toggle");

  if (heroSlider && sliderToggle) {
    sliderToggle.addEventListener("click", () => {
      const isPaused = heroSlider.classList.toggle("is-paused");
      sliderToggle.setAttribute("aria-pressed", String(isPaused));
      sliderToggle.setAttribute(
        "aria-label",
        isPaused ? "Play vertical slider" : "Pause vertical slider"
      );
    });
  }

  /* Stats Banner Count-Up Animation */
  const statValues = document.querySelectorAll(".stat-value[data-target]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateStatValue(el) {
    const target = Number(el.dataset.target);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (target * eased).toFixed(decimals);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  if (statValues.length > 0 && !prefersReducedMotion && "IntersectionObserver" in window) {
    const statsSection = document.querySelector(".stats-banner-section");
    let hasAnimated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            statValues.forEach(animateStatValue);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    if (statsSection) {
      observer.observe(statsSection);
    }
  }

  /* Interactive Screening Video Modal */
  const videoModal = document.getElementById("video-modal");
  const videoBackdrop = document.getElementById("video-modal-backdrop");
  const videoCloseBtn = document.getElementById("video-modal-close");
  const videoOpenBtn = document.getElementById("video-open-btn");
  const bgVideo = document.getElementById("screening-bg-video");
  const modalVideo = document.getElementById("screening-modal-video");
  const playToggle = document.getElementById("video-play-toggle");
  const scrubber = document.getElementById("video-scrubber");
  const timeDisplay = document.getElementById("video-time");
  const chapterPill = document.getElementById("video-chapter-pill");
  const captionEl = document.getElementById("video-caption");

  if (bgVideo && prefersReducedMotion) {
    bgVideo.pause();
  }

  if (videoModal && modalVideo && playToggle && scrubber && timeDisplay) {
    const CHAPTERS = [
      {
        start: 0,
        end: 2.8,
        label: "Leanora Diagnostics · Sample Collection",
        caption: "Order your at-home Leanora kit with free 2-day delivery.",
      },
      {
        start: 2.8,
        end: 5.5,
        label: "Leanora Diagnostics · Lab Analysis",
        caption: "CLIA-certified labs analyze 45+ key metabolic and blood biomarkers.",
      },
      {
        start: 5.5,
        end: 9,
        label: "Leanora Diagnostics · Clinician Review",
        caption: "A Leanora doctor reviews your results and personalizes your care plan.",
      },
    ];

    let lastOpener = null;

    function formatSec(sec) {
      const safe = Number.isFinite(sec) ? Math.floor(sec) : 0;
      const mins = Math.floor(safe / 60);
      const rem = safe % 60;
      return `${mins}:${String(rem).padStart(2, "0")}`;
    }

    function syncPlayerUI() {
      const duration = modalVideo.duration || 8;
      const current = modalVideo.currentTime || 0;
      scrubber.value = String((current / duration) * 100);
      timeDisplay.textContent = `${formatSec(current)} / ${formatSec(duration)}`;

      const chapter =
        CHAPTERS.find((c) => current >= c.start && current < c.end) ||
        CHAPTERS[CHAPTERS.length - 1];
      if (chapterPill) chapterPill.textContent = chapter.label;
      if (captionEl) captionEl.textContent = chapter.caption;

      const playing = !modalVideo.paused;
      playToggle.textContent = playing ? "Pause" : "Play";
      playToggle.setAttribute("aria-label", playing ? "Pause video" : "Play video");
    }

    function openVideoModal(opener) {
      lastOpener = opener;
      videoModal.hidden = false;
      document.body.style.overflow = "hidden";
      modalVideo.currentTime = 0;
      modalVideo.play().catch(() => {});
      syncPlayerUI();
      if (videoCloseBtn) videoCloseBtn.focus();
    }

    function closeVideoModal() {
      modalVideo.pause();
      videoModal.hidden = true;
      document.body.style.overflow = "";
      if (lastOpener) lastOpener.focus();
    }

    if (videoOpenBtn) {
      videoOpenBtn.addEventListener("click", () => openVideoModal(videoOpenBtn));
    }
    if (videoCloseBtn) videoCloseBtn.addEventListener("click", closeVideoModal);
    if (videoBackdrop) videoBackdrop.addEventListener("click", closeVideoModal);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !videoModal.hidden) {
        closeVideoModal();
      }
    });

    playToggle.addEventListener("click", () => {
      if (modalVideo.paused) {
        modalVideo.play().catch(() => {});
      } else {
        modalVideo.pause();
      }
      syncPlayerUI();
    });

    scrubber.addEventListener("input", () => {
      const duration = modalVideo.duration || 8;
      modalVideo.currentTime = (Number(scrubber.value) / 100) * duration;
      syncPlayerUI();
    });

    modalVideo.addEventListener("timeupdate", syncPlayerUI);
    modalVideo.addEventListener("play", syncPlayerUI);
    modalVideo.addEventListener("pause", syncPlayerUI);
    modalVideo.addEventListener("loadedmetadata", syncPlayerUI);
  }

  /* 5-Product Telehealth Slider (4.5 Cards on Desktop) */
  const productsViewport = document.getElementById("products-slider-viewport");
  const productsTrack = document.getElementById("products-track");
  const productsPrev = document.getElementById("products-prev");
  const productsNext = document.getElementById("products-next");
  const productsProgressFill = document.getElementById("products-progress-fill");
  const productsCountLabel = document.getElementById("products-count-label");

  if (productsViewport && productsTrack && productsPrev && productsNext) {
    function getStepSize() {
      const firstCard = productsTrack.querySelector(".product-card");
      if (!firstCard) return 300;
      const styles = window.getComputedStyle(productsTrack);
      const gap = parseFloat(styles.columnGap || styles.gap || "20");
      return firstCard.getBoundingClientRect().width + gap;
    }

    function syncSliderControls() {
      const maxScroll = Math.max(0, productsViewport.scrollWidth - productsViewport.clientWidth);
      const scrollLeft = productsViewport.scrollLeft;
      productsPrev.disabled = scrollLeft <= 2;
      productsNext.disabled = scrollLeft >= maxScroll - 2;

      if (productsProgressFill) {
        const ratio =
          productsViewport.scrollWidth > 0
            ? (scrollLeft + productsViewport.clientWidth) / productsViewport.scrollWidth
            : 1;
        productsProgressFill.style.width = `${Math.min(100, Math.max(20, ratio * 100)).toFixed(1)}%`;
      }

      if (productsCountLabel) {
        const visibleRatio =
          window.innerWidth > 1024 ? "4.5" : window.innerWidth > 640 ? "2.5" : "1.25";
        productsCountLabel.textContent = `Showing ${visibleRatio} of 5 products`;
      }
    }

    productsPrev.addEventListener("click", () => {
      productsViewport.scrollBy({ left: -getStepSize(), behavior: "smooth" });
    });

    productsNext.addEventListener("click", () => {
      productsViewport.scrollBy({ left: getStepSize(), behavior: "smooth" });
    });

    productsViewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        productsViewport.scrollBy({ left: getStepSize(), behavior: "smooth" });
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        productsViewport.scrollBy({ left: -getStepSize(), behavior: "smooth" });
      }
    });

    // Pointer drag scrolling on desktop
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    productsViewport.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button, a")) return;
      isPointerDown = true;
      startX = event.clientX;
      startScrollLeft = productsViewport.scrollLeft;
      productsViewport.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (event) => {
      if (!isPointerDown) return;
      const delta = event.clientX - startX;
      productsViewport.scrollLeft = startScrollLeft - delta;
    });

    window.addEventListener("pointerup", () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      productsViewport.classList.remove("is-dragging");
    });

    productsViewport.addEventListener("scroll", syncSliderControls, { passive: true });
    window.addEventListener("resize", syncSliderControls);
    syncSliderControls();
  }

  /* Interactive Clinical BMI Calculator */
  const bmiSection = document.getElementById("bmi-calculator");
  if (bmiSection) {
    const unitUsBtn = document.getElementById("bmi-unit-us");
    const unitMetricBtn = document.getElementById("bmi-unit-metric");
    const heightUsGroup = document.getElementById("bmi-height-us-inputs");
    const heightMetricGroup = document.getElementById("bmi-height-metric-inputs");

    const heightFtInput = document.getElementById("bmi-height-ft");
    const heightInInput = document.getElementById("bmi-height-in");
    const heightCmInput = document.getElementById("bmi-height-cm");
    const heightSlider = document.getElementById("bmi-height-slider");

    const weightInput = document.getElementById("bmi-weight-input");
    const weightUnitLabel = document.getElementById("bmi-weight-unit");
    const weightSlider = document.getElementById("bmi-weight-slider");

    const factorChips = bmiSection.querySelectorAll(".bmi-chip");
    const bmiScoreEl = document.getElementById("bmi-score");
    const categoryPillEl = document.getElementById("bmi-category-pill");
    const healthyRangeEl = document.getElementById("bmi-healthy-range");
    const weightDeltaEl = document.getElementById("bmi-weight-delta");
    const scaleItems = bmiSection.querySelectorAll(".bmi-scale-item");
    const gaugeDot = document.getElementById("bmi-gauge-dot");
    const gaugeHalo = document.getElementById("bmi-gauge-halo");

    const guidanceTagEl = document.getElementById("bmi-guidance-tag");
    const guidanceTitleEl = document.getElementById("bmi-guidance-title");
    const guidanceCopyEl = document.getElementById("bmi-guidance-copy");
    const guidanceCtaEl = document.getElementById("bmi-guidance-cta");

    let currentUnit = "us";
    let heightInches = 67;
    let weightLbs = 182;

    function clamp(val, min, max) {
      return Math.min(Math.max(val, min), max);
    }

    function syncInputControls() {
      if (currentUnit === "us") {
        heightUsGroup.hidden = false;
        heightMetricGroup.hidden = true;
        heightSlider.min = "48";
        heightSlider.max = "88";
        heightSlider.value = String(Math.round(heightInches));

        const totalRounded = Math.round(heightInches);
        heightFtInput.value = String(Math.floor(totalRounded / 12));
        heightInInput.value = String(totalRounded % 12);

        weightSlider.min = "80";
        weightSlider.max = "400";
        const lbsRounded = Math.round(weightLbs);
        weightSlider.value = String(clamp(lbsRounded, 80, 400));
        weightInput.min = "80";
        weightInput.max = "400";
        weightInput.value = String(lbsRounded);
        weightUnitLabel.textContent = "lbs";
      } else {
        heightUsGroup.hidden = true;
        heightMetricGroup.hidden = false;
        const cm = Math.round(heightInches * 2.54);
        heightSlider.min = "120";
        heightSlider.max = "225";
        heightSlider.value = String(clamp(cm, 120, 225));
        heightCmInput.value = String(cm);

        const kg = Math.round(weightLbs * 0.45359237);
        weightSlider.min = "36";
        weightSlider.max = "182";
        weightSlider.value = String(clamp(kg, 36, 182));
        weightInput.min = "36";
        weightInput.max = "182";
        weightInput.value = String(kg);
        weightUnitLabel.textContent = "kg";
      }
    }

    function getClassification(bmi) {
      if (bmi < 18.5) return { key: "underweight", label: "Underweight" };
      if (bmi < 25) return { key: "healthy", label: "Healthy Weight" };
      if (bmi < 30) return { key: "overweight", label: "Overweight" };
      return { key: "obesity", label: "Elevated BMI" };
    }

    function getClinicalRecommendation(bmi, factorCount) {
      if (bmi >= 30 || (bmi >= 27 && factorCount > 0)) {
        return {
          tag: "Likely Clinically Eligible · Rx Weight Care",
          title: "GLP-1 Weekly Care + Doctor Check-Ins",
          copy:
            bmi >= 30
              ? "A BMI of 30+ typically qualifies for physician-prescribed GLP-1 therapy paired with personalized Leanora coaching and lab tracking."
              : "With a BMI of 27+ and a weight-related health factor, you may qualify for Leanora’s physician-prescribed GLP-1 Care program.",
          ctaText: "Start Eligibility Quiz →",
          href: "quiz.html?product=glp1-weekly-care",
        };
      }
      if (bmi >= 25) {
        return {
          tag: "Recommended Pathway · Metabolic Care",
          title: "Metabolic Balance + Biomarker Lab Kit",
          copy:
            "Your BMI falls in the overweight range. Pair daily clinician-guided metabolic capsules with at-home blood screening—or select a health factor to evaluate GLP-1 eligibility.",
          ctaText: "Explore Metabolic Balance →",
          href: "pdp.html?product=metabolic-balance",
        };
      }
      if (bmi >= 18.5) {
        return {
          tag: "Optimal Range · Preventive Care",
          title: "Biomarker Lab Kit + Longevity Support",
          copy:
            "Your BMI is within the healthy reference range. Maintain long-term metabolic vitality with comprehensive 45+ marker blood screening and restorative wellness.",
          ctaText: "Explore Biomarker Lab Kit →",
          href: "pdp.html?product=biomarker-lab-kit",
        };
      }
      return {
        tag: "Care Support · Nutrition Consult",
        title: "1-on-1 Clinician Nutrition Evaluation",
        copy:
          "Your BMI is below 18.5. Connect with a board-certified Leanora clinician and test key nutritional biomarkers for a tailored restorative plan.",
        ctaText: "Start Care Quiz →",
        href: "quiz.html?product=biomarker-lab-kit",
      };
    }

    function renderBmiAssessment() {
      const heightMeters = heightInches * 0.0254;
      const weightKg = weightLbs * 0.45359237;
      const bmi = weightKg / (heightMeters * heightMeters);
      const bmiFormatted = bmi.toFixed(1);

      if (bmiScoreEl) bmiScoreEl.textContent = bmiFormatted;

      const classification = getClassification(bmi);
      if (categoryPillEl) {
        categoryPillEl.textContent = classification.label;
        categoryPillEl.setAttribute("data-status", classification.key);
      }

      scaleItems.forEach((item) => {
        item.classList.toggle("is-active", item.dataset.bracket === classification.key);
      });

      // Map BMI [14 .. 42] onto semicircle [180deg .. 0deg]
      const normalized = clamp((bmi - 14) / 28, 0, 1);
      const angle = Math.PI * (1 - normalized);
      const cx = (160 + 120 * Math.cos(angle)).toFixed(1);
      const cy = (160 - 120 * Math.sin(angle)).toFixed(1);
      if (gaugeDot) {
        gaugeDot.setAttribute("cx", cx);
        gaugeDot.setAttribute("cy", cy);
      }
      if (gaugeHalo) {
        gaugeHalo.setAttribute("cx", cx);
        gaugeHalo.setAttribute("cy", cy);
      }

      // Healthy weight range (BMI 18.5 - 24.9) in active unit
      const minKg = 18.5 * heightMeters * heightMeters;
      const maxKg = 24.9 * heightMeters * heightMeters;

      if (currentUnit === "us") {
        const minLbs = Math.round(minKg / 0.45359237);
        const maxLbs = Math.round(maxKg / 0.45359237);
        if (healthyRangeEl) healthyRangeEl.textContent = `${minLbs} – ${maxLbs} lbs`;

        if (weightDeltaEl) {
          if (weightLbs > maxLbs) {
            weightDeltaEl.textContent = `${Math.round(weightLbs - maxLbs)} lbs above`;
          } else if (weightLbs < minLbs) {
            weightDeltaEl.textContent = `${Math.round(minLbs - weightLbs)} lbs below`;
          } else {
            weightDeltaEl.textContent = "In healthy range";
          }
        }
      } else {
        const minKgStr = minKg.toFixed(1);
        const maxKgStr = maxKg.toFixed(1);
        if (healthyRangeEl) healthyRangeEl.textContent = `${minKgStr} – ${maxKgStr} kg`;

        if (weightDeltaEl) {
          if (weightKg > maxKg) {
            weightDeltaEl.textContent = `${(weightKg - maxKg).toFixed(1)} kg above`;
          } else if (weightKg < minKg) {
            weightDeltaEl.textContent = `${(minKg - weightKg).toFixed(1)} kg below`;
          } else {
            weightDeltaEl.textContent = "In healthy range";
          }
        }
      }

      const activeFactors = Array.from(factorChips).filter((chip) =>
        chip.classList.contains("is-active")
      ).length;
      const guidance = getClinicalRecommendation(bmi, activeFactors);
      if (guidanceTagEl) guidanceTagEl.textContent = guidance.tag;
      if (guidanceTitleEl) guidanceTitleEl.textContent = guidance.title;
      if (guidanceCopyEl) guidanceCopyEl.textContent = guidance.copy;
      if (guidanceCtaEl) {
        guidanceCtaEl.textContent = guidance.ctaText;
        guidanceCtaEl.setAttribute("href", guidance.href);
      }
    }

    function setUnit(nextUnit) {
      if (currentUnit === nextUnit) return;
      currentUnit = nextUnit;
      const isUs = nextUnit === "us";
      unitUsBtn.classList.toggle("is-active", isUs);
      unitUsBtn.setAttribute("aria-pressed", String(isUs));
      unitMetricBtn.classList.toggle("is-active", !isUs);
      unitMetricBtn.setAttribute("aria-pressed", String(!isUs));
      syncInputControls();
      renderBmiAssessment();
    }

    unitUsBtn.addEventListener("click", () => setUnit("us"));
    unitMetricBtn.addEventListener("click", () => setUnit("metric"));

    heightSlider.addEventListener("input", () => {
      const val = Number(heightSlider.value);
      heightInches = currentUnit === "us" ? val : val / 2.54;
      syncInputControls();
      renderBmiAssessment();
    });

    function handleUsHeightInput() {
      const ft = clamp(Number(heightFtInput.value) || 4, 4, 7);
      const inches = clamp(Number(heightInInput.value) || 0, 0, 11);
      heightInches = clamp(ft * 12 + inches, 48, 88);
      heightSlider.value = String(Math.round(heightInches));
      renderBmiAssessment();
    }

    heightFtInput.addEventListener("input", handleUsHeightInput);
    heightInInput.addEventListener("input", handleUsHeightInput);

    heightCmInput.addEventListener("input", () => {
      const cm = clamp(Number(heightCmInput.value) || 120, 120, 225);
      heightInches = cm / 2.54;
      heightSlider.value = String(Math.round(cm));
      renderBmiAssessment();
    });

    weightSlider.addEventListener("input", () => {
      const val = Number(weightSlider.value);
      weightLbs = currentUnit === "us" ? val : val / 0.45359237;
      weightInput.value = String(Math.round(val));
      renderBmiAssessment();
    });

    weightInput.addEventListener("input", () => {
      const minVal = currentUnit === "us" ? 80 : 36;
      const maxVal = currentUnit === "us" ? 400 : 182;
      const raw = clamp(Number(weightInput.value) || minVal, minVal, maxVal);
      weightLbs = currentUnit === "us" ? raw : raw / 0.45359237;
      weightSlider.value = String(Math.round(raw));
      renderBmiAssessment();
    });

    factorChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const active = chip.classList.toggle("is-active");
        chip.setAttribute("aria-pressed", String(active));
        renderBmiAssessment();
      });
    });

    syncInputControls();
    renderBmiAssessment();
  }

  /* Patient Reviews Category Filter */
  const reviewFilterBtns = document.querySelectorAll(".review-filter-btn");
  const reviewCards = document.querySelectorAll(".review-card");

  if (reviewFilterBtns.length > 0 && reviewCards.length > 0) {
    reviewFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";

        reviewFilterBtns.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });

        reviewCards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.hidden = !matches;
        });
      });
    });
  }

  /* Newsletter Subscription Form & Topic Toggles */
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterStatus = document.getElementById("newsletter-status");
  const topicButtons = document.querySelectorAll(".newsletter-topic-btn");

  topicButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const active = btn.classList.toggle("is-active");
      btn.setAttribute("aria-pressed", String(active));
    });
  });

  if (newsletterForm && newsletterEmail && newsletterStatus) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      newsletterStatus.classList.remove("is-success", "is-error");

      if (!isValidEmail) {
        newsletterStatus.classList.add("is-error");
        newsletterStatus.textContent = "Please enter a valid email address to subscribe.";
        newsletterEmail.focus();
        return;
      }

      const selectedTopics = Array.from(topicButtons)
        .filter((btn) => btn.classList.contains("is-active"))
        .map((btn) => btn.textContent.trim());

      const topicNote =
        selectedTopics.length > 0 ? ` (${selectedTopics.join(", ")})` : "";
      newsletterStatus.classList.add("is-success");
      newsletterStatus.textContent = `Subscribed ${email}${topicNote}! Look out for Leanora’s next Weekly Health Brief.`;
      newsletterEmail.value = "";
    });
  }

  /* Accessible FAQ Accordion */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";

      faqItems.forEach((otherItem) => {
        const otherTrigger = otherItem.querySelector(".faq-trigger");
        const otherPanel = otherItem.querySelector(".faq-panel");
        if (!otherTrigger || !otherPanel) return;
        const openThis = otherItem === item && willOpen;
        otherItem.classList.toggle("is-open", openThis);
        otherTrigger.setAttribute("aria-expanded", String(openThis));
        otherPanel.hidden = !openThis;
      });
    });
  });

  /* Rich Directional Scroll-Reveal Engine Across All Sections */
  const revealSpecs = [
    [".hero-title", "left", 0],
    [".care-card--light", "left", 110],
    [".care-card--dark", "left", 210],
    [".hero-slider-column", "right", 140],
    [".stat-item", "up", 0, 90],
    [".as-seen-container", "fade", 0],
    [".video-feature-title", "left", 0],
    [".video-feature-side", "right", 130],
    [".bmi-inputs-panel", "left", 0],
    [".bmi-result-panel", "right", 140],
    [".products-header-copy", "left", 0],
    [".products-nav", "right", 90],
    [".product-card", "up", 40, 85],
    [".standard-header", "up", 0],
    [".bento-col:nth-child(1)", "left", 40],
    [".bento-col:nth-child(2)", "up", 120],
    [".bento-col:nth-child(3)", "up", 200],
    [".bento-col:nth-child(4)", "right", 260],
    [".reviews-header-copy", "left", 0],
    [".reviews-rating-box", "right", 110],
    [".reviews-filters", "up", 80],
    [".review-card", "zoom", 40, 75],
    [".brand-slider-marquee", "fade", 0],
    [".blog-header-copy", "left", 0],
    [".blog-header .btn", "right", 90],
    [".blog-card", "up", 40, 110],
    [".faq-intro-col", "left", 0],
    [".faq-item", "right", 40, 80],
    [".newsletter-media-side", "left", 0],
    [".newsletter-content-side", "right", 120],
    [".footer-brand-col", "left", 0],
    [".footer-links-grid", "right", 120],
    [".footer-mega-brand", "zoom", 80],
    [".quiz-shell, .pdp-gallery, .article-header, .confirm-hero", "left", 0],
    [".pdp-info-card, .summary-card, .article-hero-media, .timeline-step", "right", 80, 75],
  ];

  const revealTargets = [];
  revealSpecs.forEach(([selector, direction, baseDelay = 0, stagger = 0]) => {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((node, index) => {
      if (node.hasAttribute("data-reveal")) return;
      node.setAttribute("data-reveal", direction);
      node.style.setProperty("--reveal-delay", `${baseDelay + index * stagger}ms`);
      revealTargets.push(node);
    });
  });

  if (revealTargets.length > 0 && !prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("has-reveal-js");

    const enterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    const exitObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            entry.target.classList.remove("is-revealed");
          }
        });
      },
      { threshold: 0, rootMargin: "72px 0px 72px 0px" }
    );

    requestAnimationFrame(() => {
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          el.classList.add("is-revealed");
        }
        enterObserver.observe(el);
        exitObserver.observe(el);
      });
    });
  }
})();
