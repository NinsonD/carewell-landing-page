# Carewell Clinics - Lead Capture System Setup Guide

## Overview
This system automatically captures form submissions from the landing page and saves them to a Google Sheet in real-time.

## Setup Instructions

### Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Rename the first sheet to `Leads` (if it's not already named that)
4. Keep the sheet empty - the script will add headers automatically

### Step 2: Create a Google Apps Script
1. In your Google Sheet, click **Extensions → Apps Script**
2. Delete all existing code in the editor
3. Copy the entire content from `google-apps-script.gs`
4. Paste it into the Apps Script editor
5. In the script, find this line:
   ```javascript
   const SHEET_ID = "YOUR_GOOGLE_SHEET_ID";
   ```
6. Replace `YOUR_GOOGLE_SHEET_ID` with your actual Google Sheet ID
   - Find your Sheet ID in the URL: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`

### Step 3: Deploy as Web App
1. In Apps Script, click **Deploy → New Deployment**
2. Select **Type: Web app**
3. Set **Execute as:** your Google account
4. Set **Who has access:** Anyone
5. Click **Deploy**
6. Copy the deployment URL (you'll need this for the HTML)

### Step 4: Update the HTML File
1. In `index.html`, find the line with:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "YOUR_WEB_APP_URL";
   ```
2. Replace `YOUR_WEB_APP_URL` with the deployment URL from Step 3

### Step 5: Test the System
1. Open the landing page in your browser
2. Fill out any consultation form
3. Submit the form
4. Check your Google Sheet - the new lead should appear within seconds

## Data Captured
Each form submission saves:
- **Timestamp** - When the form was submitted (Dubai time)
- **Full Name**
- **Phone Number**
- **Email Address**
- **Service** - Which service they're interested in
- **Form Source** - Which form was used (hero, mid-page, or contact)
- **IP Address** - Requester information

## Form Locations
The following forms are integrated:
1. **Hero Section** - "Book a Free Consultation" form at top of page
2. **Mid-Page CTA** - "Get Free Consultation" form in middle section
3. **Contact Section** - "Request Appointment" form at bottom

## Troubleshooting

### Problem: Form doesn't submit
- Check browser console for errors (F12)
- Verify the Google Apps Script URL is correct
- Make sure the deployment URL has the correct format

### Problem: Data not appearing in Google Sheet
- Check that the sheet name is exactly "Leads"
- Verify you're using the correct Google Sheet ID
- Make sure the Apps Script deployment access is set to "Anyone"
- Check the Apps Script execution logs for errors

### Problem: Getting CORS errors
- This is expected if testing locally
- The script handles CORS properly when deployed

## Maintenance

### Updating the Script
If you need to modify the script:
1. Go back to Apps Script
2. Make your changes
3. Click **Deploy → Manage Deployments**
4. Delete the old deployment
5. Create a new deployment with the updated code
6. Update the URL in your HTML file

### Backing Up Your Data
1. Regularly download your Google Sheet data
2. Keep backups of the sheet as your lead database grows

## Security Notes
- The script only accepts POST requests
- Google authentication is handled automatically
- Data is stored in your personal Google Sheet (only accessible to you)

## Support
For issues with:
- **Google Sheets**: Visit [Google Support](https://support.google.com/docs)
- **Apps Script**: Visit [Apps Script Documentation](https://developers.google.com/apps-script)
- **Landing Page**: Review the code in `index.html` for the form submission JavaScript
