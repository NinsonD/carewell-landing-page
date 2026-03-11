// Google Apps Script for Carewell Clinics Lead Capture
// This script saves form submissions to a Google Sheet

const SHEET_ID = "YOUR_GOOGLE_SHEET_ID"; // Replace with your Google Sheet ID
const SHEET_NAME = "Leads"; // Name of the sheet where data will be saved

/**
 * Main function to handle form submissions
 * Called via HTTP POST request from the frontend
 */
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Create header row if this is the first submission
    const lastRow = sheet.getLastRow();
    if (lastRow === 0) {
      const headers = ["Timestamp", "Full Name", "Phone Number", "Email Address", "Service", "Form Source", "IP Address"];
      sheet.appendRow(headers);
    }
    
    // Prepare the data row
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "Asia/Dubai" });
    const newRow = [
      timestamp,
      data.name || "",
      data.phone || "",
      data.email || "",
      data.service || "",
      data.source || "Unknown",
      e.requestURI || ""
    ];
    
    // Append the new row to the sheet
    sheet.appendRow(newRow);
    
    // Return success response
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: true, 
        message: "Lead captured successfully" 
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: false, 
        message: "Error: " + error.toString() 
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Simple test function to verify the script is working
 * Run this from the Apps Script editor
 */
function testConnection() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  Logger.log("Sheet connected successfully: " + sheet.getName());
}
