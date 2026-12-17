# Google Sheet & Excel Integration Guide for Credit Applications

This system automatically stores the **First Name**, **Last Name**, and **Email** of all people who submit Credit Applications or PDF forms on the Capital Motor Cars website.

---

## 🚀 Quick Setup (Google Sheet Integration in 2 Minutes)

Follow these steps to connect your Google Sheet:

### Step 1: Create Your Google Sheet
1. Go to [Google Sheets](https://sheets.new) and create a new spreadsheet.
2. Name it (e.g., **Capital Motor Cars - Credit Applications**).
3. In Row 1, add these column headers:
   - **A1**: `First Name`
   - **B1**: `Last Name`
   - **C1**: `Email`
   - **D1**: `Submission Type`
   - **E1**: `Date Submitted`

---

### Step 2: Add the Google Apps Script Webhook
1. In your Google Sheet, click **Extensions** → **Apps Script**.
2. Replace all existing code in the editor with this script:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = {};
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    // Reject posts that do not come from the website server.
    var secret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!secret || data.secret !== secret) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "error", message: "Unauthorized" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var firstName = data.firstName || data["First Name"] || "";
    var lastName = data.lastName || data["Last Name"] || "";
    var email = data.email || data["Email"] || "";
    var submissionType = data.submissionType || data["Submission Type"] || "Credit Application";
    var date = data.submittedAt || data["Submitted At"] || data.date || data["Date"] || new Date().toISOString();

    // Append to sheet: [First Name, Last Name, Email, Submission Type, Date Submitted]
    sheet.appendRow([firstName, lastName, email, submissionType, date]);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: "success",
        firstName: firstName,
        lastName: lastName,
        email: email
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Capital Motor Cars Lead Webhook is active.");
}
```

3. Click the 💾 **Save** icon.
4. Open ⚙️ **Project Settings** → **Script Properties** → add `WEBHOOK_SECRET` with a long random value (for example from `openssl rand -hex 32`). Use the same value for `GOOGLE_SHEET_WEBHOOK_SECRET` in Step 4.

---

### Step 3: Deploy as Web App
1. Click **Deploy** (top right) → **New deployment** (or **Manage deployments** > ✏️ **Edit** > **New version** if you already have one deployed).
2. Click the gear icon ⚙️ next to "Select type" and choose **Web app**.
3. Set the configuration:
   - **Description**: `Credit Leads Webhook`
   - **Execute as**: `Me (your email)`
   - **Who has access**: `Anyone` *(Crucial: allows the website server to post leads)*
4. Click **Deploy**.
5. Grant permissions if prompted (Click *Advanced* → *Go to Untitled project (unsafe)* → *Allow*).
6. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/.../exec`).

---

### Step 4: Webhook Configuration
Set both values in `.env` (local) and **Vercel** (`Settings > Environment Variables`). Without the URL, leads are not sent to the sheet (they are still saved to the database and emailed). Never commit either value: this repository is public.

```bash
GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
GOOGLE_SHEET_WEBHOOK_SECRET="the same value as WEBHOOK_SECRET in the Apps Script"
```

When you switch to a new deployment, archive the old one (**Deploy** → **Manage deployments** → **Archive**).

From now on, whenever anyone submits:
- **Personal Credit Application** (captures applicant and co-applicant)
- **Business Credit Application** (captures guarantor first & last name & email)
- **Trade-In Valuation Form** (generates printable lead PDF)

Their **First Name**, **Last Name**, and **Email** will automatically be appended as a new row in your Google Sheet in real time.

---

## 📊 Excel Sheet Options

If you prefer Microsoft Excel:

### Option A: Download from Google Sheet
In your connected Google Sheet, you can download an Excel sheet anytime:
- Click **File** → **Download** → **Microsoft Excel (.xlsx)**.

### Option B: Export directly from Database via CLI
To export all credit applications currently in the Supabase database to an Excel-compatible `.csv` file:

```bash
npm run export:leads
```

This generates `credit_applications.csv` in the project root, which opens immediately in Microsoft Excel.

To also push all historical leads to your Google Sheet:
```bash
node scripts/export-leads.mjs --sync
```

### Option C: Download Live Excel Sheet via API
The key must be sent as a header. It is not accepted in the URL, because URLs are kept in logs and browser history.

```bash
curl -H "x-cmc-api-key: $CMC_API_KEY" "https://www.capitalmotorcars.com/api/export-leads?format=csv" -o leads.csv
```

---

## 🛡️ Security & Reliability
- **Non-blocking**: If the Google Sheet webhook is temporarily slow or unreachable, it will never interrupt the customer's application submission or email notification.
- **Persistent Database Backup**: Every lead is always saved to the Supabase `form_submissions` database table first, guaranteeing zero data loss.
