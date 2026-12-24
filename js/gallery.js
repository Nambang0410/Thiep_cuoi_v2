(() => {
  const cfg = window.WEDDING_CONFIG;
  const grid = document.getElementById("galleryGrid");
  const viewport = document.getElementById("coverflowViewport");
  const prevSlideBtn = document.getElementById("galleryPrevBtn");
  const nextSlideBtn = document.getElementById("galleryNextBtn");
  const dotsEl = document.getElementById("galleryDots");
  const activeCaptionEl = document.getElementById("galleryActiveCaption");

  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const modalCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (!cfg || !Array.isArray(cfg.gallery) || !grid || !modal) return;

  const items = cfg.gallery.filter((item) => item && item.src);
  if (!items.length) return;

  let currentIndex = 0;
  let lightboxIndex = 0;
  const cards = [];
  const dots = [];

  function wrapOffset(index, active, total) {
    let diff = index - active;
    const half = total / 2;
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  }

  function renderCoverflow() {
    const total = items.length;
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    const stepX = isMobile ? 76 : 138;

    cards.forEach((card, i) => {
      const offset = wrapOffset(i, currentIndex, total);
      const abs = Math.abs(offset);
      const isVisible = abs <= (isMobile ? 2 : 3);

      card.classList.toggle("is-active", offset === 0);
      card.setAttribute("aria-pressed", String(offset === 0));

      if (!isVisible) {
        card.style.opacity = "0";
        card.style.pointerEvents = "none";
        card.style.zIndex = "0";
        card.style.transform = `translate3d(${offset * stepX}px, 0, -420px) scale(0.6)`;
        return;
      }

      const direction = offset < 0 ? -1 : 1;
      const rotateY = offset === 0 ? 0 : -direction * Math.min(abs * 20, 42);
      const scale = offset === 0 ? 1 : Math.max(0.64, 1 - abs * 0.14);
      const translateX =
        offset === 0
          ? 0
          : direction * (isMobile ? 74 + (abs - 1) * 54 : 112 + (abs - 1) * 86);
      const translateZ = offset === 0 ? 60 : -abs * 95;
      const opacity = offset === 0 ? 1 : Math.max(0.35, 0.88 - abs * 0.22);

      card.style.opacity = String(opacity);
      card.style.pointerEvents = "auto";
      card.style.zIndex = String(30 - abs * 5);
      card.style.transform =
        `translate(-50%, -50%) translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
    });

    dots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    if (activeCaptionEl) {
      activeCaptionEl.textContent = items[currentIndex]?.caption || "";
    }
  }

  function goToSlide(index) {
    const total = items.length;
    currentIndex = ((index % total) + total) % total;
    renderCoverflow();
  }

  function openLightbox(index) {
    const total = items.length;
    lightboxIndex = ((index % total) + total) % total;
    const item = items[lightboxIndex];
    modalImg.src = item.src;
    modalImg.alt = item.alt || "Ảnh cưới Phương Nam & Hà Thu";
    modalCaption.textContent = item.caption || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    modal.hidden = true;
    modalImg.src = "";
    document.body.style.overflow = "";
  }

  items.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-card coverflow-card";
    btn.setAttribute("aria-label", `Ảnh ${index + 1}: ${item.caption || item.alt || "Ảnh cưới"}`);

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt || "Ảnh cưới Phương Nam & Hà Thu";
    img.loading = index < 3 ? "eager" : "lazy";
    img.decoding = "async";
    img.draggable = false;

    const caption = document.createElement("div");
    caption.className = "gallery-caption";
    caption.textContent = item.caption || "";

    btn.append(img, caption);
    btn.addEventListener("click", () => {
      if (index === currentIndex) {
        openLightbox(index);
      } else {
        goToSlide(index);
      }
    });

    grid.appendChild(btn);
    cards.push(btn);

    if (dotsEl) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "coverflow-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Xem ảnh số ${index + 1}`);
      dot.addEventListener("click", () => goToSlide(index));
      dotsEl.appendChild(dot);
      dots.push(dot);
    }
  });

  prevSlideBtn?.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextSlideBtn?.addEventListener("click", () => goToSlide(currentIndex + 1));

  // Vuốt ngang trên mobile / kéo chuột trên desktop
  let pointerStartX = null;
  viewport?.addEventListener("pointerdown", (e) => {
    pointerStartX = e.clientX;
  });
  viewport?.addEventListener("pointerup", (e) => {
    if (pointerStartX === null) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(dx) > 40) {
      goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  });

  window.addEventListener("resize", renderCoverflow, { passive: true });
  renderCoverflow();

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => openLightbox(lightboxIndex - 1));
  nextBtn?.addEventListener("click", () => openLightbox(lightboxIndex + 1));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  });
})();