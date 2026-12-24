const SHEET_NAME = "RSVP";
const PROPERTY_KEY_SPREADSHEET_ID = "SPREADSHEET_ID";
const ALLOWED_STATUSES = ["attending", "not_attending"];

function doGet() {
  return jsonResponse({
    success: true,
    message: "Wedding RSVP API is online",
    timezone: "Asia/Ho_Chi_Minh"
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse({ success: false, message: "Server is busy, please try again" });
  }

  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "";
    if (!rawBody) {
      return jsonResponse({ success: false, message: "Empty request body" });
    }

    let data;
    try {
      data = JSON.parse(rawBody);
    } catch (err) {
      return jsonResponse({ success: false, message: "Invalid JSON payload" });
    }

    const validation = validateAndSanitizePayload(data);
    if (!validation.valid) {
      return jsonResponse({ success: false, message: validation.message });
    }

    const spreadsheetId = PropertiesService.getScriptProperties().getProperty(PROPERTY_KEY_SPREADSHEET_ID);
    if (!spreadsheetId) {
      return jsonResponse({ success: false, message: "Spreadsheet ID is not configured in Script Properties" });
    }

    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ success: false, message: "Target RSVP sheet not found" });
    }

    ensureHeaders(sheet);

    const now = new Date();
    const timestamp = Utilities.formatDate(now, "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
    const submissionId =
      "RSVP-" +
      Utilities.formatDate(now, "Asia/Ho_Chi_Minh", "yyyyMMdd-HHmmss") +
      "-" +
      Utilities.getUuid().slice(0, 6).toUpperCase();

    sheet.appendRow([
      timestamp,
      validation.value.guestName,
      validation.value.phone,
      validation.value.attendanceStatus,
      validation.value.numberOfGuests,
      validation.value.wishes,
      submissionId
    ]);

    return jsonResponse({
      success: true,
      message: "RSVP submitted successfully",
      submissionId
    });
  } catch (err) {
    console.error("doPost error:", err);
    return jsonResponse({ success: false, message: "Unable to submit RSVP" });
  } finally {
    lock.releaseLock();
  }
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Guest_Name",
      "Phone",
      "Attendance_Status",
      "Number_Of_Guests",
      "Wishes",
      "Submission_ID"
    ]);
  }
}

function sanitizeFormulaCell(value) {
  const str = String(value || "").trim();
  return /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
}

function validateAndSanitizePayload(data) {
  if (!data || typeof data !== "object") {
    return { valid: false, message: "Invalid payload" };
  }

  const guestName = sanitizeFormulaCell(data.guestName).slice(0, 120);
  if (!guestName) {
    return { valid: false, message: "Guest name is required" };
  }

  const rawPhone = String(data.phone || "").trim().slice(0, 25);
  if (rawPhone && !/^\+?\d{8,15}$/.test(rawPhone.replace(/[\s.-]/g, ""))) {
    return { valid: false, message: "Invalid phone number" };
  }

  const attendanceStatus = String(data.attendanceStatus || "").trim();
  if (ALLOWED_STATUSES.indexOf(attendanceStatus) === -1) {
    return { valid: false, message: "Invalid attendance status" };
  }

  let numberOfGuests = 0;
  if (attendanceStatus === "attending") {
    const parsed = Number(data.numberOfGuests);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 5) {
      return { valid: false, message: "Invalid number of guests" };
    }
    numberOfGuests = parsed;
  }

  return {
    valid: true,
    value: {
      guestName,
      phone: sanitizeFormulaCell(rawPhone),
      attendanceStatus,
      numberOfGuests,
      wishes: sanitizeFormulaCell(data.wishes).slice(0, 800)
    }
  };
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}