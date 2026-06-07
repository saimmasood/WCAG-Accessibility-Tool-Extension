WebAccessor – Accessibility Scanner Chrome Extension
Overview
WebAccessor is a Chrome extension developed to help identify common web accessibility issues based on WCAG (Web Content Accessibility Guidelines) principles. It scans the currently open webpage, detects accessibility problems, highlights affected elements, and generates an easy-to-read report for users.
How to Load the Extension in Chrome
Open Google Chrome.
Navigate to:
chrome://extensions
Enable Developer Mode (top-right corner).
Click Load unpacked.
Select the unzipped WebAccessor project folder .
The extension will appear in the Chrome toolbar and is ready to use.


Main Features
1. Accessibility Scanning
The extension scans the active webpage and checks for:
Missing Alt Text on images
Missing Language (lang) attribute
Missing Page Title
Empty Buttons
Empty Links
Inputs Without Labels
Missing H1 Heading
Skipped Heading Levels (e.g., H1 directly to H3)
Missing ARIA Labels on certain controls
Tables Without Header Cells (th)

2. Severity Classification
Detected issues are grouped into severity levels:
High Severity – Critical accessibility issues
Medium Severity – Important structural issues
Low Severity – Minor accessibility improvements
This helps users prioritize which issues should be fixed first.

3. Accessibility Score
After scanning, the extension calculates an accessibility score out of 100 based on the number and severity of detected issues.

4. Visual Highlighting
Problematic elements on the webpage are highlighted with colored borders, making it easier to locate accessibility issues directly on the page.

5. JSON Report Export
The scan results can be exported as a JSON file for documentation, reporting, or further analysis.

How the Extension Works
The user opens a webpage in Google Chrome.
The user clicks the WebAccessor extension icon.
The user selects a WCAG version (prototype feature).
The user clicks the Scan Page button.
The extension analyzes the webpage and checks for accessibility issues.
A report is generated showing:
Accessibility Score
Total Issues
Severity Counts
Individual Accessibility Violations
The user can click report cards to locate issues on the webpage.
The report can be exported as a JSON file.

Technologies Used
HTML
CSS
JavaScript
Chrome Extension Manifest V3
Chrome Scripting API


