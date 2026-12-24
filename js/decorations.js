(() => {
  const SVG_TEMPLATES = {
    floralCorner: `
      <svg class="floral-corner-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path d="M12 108C14 58 46 22 108 14" stroke="#D8C2AE" stroke-width="1.15" stroke-linecap="round"/>
        <path d="M22 92C26 56 54 32 90 24" stroke="#B5B6A3" stroke-width="0.9" stroke-dasharray="2 4"/>
        <path d="M36 42C24 38 18 28 24 20C32 18 42 26 36 42Z" fill="#EADBD5" stroke="#C9A5A0" stroke-width="0.8"/>
        <path d="M52 30C46 18 52 10 62 12C66 20 60 28 52 30Z" fill="#E8CFCB" stroke="#C9A5A0" stroke-width="0.7"/>
        <path d="M28 60C16 62 10 54 14 46C22 44 30 52 28 60Z" fill="#B5B6A3" fill-opacity="0.45"/>
        <circle cx="42" cy="40" r="5" fill="#FFFDFB" stroke="#D8C2AE" stroke-width="0.9"/>
        <circle cx="24" cy="74" r="3" fill="#FFFDFB" stroke="#D8C2AE" stroke-width="0.8"/>
        <circle cx="72" cy="22" r="2.8" fill="#FFFDFB" stroke="#D8C2AE" stroke-width="0.8"/>
      </svg>`,

    botanicalDivider: `
      <div class="botanical-divider" aria-hidden="true">
        <span class="divider-line"></span>
        <svg viewBox="0 0 104 28" class="divider-ornament" fill="none">
          <path d="M4 14H34M70 14H100" stroke="#D8C2AE" stroke-width="0.9"/>
          <path d="M52 4C46 10 46 18 52 24C58 18 58 10 52 4Z" fill="#EADBD5" stroke="#C9A5A0" stroke-width="0.8"/>
          <path d="M52 14C44 12 38 14 35 19C41 21 47 19 52 14Z" fill="#B5B6A3" fill-opacity="0.5"/>
          <path d="M52 14C60 12 66 14 69 19C63 21 57 19 52 14Z" fill="#B5B6A3" fill-opacity="0.5"/>
          <circle cx="52" cy="14" r="2.2" fill="#FFFDFB" stroke="#C9A5A0" stroke-width="0.8"/>
        </svg>
        <span class="divider-line"></span>
      </div>`,

    ribbon: `
      <div class="ribbon-wrap" aria-hidden="true">
        <svg viewBox="0 0 220 42" class="ribbon-svg" fill="none">
          <path d="M12 24C58 8 162 8 208 24" stroke="#D8C2AE" stroke-width="1"/>
          <path d="M96 18C84 6 66 10 68 20C70 28 88 26 96 18Z" fill="#EADBD5" stroke="#C9A5A0" stroke-width="0.8"/>
          <path d="M124 18C136 6 154 10 152 20C150 28 132 26 124 18Z" fill="#EADBD5" stroke="#C9A5A0" stroke-width="0.8"/>
          <path d="M104 20L88 38L102 32L110 21Z" fill="#E8CFCB"/>
          <path d="M116 20L132 38L118 32L110 21Z" fill="#E8CFCB"/>
          <circle cx="110" cy="18" r="5" fill="#FFFDFB" stroke="#C9A5A0" stroke-width="1"/>
        </svg>
      </div>`,

    monogram: `
      <svg viewBox="0 0 92 92" class="monogram-svg" fill="none" aria-hidden="true">
        <circle cx="46" cy="46" r="42" stroke="#D8C2AE" stroke-width="1" stroke-dasharray="3 4"/>
        <circle cx="46" cy="46" r="36" stroke="#C9A5A0" stroke-width="1"/>
        <text x="46" y="51" text-anchor="middle" class="monogram-text">N &amp; T</text>
      </svg>`
  };

  function mountDecorations() {
    document.querySelectorAll("[data-decor]").forEach((el) => {
      const key = el.getAttribute("data-decor");
      if (key && SVG_TEMPLATES[key]) {
        el.innerHTML = SVG_TEMPLATES[key];
      }
    });
  }

  mountDecorations();
})();