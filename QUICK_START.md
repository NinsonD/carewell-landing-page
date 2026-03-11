# 🏥 Carewell Clinics - Lead Capture System

## Quick Start (5 Minutes)

### What You Need
- A Google Account
- Access to Google Sheets and Apps Script
- The clinic landing page files

---

## Step-by-Step Setup

### 1️⃣ Create a Google Sheet for Leads

1. Go to [Google Sheets](https://sheets.google.com)
2. Click **New → Spreadsheet**
3. Name it: `Carewell Clinics Leads`
4. Rename the first sheet from "Sheet1" to **`Leads`** (right-click the tab)
5. Leave it empty - the system will add headers automatically

**Save your Sheet ID** from the URL:
```
https://docs.google.com/spreadsheets/d/[THIS_IS_YOUR_SHEET_ID]/edit
```

---

### 2️⃣ Create the Google Apps Script

1. **Open your Google Sheet**
2. Click **Extensions → Apps Script**
3. You'll be taken to the Apps Script editor
4. **Delete** any existing code
5. **Copy and paste** the entire content from `google-apps-script.gs`
6. Find this line and **replace** the placeholder:
   ```javascript
   const SHEET_ID = "YOUR_GOOGLE_SHEET_ID";
   ```
   With your actual Sheet ID from Step 1

7. Click **Save** ✅

---

### 3️⃣ Deploy the Apps Script

1. In Apps Script, click **Deploy → New Deployment**
2. Click the **Select type** dropdown and choose **Web app**
3. Set the following:
   - **Execute as:** [Your Google Account]
   - **Who has access:** Anyone
4. Click **Deploy**
5. A popup will appear with your deployment URL
6. **Copy the URL** - you'll need it next

Example URL format:
```
https://script.google.com/macros/d/[UNIQUE_ID]/usercontent
```

---

### 4️⃣ Update Your Landing Page

1. **Open** `index.html` in your code editor
2. **Find** this line (around line 666):
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "YOUR_WEB_APP_URL";
   ```
3. **Replace** `YOUR_WEB_APP_URL` with your deployment URL from Step 3
4. **Save** the file

---

### 5️⃣ Test It!

1. Open your landing page in a browser
2. Scroll to any of the consultation forms:
   - Hero section at the top
   - Mid-page "Ready to Start Your Wellness Journey?" section
   - Contact section at the bottom
3. Fill in a test submission
4. Click **Submit**
5. You should see: ✅ **"Consultation Booked! Check your email."**
6. Check your Google Sheet - the new lead should appear instantly! 🎉

---

## What Gets Captured

Each form submission saves:

| Field | Example |
|-------|---------|
| **Timestamp** | 3/11/2026, 2:30:45 PM |
| **Full Name** | Fatima Al Mansouri |
| **Phone Number** | +971 50 123 4567 |
| **Email Address** | fatima@email.com |
| **Service** | Derma & Skin Treatments |
| **Form Source** | hero / mid-page / contact |
| **IP Address** | Request info |

---

## Features

✅ **Real-time Capture** - Leads appear in your sheet instantly  
✅ **3 Form Locations** - Hero, mid-page, and contact forms  
✅ **Error Handling** - System continues working even if Google Sheet fails  
✅ **User Feedback** - Confirmation message when form is submitted  
✅ **Mobile Friendly** - Works on all devices  
✅ **No Database Needed** - Uses Google Sheets as your database  

---

## Troubleshooting

### ❌ Forms don't submit?
- Check your browser console: Press **F12 → Console**
- Look for error messages
- Verify the Google Apps Script URL is correct in `index.html`

### ❌ Data not appearing in Google Sheet?
1. Check sheet name is exactly **`Leads`** (case-sensitive)
2. Verify your Sheet ID is correct in the Apps Script
3. Confirm deployment access is set to **"Anyone"**
4. Check the Apps Script execution logs:
   - Go to Apps Script → **Execution** tab
   - Look for any error messages

### ❌ Getting CORS errors?
- This is normal for local testing
- The system is configured to handle this
- Errors don't block form submission

### ❌ "Consultation Booked" message doesn't appear?
- Sometimes it takes 1-2 seconds
- Check your internet connection
- Look at browser console for errors

---

## Advanced Configuration

### Changing What Gets Saved

Edit `google-apps-script.gs` and modify the `headers` array:

```javascript
const headers = ["Timestamp", "Full Name", "Phone Number", "Email Address", "Service", "Form Source", "IP Address"];
```

Add or remove fields, then redeploy the script.

### Sending Email Notifications

Add this to `google-apps-script.gs` after `sheet.appendRow(newRow);`:

```javascript
MailApp.sendEmail(
  "your-email@gmail.com",
  "New Lead: " + data.name,
  "Phone: " + data.phone
);
```

### Setting Up Automated Email Responses

1. In Google Sheets, go to **Extensions → Apps Script**
2. Add this function:

```javascript
function sendAutoReply(email, name) {
  MailApp.sendEmail(
    email,
    "Thank you for booking! - Carewell Clinics",
    "Hi " + name + ",\n\nThank you for scheduling a consultation. We'll call you shortly to confirm.\nBest regards,\nCarewell Clinics Team"
  );
}
```

3. Call it in `doPost()`: `sendAutoReply(data.email, data.name);`
4. Redeploy the script

---

## Security & Privacy

🔒 **Your data is private** - Only stored in your Google Sheet  
🔒 **No third-party tracking** - Direct connection to your Google account  
🔒 **HTTPS encrypted** - Google Apps Script uses HTTPS  
🔒 **Access control** - Only you can see the collected leads

---

## Maintenance

### Regular Backups
1. Go to your Google Sheet
2. Click **File → Download → Microsoft Excel**
3. Save monthly backups safely

### Cleaning Old Leads
1. Highlight rows you want to delete
2. Right-click → **Delete rows**
3. Your analytics remain in your calculations

### Updating the Script
If you need to change anything:
1. Edit `google-apps-script.gs`
2. Go to Apps Script → **Manage Deployments**
3. Delete the old deployment
4. Create a new deployment
5. Update the URL in `index.html`

---

## Need Help?

### Check These Resources:
- [Google Sheets Help](https://support.google.com/docs)
- [Apps Script Documentation](https://developers.google.com/apps-script)
- [JavaScript Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

### Common Questions:

**Q: Can I have multiple sheets?**  
A: Yes, just create new sheets and update the `SHEET_NAME` variable in the Apps Script.

**Q: How many leads can I capture?**  
A: Google Sheets supports millions of rows. No limits in practice.

**Q: Can I customize the form fields?**  
A: Yes, edit the HTML forms and update the JavaScript accordingly.

**Q: Does this work offline?**  
A: No, you need internet to submit to Google Sheets.

---

## File Structure

```
index.html                      ← Landing page (updated with lead capture)
google-apps-script.gs           ← Google Apps Script code
LEAD_CAPTURE_SETUP.md          ← Detailed setup instructions
QUICK_START.md                 ← This file
js/main.js                     ← (Optional) Additional JavaScript
```

---

## Success Checklist ✅

- [ ] Created Google Sheet named "Carewell Clinics Leads"
- [ ] Sheet has a tab named "Leads"
- [ ] Copied and deployed Google Apps Script
- [ ] Have your deployed script URL
- [ ] Updated `index.html` with the script URL
- [ ] Tested a form submission
- [ ] Saw the confirmation message
- [ ] Verified data in Google Sheet
- [ ] Backed up your setup instructions

**You're all set! Your lead capture system is now live.** 🚀

---

*Created for Carewell Clinics JVC Dubai - Premier Healthcare Provider*
