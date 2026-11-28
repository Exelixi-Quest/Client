// Exelixi Google Sheets form bridge
// Candidate and Business enquiries are routed to separate configured spreadsheets.

// Candidate and Business enquiries are routed to separate spreadsheets.
const CANDIDATE_SHEET_ID = "1QQh0mvP6CNAsHgaZCYhyQsXSOt2StXXKhWZjLPpia44";
const BUSINESS_SHEET_ID = "1YF7vZsarT4LI2hoxEy9U0cpdoDYmTXlRqVoPNcSIKqk";
const DEVOPS_AI_SUPPORT_SHEET_ID = "1QdzW_sa5dUMelIcrN5opxWLG8zYF7VAWn8mul2s_oL8";
const SHEET_NAME = "Sheet1";

function doPost(request) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    if (!request || !request.postData || !request.postData.contents) {
      return jsonResponse(false, "No form data received.");
    }

    const payload = JSON.parse(request.postData.contents);

    let sheetId = "";
    if (payload.enquiryType === "Candidate Enquiry") {
      sheetId = CANDIDATE_SHEET_ID;
    } else if (payload.enquiryType === "DevOps & AI Support Enquiry") {
      sheetId = DEVOPS_AI_SUPPORT_SHEET_ID;
    } else if (payload.enquiryType === "Business Enquiry") {
      sheetId = BUSINESS_SHEET_ID;
    } else {
      return jsonResponse(false, "Unknown enquiry type.");
    }

    const spreadsheet = SpreadsheetApp.openById(sheetId);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.getSheets()[0];
    }

    if (!sheet) {
      return jsonResponse(false, "The spreadsheet does not contain a usable sheet tab.");
    }

    const timestamp = new Date();

    if (payload.enquiryType === "Candidate Enquiry") {
      const headers = [
        "Timestamp",
        "Enquiry Type",
        "Name",
        "Last Name",
        "Email",
        "Date of Birth",
        "Career Interest",
        "Mobile Number",
        "Education",
        "Requirement"
      ];

      ensureHeaders(sheet, headers);

      const candidateRequiredFields = [
        payload.firstName,
        payload.lastName,
        payload.email,
        payload.dateOfBirth,
        payload.profile,
        payload.mobileNumber,
        payload.education,
        payload.workExperience
      ];

      if (candidateRequiredFields.some((value) => !value || String(value).trim() === "")) {
        return jsonResponse(false, "All candidate fields are required.");
      }

      if (!isValidEmail(payload.email)) {
        return jsonResponse(false, "Enter a valid email address.");
      }

      if (!isValidPhone(payload.mobileNumber)) {
        return jsonResponse(false, "Enter a valid 10-digit mobile number.");
      }

      sheet.getRange("H:H").setNumberFormat("@");
      sheet.appendRow([
        timestamp,
        "Candidate Enquiry",
        payload.firstName || "",
        payload.lastName || "",
        payload.email || "",
        payload.dateOfBirth || "",
        payload.profile || "",
        String(payload.mobileNumber || "").trim(),
        payload.education || "",
        payload.workExperience || ""
      ]);

      const candidatePhoneRow = sheet.getLastRow();
      sheet.getRange(candidatePhoneRow, 8).setNumberFormat("@");

      return jsonResponse(true, "Candidate enquiry saved successfully.");
    }

    if (payload.enquiryType === "Business Enquiry") {
      const headers = [
        "Timestamp",
        "Enquiry Type",
        "Name",
        "Company",
        "Email",
        "Phone",
        "Process to Automate",
        "Current Systems",
        "Expected Outcome",
        "Budget"
      ];

      ensureHeaders(sheet, headers);

      const businessRequiredFields = [
        payload.name,
        payload.company,
        payload.email,
        payload.phone,
        payload.process,
        payload.systems,
        payload.outcome,
        payload.budget
      ];

      if (businessRequiredFields.some((value) => !value || String(value).trim() === "")) {
        return jsonResponse(false, "All business fields are required.");
      }

      if (!isValidEmail(payload.email)) {
        return jsonResponse(false, "Enter a valid email address.");
      }

      if (!isValidPhone(payload.phone)) {
        return jsonResponse(false, "Enter a valid 10-digit phone number.");
      }

      sheet.getRange("F:F").setNumberFormat("@");
      sheet.appendRow([
        timestamp,
        "Business Enquiry",
        payload.name || "",
        payload.company || "",
        payload.email || "",
        String(payload.phone || "").trim(),
        payload.process || "",
        payload.systems || "",
        payload.outcome || "",
        payload.budget || ""
      ]);

      const businessPhoneRow = sheet.getLastRow();
      sheet.getRange(businessPhoneRow, 6).setNumberFormat("@");

      return jsonResponse(true, "Business enquiry saved successfully.");
    }

    if (payload.enquiryType === "DevOps & AI Support Enquiry") {
      const headers = [
        "Timestamp",
        "Enquiry Type",
        "Name",
        "Company",
        "Email",
        "Phone",
        "Support Type",
        "Project Requirement",
        "Current Environment",
        "Expected Timeline"
      ];

      ensureHeaders(sheet, headers);

      const devopsAiRequiredFields = [
        payload.name,
        payload.company,
        payload.email,
        payload.phone,
        payload.supportType,
        payload.requirement,
        payload.currentEnvironment,
        payload.timeline
      ];

      if (devopsAiRequiredFields.some((value) => !value || String(value).trim() === "")) {
        return jsonResponse(false, "All DevOps/AI support fields are required.");
      }

      if (!isValidEmail(payload.email)) {
        return jsonResponse(false, "Enter a valid email address.");
      }

      if (!isValidPhone(payload.phone)) {
        return jsonResponse(false, "Enter a valid 10-digit phone number.");
      }

      sheet.getRange("F:F").setNumberFormat("@");
      sheet.appendRow([
        timestamp,
        "DevOps & AI Support Enquiry",
        payload.name || "",
        payload.company || "",
        payload.email || "",
        String(payload.phone || "").trim(),
        payload.supportType || "",
        payload.requirement || "",
        payload.currentEnvironment || "",
        payload.timeline || ""
      ]);

      const devopsAiPhoneRow = sheet.getLastRow();
      sheet.getRange(devopsAiPhoneRow, 6).setNumberFormat("@");

      return jsonResponse(true, "DevOps/AI support enquiry saved successfully.");
    }

    return jsonResponse(false, "Unknown enquiry type.");
  } catch (error) {
    return jsonResponse(false, error && error.message ? error.message : String(error));
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return jsonResponse(true, "Exelixi Google Sheets endpoint is working.");
}

function ensureHeaders(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    return;
  }

  if (sheet.getRange(1, 1, 1, headers.length).getValues()[0].every((value) => value === "")) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
}

function jsonResponse(success, message) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: success, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

function isValidPhone(phone) {
  return /^[0-9]{10}$/.test(String(phone).trim());
}
