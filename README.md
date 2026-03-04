# Garmin Connect Activity Exporter
A simple JavaScript utility to be run directly in the browser console to export all your Garmin activity data into a single `.json` file.

## How to Use
1. **Log in** to your [Garmin Connect](https://connect.garmin.com/) account in your browser.
2. **Open Developer Tools:** Press `F12` or `Ctrl + Shift + I` (`Cmd + Option + I` on Mac).
3. **Get your CSRF Token:**
    * Click on the **Network** tab.
    * Refresh the page.
    * Click on any request (e.g., `userprofile` or `activities`).
    * In the **Headers** sub-tab, scroll down to **Request Headers**.
    * Copy the value next to `connect-csrf-token`.
4. **Prepare the Script:**
    * Open `export.js` from this repository.
    * Replace `INSERT_YOUR_CSRF_TOKEN_HERE` with the token you just copied.
5. **Run:**
    * Copy the entire modified script.
    * Go to the **Console** tab in your browser's Developer Tools.
    * Paste the code and hit **Enter**.
6. **Download:** A file named `garmin-activities.json` will automatically download once the script finishes fetching all your data.

## ⚠️ Security Warning
**Never share your `connect-csrf-token` or your session cookies.** This script uses `credentials: "include"`, which means it uses your active login session to fetch data. If you share your script with your real token hardcoded into it, others may be able to access your account data until that session expires. Always use the placeholder when sharing your code.
