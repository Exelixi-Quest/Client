# Google Sheets setup

You need to deploy one Apps Script Web App for Candidate Enquiry and one for Business Enquiry.

1. Open https://script.google.com and create a new project.
2. Paste the contents of `ExelixiFormSubmission.gs`.
3. Set `SHEET_ID` to the ID between `/d/` and `/edit` in the Google Sheet URL.
4. Set `SHEET_NAME` only if the tab name is not `Sheet1`.
5. Deploy → New deployment.
6. Select **Web app**.
7. Set **Execute as** to **Me**.
8. Set **Who has access** to **Anyone**.
9. Copy the Web App URL.
10. Repeat with the second sheet and use a separate deployment.

Then add the URLs to local `.env`:

```text
VITE_GOOGLE_CANDIDATE_FORM_URL=https://script.google.com/macros/s/CANDIDATE_ID/exec
VITE_GOOGLE_BUSINESS_FORM_URL=https://script.google.com/macros/s/BUSINESS_ID/exec
```

For Netlify or Vercel, add the same two variables in the hosting provider's Environment variables settings and redeploy.
