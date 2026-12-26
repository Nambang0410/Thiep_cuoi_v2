(() => {
  const cfg = window.WEDDING_CONFIG;
  const toastEl = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMessage");
  const toastClose = document.getElementById("toastClose");
  let toastTimer = null;

  function hideToast() {
    if (!toastEl) return;
    toastEl.hidden = true;
    toastEl.classList.remove("is-success", "is-error");
  }

  window.showWeddingToast = function showWeddingToast(message, type = "success") {
    if (!toastEl || !toastMsg) return;
    window.clearTimeout(toastTimer);
    toastMsg.textContent = message;
    toastEl.classList.remove("is-success", "is-error");
    toastEl.classList.add(type === "error" ? "is-error" : "is-success");
    toastEl.hidden = false;
    toastTimer = window.setTimeout(hideToast, 6500);
  };

  toastClose?.addEventListener("click", hideToast);

  function getGuestNameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const rawName = (params.get("guest") || params.get("to") || "").trim();
    return rawName ? rawName.slice(0, 80) : "";
  }

  function initGuestPersonalization() {
    const safeName = getGuestNameFromUrl();
    const greetingEl = document.getElementById("guestGreeting");
    const coverGuestEl = document.getElementById("coverGuestName");
    const guestInput = document.getElementById("guestName");

    if (!safeName) {
      if (greetingEl) greetingEl.textContent = "Bạn & Gia đình";
      return;
    }

    if (greetingEl) {
      greetingEl.textContent = safeName;
      greetingEl.classList.remove("hidden");
    }

    if (coverGuestEl) {
      coverGuestEl.textContent = safeName;
      coverGuestEl.classList.remove("hidden");
    }

    if (guestInput && !guestInput.value.trim()) {
      guestInput.value = safeName;
    }
  }

  function initGuestLinkBuilder() {
    const params = new URLSearchParams(window.location.search);
    const isAdmin = params.get("admin") === "1" || window.location.hash === "#admin";
    const builder = document.getElementById("guestLinkBuilder");
    const toggleBtn = document.getElementById("toggleGuestBuilderBtn");
    const input = document.getElementById("builderGuestInput");
    const copyBtn = document.getElementById("copyGuestLinkBtn");
    const openBtn = document.getElementById("openGuestLinkBtn");
    const preview = document.getElementById("guestLinkPreview");

    if (!builder || !input || !copyBtn || !preview) return;

    const buildUrl = () => {
      const url = new URL(`${window.location.origin}${window.location.pathname}`);
      const name = input.value.trim();
      if (name) {
        url.searchParams.set("guest", name);
      }
      return url.toString();
    };

    const updatePreview = () => {
      const shareUrl = buildUrl();
      preview.textContent = `Link: ${shareUrl}`;
      if (openBtn) openBtn.href = shareUrl;
    };

    if (isAdmin) {
      builder.classList.remove("hidden");
      toggleBtn?.parentElement?.classList.add("hidden");
    }

    toggleBtn?.addEventListener("click", () => {
      builder.classList.toggle("hidden");
      if (!builder.classList.contains("hidden")) {
        input.focus();
      }
    });

    input.addEventListener("input", updatePreview);
    updatePreview();

    copyBtn.addEventListener("click", async () => {
      const shareUrl = buildUrl();
      try {
        await navigator.clipboard.writeText(shareUrl);
        window.showWeddingToast?.("Đã sao chép link mời riêng cho khách.", "success");
      } catch {
        window.showWeddingToast?.("Không thể tự sao chép, hãy copy link bên dưới.", "error");
      }
    });
  }

  function initCeremony() {
    if (!cfg || !cfg.event) return;
    const { isoStart, durationMinutes, venueName, venueAddress, googleMapsUrl } = cfg.event;
    const weekdayEl = document.getElementById("ceremonyWeekday");
    const venueNameEl = document.getElementById("venueName");
    const venueAddressEl = document.getElementById("venueAddress");
    const venueNoteEl = document.getElementById("venueStatusNote");
    const mapBtn = document.getElementById("mapBtn");
    const calendarBtn = document.getElementById("calendarBtn");

    const startDate = new Date(isoStart);
    if (!Number.isNaN(startDate.getTime()) && weekdayEl) {
      const weekdays = ["CHỦ NHẬT", "THỨ HAI", "THỨ BA", "THỨ TƯ", "THỨ NĂM", "THỨ SÁU", "THỨ BẢY"];
      const vnShort = new Intl.DateTimeFormat("en-US", {
        timeZone: cfg.event.timezone || "Asia/Ho_Chi_Minh",
        weekday: "short"
      }).format(startDate);
      const mapDay = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      weekdayEl.textContent = weekdays[mapDay[vnShort] ?? startDate.getDay()];
    }

    const hasVenue = Boolean(venueName && venueName.trim());
    if (venueNameEl) venueNameEl.textContent = hasVenue ? venueName : "Thông tin địa điểm sẽ được cập nhật";
    if (venueAddressEl) {
      venueAddressEl.textContent =
        venueAddress && venueAddress.trim() ? venueAddress : "Thông tin địa điểm sẽ được cập nhật";
    }
    venueNoteEl?.classList.toggle("hidden", hasVenue);

    if (mapBtn) {
      if (googleMapsUrl && googleMapsUrl.trim()) {
        mapBtn.href = googleMapsUrl;
      } else {
        mapBtn.href = "#rsvp";
        mapBtn.addEventListener("click", (e) => {
          if (mapBtn.getAttribute("href") === "#rsvp") {
            e.preventDefault();
            window.showWeddingToast("Thông tin địa điểm sẽ được cập nhật", "error");
          }
        });
      }
    }

    if (calendarBtn && !Number.isNaN(startDate.getTime())) {
      const mins = Number(durationMinutes) > 0 ? Number(durationMinutes) : 120;
      const endDate = new Date(startDate.getTime() + mins * 60000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
      const title = encodeURIComponent(`Lễ Cưới ${cfg.coupleDisplayName || "Phương Nam & Hà Thu"}`);
      const location = encodeURIComponent(venueAddress || venueName || "Thông tin địa điểm sẽ được cập nhật");
      const details = encodeURIComponent("Trân trọng kính mời bạn đến chung vui cùng Phương Nam & Hà Thu.");
      calendarBtn.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(startDate)}/${fmt(endDate)}&details=${details}&location=${location}`;
    }
  }

  function initCeremonyCalendar() {
    const grid = document.getElementById("weddingCalendarGrid");
    if (!grid || !cfg?.event?.isoStart) return;

    const target = new Date(cfg.event.isoStart);
    if (Number.isNaN(target.getTime())) return;

    const year = target.getUTCFullYear();
    const monthIndex = target.getUTCMonth();
    const weddingDay = target.getUTCDate();

    const firstOfMonth = new Date(Date.UTC(year, monthIndex, 1));
    const mondayOffset = (firstOfMonth.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();

    grid.innerHTML = "";

    for (let i = 0; i < mondayOffset; i += 1) {
      const empty = document.createElement("span");
      empty.className = "calendar-day is-empty";
      empty.setAttribute("aria-hidden", "true");
      grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const cell = document.createElement("span");
      cell.className = "calendar-day";
      cell.textContent = String(day);
      if (day === weddingDay) {
        cell.classList.add("is-wedding-day");
        cell.setAttribute("aria-current", "date");
        cell.title = `Ngày cưới: ${day}/${monthIndex + 1}/${year}`;
      }
      grid.appendChild(cell);
    }
  }

  function initGiftModal() {
    const giftsCfg = cfg?.gifts || {};
    const footerBtn = document.getElementById("footerGiftBtn");
    const floatingGiftBtn = document.getElementById("floatingGiftBtn");
    const modal = document.getElementById("giftModal");
    const closeBtn = document.getElementById("giftCloseBtn");
    const panelsEl = document.getElementById("giftPanels");
    const titleEl = document.getElementById("giftModalTitle");
    const tabs = Array.from(document.querySelectorAll(".gift-tab"));

    if (!modal || !panelsEl || (!footerBtn && !floatingGiftBtn)) return;

    if (giftsCfg.enabled === false) {
      footerBtn?.classList.add("hidden");
      floatingGiftBtn?.classList.add("hidden");
      return;
    }

    const btnLabelEl = footerBtn?.querySelector("span:last-child");
    if (btnLabelEl && giftsCfg.sectionButtonLabel) btnLabelEl.textContent = giftsCfg.sectionButtonLabel;
    if (titleEl && giftsCfg.modalTitle) titleEl.textContent = giftsCfg.modalTitle;

    const entries = [
      { key: "groom", fallbackRole: "Chú rể", data: giftsCfg.groom || {} },
      { key: "bride", fallbackRole: "Cô dâu", data: giftsCfg.bride || cfg?.gift || {} }
    ];

    panelsEl.innerHTML = "";

    entries.forEach(({ key, fallbackRole, data }) => {
      const card = document.createElement("section");
      card.className = "gift-card-item";
      card.dataset.giftKey = key;

      const roleTitle = document.createElement("h3");
      roleTitle.className = "gift-card-role";
      roleTitle.textContent = data.label || fallbackRole;

      const qrBox = document.createElement("div");
      qrBox.className = "gift-qr-box";

      const img = document.createElement("img");
      img.src = data.qrImageSrc || `assets/images/${key}-qr.jpg`;
      img.alt = `Mã QR mừng cưới ${fallbackRole} ${data.recipientName || ""}`.trim();

      const fallback = document.createElement("p");
      fallback.className = "gift-qr-fallback hidden";
      fallback.textContent = `Chưa có ảnh QR tại ${img.src}`;

      img.addEventListener("error", () => {
        img.classList.add("hidden");
        fallback.classList.remove("hidden");
      });
      img.addEventListener("load", () => {
        img.classList.remove("hidden");
        fallback.classList.add("hidden");
      });

      qrBox.append(img, fallback);

      const dl = document.createElement("dl");
      dl.className = "gift-info";

      const addRow = (label, value, copyable = false) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");

        if (copyable) {
          dd.className = "gift-account-row";
          const span = document.createElement("span");
          span.textContent = value || "Đang cập nhật";
          const copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "gift-copy-btn";
          copyBtn.textContent = "Sao chép";
          copyBtn.addEventListener("click", async () => {
            if (!value || value === "Đang cập nhật") {
              window.showWeddingToast?.("Chưa có số tài khoản để sao chép.", "error");
              return;
            }
            try {
              await navigator.clipboard.writeText(value);
              window.showWeddingToast?.(`Đã sao chép STK ${fallbackRole}.`, "success");
            } catch {
              window.showWeddingToast?.("Không thể tự sao chép, vui lòng copy thủ công.", "error");
            }
          });
          dd.append(span, copyBtn);
        } else {
          dd.textContent = value || "Đang cập nhật";
        }
        row.append(dt, dd);
        dl.appendChild(row);
      };

      addRow("Chủ tài khoản", data.recipientName);
      addRow("Ngân hàng", data.bankName);
      addRow("Số tài khoản", data.accountNumber, true);
      if (data.branch?.trim()) addRow("Chi nhánh", data.branch.trim());
      addRow("Nội dung", data.note || "Phương Nam & Hà Thu mừng cưới");

      card.append(roleTitle, qrBox, dl);
      panelsEl.appendChild(card);
    });

    const setActiveTab = (key) => {
      tabs.forEach((tab) => {
        const active = tab.dataset.giftTab === key;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      const isDesktop = window.matchMedia("(min-width: 680px)").matches;
      panelsEl.querySelectorAll(".gift-card-item").forEach((card) => {
        const isMatch = card.dataset.giftKey === key;
        card.classList.toggle("hidden", !isDesktop && !isMatch);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => setActiveTab(tab.dataset.giftTab));
    });

    let lastTriggerBtn = null;

    const openModal = (preferredKey = "groom", triggerBtn = null) => {
      lastTriggerBtn = triggerBtn || footerBtn || floatingGiftBtn;
      setActiveTab(preferredKey);
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
      lastTriggerBtn?.focus();
    };

    footerBtn?.addEventListener("click", () => openModal("groom", footerBtn));
    floatingGiftBtn?.addEventListener("click", () => openModal("groom", floatingGiftBtn));
    closeBtn?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
    window.addEventListener("resize", () => {
      if (!modal.hidden) {
        const currentTab = tabs.find((t) => t.classList.contains("is-active"))?.dataset.giftTab || "groom";
        setActiveTab(currentTab);
      }
    });
  }

  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function initParallax() {
    const media = document.getElementById("heroParallax");
    if (!media || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.addEventListener(
      "scroll",
      () => {
        media.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.12, 60)}px, 0)`;
      },
      { passive: true }
    );
  }

  function initPetals() {
    const layer = document.getElementById("petalLayer");
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spawn = () => {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      const dur = 7 + Math.random() * 6;
      petal.style.animationDuration = `${dur}s`;
      layer.appendChild(petal);
      window.setTimeout(() => petal.remove(), dur * 1000);
    };
    for (let i = 0; i < 6; i += 1) window.setTimeout(spawn, i * 500);
    window.setInterval(spawn, 1800);
  }

  function initBackgroundMusic() {
    const audioCfg = cfg?.audio || {};
    const btn = document.getElementById("musicToggleBtn");
    const labelEl = document.getElementById("musicToggleLabel");

    if (!btn) return;

    if (audioCfg.enabled === false || !audioCfg.src) {
      btn.classList.add("hidden");
      return;
    }

    const audio = new Audio(audioCfg.src);
    audio.loop = true;
    audio.preload = "auto";
    audio.playsInline = true;

    const wantsOnByDefault = audioCfg.defaultOn !== false;
    let isPlaying = false;
    let userMuted = false;
    let hasMissingFile = false;

    const syncUI = () => {
      btn.classList.toggle("is-playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
      btn.setAttribute("aria-label", isPlaying ? "Tắt nhạc nền" : "Bật nhạc nền");
      if (labelEl) labelEl.textContent = isPlaying ? "Tắt nhạc" : "Bật nhạc";
    };

    const playMusic = async ({ showErrorToast = false, force = false } = {}) => {
      if (hasMissingFile) {
        if (showErrorToast) {
          window.showWeddingToast?.(`Chưa tìm thấy file nhạc tại ${audioCfg.src}.`, "error");
        }
        return false;
      }
      if (userMuted && !force) return false;

      try {
        await audio.play();
        isPlaying = true;
        userMuted = false;
        syncUI();
        return true;
      } catch {
        isPlaying = false;
        syncUI();
        if (showErrorToast) {
          window.showWeddingToast?.("Trình duyệt chặn tự phát, hãy chạm lại vào đĩa nhạc.", "error");
        }
        return false;
      }
    };

    const pauseMusic = () => {
      audio.pause();
      isPlaying = false;
      userMuted = true;
      syncUI();
    };

    window.weddingAudioControls = {
      play: () => playMusic({ showErrorToast: false, force: true }),
      pause: pauseMusic,
      isPlaying: () => isPlaying
    };

    audio.addEventListener("error", () => {
      hasMissingFile = true;
      isPlaying = false;
      syncUI();
    });

    btn.addEventListener("click", () => {
      if (isPlaying) {
        pauseMusic();
      } else {
        playMusic({ showErrorToast: true, force: true });
      }
    });

    if (wantsOnByDefault) {
      playMusic({ showErrorToast: false });
    }

    if (audioCfg.autoplayOnFirstInteraction !== false && wantsOnByDefault) {
      const unlockOnce = (e) => {
        if (userMuted || isPlaying || hasMissingFile) return;
        if (btn.contains(e.target)) return;
        playMusic({ showErrorToast: false });
        document.removeEventListener("pointerdown", unlockOnce, true);
        document.removeEventListener("keydown", unlockOnce, true);
      };
      document.addEventListener("pointerdown", unlockOnce, { capture: true, passive: true });
      document.addEventListener("keydown", unlockOnce, { capture: true });
    }

    syncUI();
  }

  function initCoverScreen() {
    const cover = document.getElementById("coverOverlay");
    const openBtn = document.getElementById("coverOpenBtn");
    const coverGuestEl = document.getElementById("coverGuestName");

    if (!cover || !openBtn) {
      document.body.classList.remove("is-cover-locked");
      document.body.classList.add("is-invite-entered");
      return;
    }

    const guestName = getGuestNameFromUrl();
    if (guestName && coverGuestEl) {
      coverGuestEl.textContent = guestName;
      coverGuestEl.classList.remove("hidden");
    }

    let opened = false;
    const unlockCover = () => {
      if (opened) return;
      opened = true;
      cover.classList.add("is-opened");
      document.body.classList.remove("is-cover-locked");
      document.body.classList.add("is-invite-entered");
      document.body.style.overflow = "";
      window.weddingAudioControls?.play();

      window.setTimeout(() => {
        cover.hidden = true;
      }, 650);
    };

    openBtn.addEventListener("click", unlockCover);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !opened) unlockCover();
    });
  }

  initGuestPersonalization();
  initGuestLinkBuilder();
  initCeremony();
  initCeremonyCalendar();
  initGiftModal();
  initReveal();
  initParallax();
  initPetals();
  initBackgroundMusic();
  initCoverScreen();
})();

(function initStorySlideshow() {
  const root = document.getElementById('storySlideshow');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('.story-slide'));
  const dotsWrap = root.querySelector('.story-slide-dots');
  const locationEl = root.querySelector('.story-slide-location');
  const locationTextEl = root.querySelector('.story-slide-location-text');
  const counterEl = root.querySelector('.story-slide-counter');
  const progressBar = root.querySelector('.story-slide-progress-bar');
  const prevBtn = root.querySelector('.story-slide-prev');
  const nextBtn = root.querySelector('.story-slide-next');
  const viewport = root.querySelector('.story-slide-viewport');

  if (!slides.length) return;

  const INTERVAL = Number(root.dataset.interval) || 1000;
  root.style.setProperty('--slide-duration', `${INTERVAL}ms`);

  let current = 0;
  let timer = null;
  let paused = false;

  // Tạo chấm điều hướng
  const dots = slides.map((_, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'story-slide-dot' + (idx === 0 ? ' is-active' : '');
    btn.setAttribute('aria-label', `Xem ảnh ${idx + 1}`);
    btn.addEventListener('click', () => goTo(idx));
    dotsWrap?.appendChild(btn);
    return btn;
  });

  function restartProgress() {
    if (!progressBar) return;
    progressBar.classList.remove('is-running');
    void progressBar.offsetWidth; // reset animation
    if (!paused) progressBar.classList.add('is-running');
  }

  function formatNum(n) {
    return String(n).padStart(2, '0');
  }

  function goTo(index) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;

    slides[current].classList.remove('is-active');
    slides[current].classList.add('is-prev');
    dots[current]?.classList.remove('is-active');

    const prevIndex = current;
    setTimeout(() => slides[prevIndex].classList.remove('is-prev'), 600);

    current = next;
    slides[current].classList.add('is-active');
    dots[current]?.classList.add('is-active');

    if (counterEl) {
      counterEl.textContent = `${formatNum(current + 1)} / ${formatNum(slides.length)}`;
    }

    const location = slides[current].dataset.location || '';
    if (locationEl && locationTextEl) {
      locationEl.classList.add('is-changing');
      setTimeout(() => {
        locationTextEl.textContent = location;
        locationEl.classList.remove('is-changing');
      }, 160);
    }

    restartProgress();
    scheduleNext();
  }

  function scheduleNext() {
    clearTimeout(timer);
    if (paused) return;
    timer = setTimeout(() => goTo(current + 1), INTERVAL);
  }

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  // Tạm dừng khi rê chuột để khách đọc địa điểm
  root.addEventListener('mouseenter', () => {
    paused = true;
    clearTimeout(timer);
    progressBar?.classList.remove('is-running');
  });

  root.addEventListener('mouseleave', () => {
    paused = false;
    restartProgress();
    scheduleNext();
  });

  // Hỗ trợ vuốt trên điện thoại
  let startX = 0;
  viewport?.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  viewport?.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) {
      goTo(diff < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  // Khởi chạy
  restartProgress();
  scheduleNext();
})();