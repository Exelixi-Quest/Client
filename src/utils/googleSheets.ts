export const submitToGoogleSheets = async (
  endpoint: string | undefined,
  payload: Record<string, unknown>
): Promise<void> => {
  if (!endpoint) {
    throw new Error("Google Sheets is not configured. Add VITE_GOOGLE_CANDIDATE_FORM_URL or VITE_GOOGLE_BUSINESS_FORM_URL to the environment variables.");
  }

  if (!endpoint.includes("script.google.com/macros/s/") || !endpoint.endsWith("/exec")) {
    throw new Error("Invalid Google Apps Script Web App URL. Use the deployed Web App URL ending in /exec, not the spreadsheet edit URL.");
  }

  await fetch(endpoint, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
  });
};
