# Google Sheets setup

Deploy one Apps Script Web App for the single Exelixi spreadsheet.

1. Open the spreadsheet: https://docs.google.com/spreadsheets/d/1QQh0mvP6CNAsHgaZCYhyQsXSOt2StXXKhWZjLPpia44/edit
2. Confirm these tabs exist exactly:
   - `Candidate Enquiry`
   - `Business Enquiry`
   - `Devops/Ai Support Enquiry`
3. Open https://script.google.com and create a project.
4. Paste the contents of `ExelixiFormSubmission.gs`.
5. Deploy → New deployment → Web app.
6. Execute as **Me** and Who has access **Anyone**.
7. Copy the Web App URL ending in `/exec`.
8. Add the URL as `VITE_GOOGLE_FORM_URL` locally and in Netlify/Vercel environment variables.

```text
VITE_GOOGLE_FORM_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```
