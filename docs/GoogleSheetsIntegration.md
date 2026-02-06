# 📊 Google Sheets Integration Setup Guide (Portfolio Contact Form)

This guide adds a free, no-backend Google Sheets integration to collect Contact form submissions from your portfolio.

If you want the simplest path, use Option A (Apps Script). If you need more control, use Option B (Netlify Functions + Google API).

## 🚀 Quick Setup (5 minutes)

### Option A — Apps Script (recommended for simplicity)

Quick Steps:
1. Create a Google Sheet and add headers: `Submitted At`, `Name`, `Email`, `Message`.
2. Add the Apps Script `doPost` function and deploy as a Web app (Anyone).
3. Set `VITE_CONTACT_ENDPOINT` to your Web app URL (local `.env` and Netlify Environment).
4. Submit the Contact form to verify a new row is appended.

#### Step 1: Create a Google Sheet
1. Open https://sheets.google.com
2. Create a new spreadsheet
3. Name it "Portfolio Contact Submissions"
4. In the first row, add headers:
```
A1: Submitted At
B1: Name
C1: Email
D1: Message
```

#### Step 2: Create Google Apps Script
1. In your Google Sheet, go to Extensions → Apps Script
2. Delete any existing code
3. Paste this code:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    // Basic validation (optional)
    if (!data.name || !data.email || !data.message) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: 'error', message: 'Missing fields' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([
      new Date(),
      data.name,
      data.email,
      data.message,
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

#### Step 3: Deploy the Script
1. Click Deploy → New deployment
2. Click the gear icon (Type)
3. Select Web app
4. Set:
   - Execute as: Me
   - Who has access: Anyone
5. Click Deploy
6. Copy the Web app URL (you'll need it)

#### Step 4: Point the site to the Script URL
1. Copy `.env.example` to `.env`, then set your endpoint locally:
```
VITE_CONTACT_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```
2. In Netlify → Site settings → Environment variables, add the same `VITE_CONTACT_ENDPOINT` for production.
3. The Contact form code in `src/sections/Contact.jsx` already posts to `VITE_CONTACT_ENDPOINT` when present.

---

### Option B — Netlify Functions + Google Sheets API (already wired)
Use a service account and the Sheets API for more control.

#### Step 1: Google Cloud service account
- Create a service account and JSON key
- Share your Sheet with the service account email (Editor)

#### Step 2: Environment variables (Netlify → Site settings → Environment)
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY` (paste with `\n` line breaks; code converts them)
- `GOOGLE_SPREADSHEET_ID`
- `GOOGLE_SHEET_RANGE` (optional, default `Sheet1!A:D`)

#### Step 3: Function location
- File: `netlify/functions/submit-contact.js` (already created)
- Config: `netlify.toml` points `functions = "netlify/functions"`

#### Step 4: Local dev (optional)
```bash
npm i -g netlify-cli
netlify dev
```
This proxies `/.netlify/functions/*` locally; the Contact form posts to `/.netlify/functions/submit-contact` if `VITE_CONTACT_ENDPOINT` is not set.

## 🎯 How It Works
- User submits Contact form → JSON is posted to your endpoint
- Apps Script or Netlify Function appends a row in Google Sheets
- You see submissions in real time in your spreadsheet

## 🛡️ Privacy & Security
- Data goes only to your Google Sheet
- HTTPS encrypted transmission
- For Apps Script, your script runs under your account
- For Netlify Functions, keys are stored in environment variables

## 🚨 Troubleshooting
- No submissions:
  - Ensure `VITE_CONTACT_ENDPOINT` is set (Apps Script) or env vars are configured (Netlify)
  - Apps Script must be deployed as Web app with "Anyone" access
- Wrong columns:
  - Check headers match the order appended
- Errors:
  - Apps Script: View Executions in Apps Script dashboard
  - Netlify: Check function logs and site deploy logs

## 📱 Mobile-Friendly
The Contact form is responsive and works on desktop, tablets, and mobile.

## 🆓 Free
- No monthly fees
- No dedicated backend required
- Unlimited submissions within Google limits

---
You're all set! Your portfolio now saves Contact messages to Google Sheets using your preferred approach.
