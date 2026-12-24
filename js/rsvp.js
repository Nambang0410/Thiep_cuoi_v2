(() => {
  const cfg = window.WEDDING_CONFIG;
  const form = document.getElementById("rsvpForm");
  const submitBtn = document.getElementById("rsvpSubmitBtn");
  const guestNameInput = document.getElementById("guestName");
  const phoneInput = document.getElementById("phone");
  const guestCountGroup = document.getElementById("guestCountGroup");
  const guestCountSelect = document.getElementById("numberOfGuests");
  const wishesInput = document.getElementById("wishes");
  const nameError = document.getElementById("guestNameError");
  const phoneError = document.getElementById("phoneError");
  const attendanceError = document.getElementById("attendanceError");

  if (!form || !submitBtn) return;

  let isSubmitting = false;

  const showToast = (msg, type = "success") => window.showWeddingToast?.(msg, type);
  const setLoading = (loading) => {
    isSubmitting = loading;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle("is-loading", loading);
  };

  const getAttendanceValue = () =>
    form.querySelector('input[name="attendanceStatus"]:checked')?.value || "";

  function syncGuestCountState() {
    const isNotAttending = getAttendanceValue() === "not_attending";
    guestCountGroup?.classList.toggle("hidden", isNotAttending);
    if (guestCountSelect) {
      guestCountSelect.disabled = isNotAttending;
      if (isNotAttending) guestCountSelect.value = "1";
    }
  }

  function validateForm() {
    let valid = true;
    nameError.textContent = "";
    phoneError.textContent = "";
    attendanceError.textContent = "";

    const guestName = guestNameInput.value.trim();
    const phone = phoneInput.value.trim();
    const status = getAttendanceValue();

    if (!guestName) {
      nameError.textContent = "Vui lòng nhập họ và tên của bạn.";
      valid = false;
    }
    if (phone && !/^\+?\d{8,15}$/.test(phone.replace(/[\s.-]/g, ""))) {
      phoneError.textContent = "Số điện thoại chưa đúng định dạng.";
      valid = false;
    }
    if (!status) {
      attendanceError.textContent = "Vui lòng chọn trạng thái tham dự.";
      valid = false;
    }
    return valid;
  }

  form.querySelectorAll('input[name="attendanceStatus"]').forEach((radio) => {
    radio.addEventListener("change", syncGuestCountState);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!validateForm()) {
      showToast("Vui lòng kiểm tra lại các trường bắt buộc trước khi gửi.", "error");
      return;
    }

    const webAppUrl = cfg?.rsvp?.webAppUrl || "";
    if (!webAppUrl || webAppUrl.includes("REPLACE_WITH_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL")) {
      showToast("Chưa cấu hình URL Google Apps Script trong config/app-config.js.", "error");
      return;
    }

    const attendanceStatus = getAttendanceValue();
    const payload = {
      guestName: guestNameInput.value.trim(),
      phone: phoneInput.value.trim(),
      attendanceStatus,
      numberOfGuests:
        attendanceStatus === "attending"
          ? Number.parseInt(guestCountSelect.value, 10) || 1
          : 0,
      wishes: wishesInput ? wishesInput.value.trim() : ""
    };

    setLoading(true);
    const controller = new AbortController();
    const timerId = window.setTimeout(
      () => controller.abort(),
      cfg?.rsvp?.requestTimeoutMs || 15000
    );

    try {
      const response = await fetch(webAppUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const result = await response.json();
      if (!response.ok || !result || result.success !== true) {
        throw new Error(result?.message || "Unable to submit RSVP");
      }

      showToast(
        attendanceStatus === "attending"
          ? "Cảm ơn bạn đã gửi xác nhận!\nHà Thu & Phương Nam rất vui khi nhận được phản hồi từ bạn."
          : "Cảm ơn bạn đã gửi lời phản hồi và lời chúc đến chúng mình.",
        "success"
      );
      form.reset();
      syncGuestCountState();
    } catch (error) {
      console.error("RSVP submit error:", error);
      showToast(
        "Không thể gửi xác nhận lúc này. Thông tin bạn nhập vẫn được giữ lại, vui lòng thử lại sau.",
        "error"
      );
    } finally {
      window.clearTimeout(timerId);
      setLoading(false);
    }
  });

  syncGuestCountState();
})();