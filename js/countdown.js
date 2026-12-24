(() => {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg || !cfg.event) return;

  const targetMs = new Date(cfg.event.isoStart).getTime();
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minutesEl = document.getElementById("cdMinutes");
  const secondsEl = document.getElementById("cdSeconds");
  const gridEl = document.getElementById("countdownGrid");
  const doneEl = document.getElementById("countdownDone");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || Number.isNaN(targetMs)) return;

  const pad = (n) => String(n).padStart(2, "0");

  function updateCountdown() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      gridEl?.classList.add("hidden");
      doneEl?.classList.remove("hidden");
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    daysEl.textContent = String(Math.floor(totalSec / 86400));
    hoursEl.textContent = pad(Math.floor((totalSec % 86400) / 3600));
    minutesEl.textContent = pad(Math.floor((totalSec % 3600) / 60));
    secondsEl.textContent = pad(totalSec % 60);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();