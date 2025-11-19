# How to Connect Booking Form to Google Sheets

## Step 1: Create Google Apps Script

1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1q0vFqvYfn_z7Hq8goDVlGBgxVyfcXXcVGH7GtsUDweI/edit

2. Click on **Extensions** → **Apps Script**

3. Delete any existing code and paste this code:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Get form data (from form submission)
    const fullName = e.parameter.fullName || '';
    const phone = e.parameter.phone || '';
    const age = e.parameter.age || '';
    const date = e.parameter.date || '';
    const email = e.parameter.email || '';
    
    // Prepare the row data
    // Order: name, phone, age, date, gmail
    const rowData = [
      fullName,    // name
      phone,       // phone
      age,         // age
      date,        // date
      email        // gmail (email)
    ];
    
    // Append the row to the sheet
    sheet.appendRow(rowData);
    
    // Return success response (HTML redirect to prevent form resubmission)
    return HtmlService.createHtmlOutput(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Appointment Submitted</title>
        </head>
        <body>
          <h2>Appointment Submitted Successfully!</h2>
          <p>Your appointment has been recorded.</p>
          <script>
            // Close the window or redirect
            window.close();
          </script>
        </body>
      </html>
    `);
    
  } catch (error) {
    // Return error response
    return HtmlService.createHtmlOutput(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Error</title>
        </head>
        <body>
          <h2>Error</h2>
          <p>There was an error: ${error.toString()}</p>
        </body>
      </html>
    `);
  }
}

// Test function (optional - for testing)
function doGet(e) {
  return ContentService.createTextOutput('Google Apps Script is working!');
}
```

4. Click **Save** (Ctrl+S or Cmd+S)

5. Click **Deploy** → **New deployment**

6. Click the gear icon ⚙️ next to "Select type" and choose **Web app**

7. Set the following:
   - **Description**: "Booking Form Handler"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (or "Anyone with Google account" for more security)

8. Click **Deploy**

9. **Copy the Web App URL** - it will look like:
   `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`

10. **IMPORTANT**: Replace `YOUR_SCRIPT_ID` in the booking-script.js file with your actual Web App URL

## Step 2: Update the JavaScript

The booking-script.js file has been updated to send data to your Google Apps Script. Just replace the `GOOGLE_SCRIPT_URL` with your actual Web App URL from Step 1.

## Step 3: Test

1. Fill out the booking form
2. Submit it
3. Check your Google Sheet - the data should appear in a new row!

## Notes:

- Make sure your Google Sheet has headers in row 1: name, phone, age, date, gmail
- The script will append new rows automatically
- If you want to add more fields, update both the Google Apps Script and the booking form

