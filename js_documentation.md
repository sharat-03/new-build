# QA Tool JavaScript Documentation

This document explains the logic defined in `app.js`. It is intended to help agents and developers understand how the UI interactions are handled on the landing page, making it easy to extend or replicate.

## 1. Global Initialization
```javascript
document.addEventListener('DOMContentLoaded', () => { ... })
```
**When/Where to use:** All DOM-dependent logic must be wrapped inside this listener. It ensures the HTML elements are fully loaded before the script attempts to select them.

## 2. DOM Element Selection
```javascript
const irisInput = document.getElementById('iris-id');
const checkBuild = document.getElementById('check-build');
// ...
```
**When/Where to use:** At the top of the script, we select all interactive elements by their IDs. When adding new inputs or buttons, select them here first to maintain organized state variables.

## 3. Data Extraction Function: `getPayload()`
```javascript
function getPayload() {
    return {
        irisId: irisInput.value.trim(),
        buildAudit: checkBuild.checked,
        contentAudit: checkContent.checked
    };
}
```
**When/Where to use:** Call this function whenever you need to read the current state of the form.
- **Why it exists:** It centralizes the data-gathering logic, preventing code repetition in the individual button click handlers. It automatically trims whitespace from text inputs and returns boolean values for the checkboxes.

## 4. Primary Action: Run Audit Handler
```javascript
btnRunAudit.addEventListener('click', () => { ... })
```
**When/Where to use:** This handles the logic when the "Run Audit" button is clicked.
- **Validation:** First calls `getPayload()`. It checks if `irisId` is empty or if *both* checkboxes are unselected. If validation fails, it triggers a browser `alert()` and halts execution.
- **Execution:** Currently outputs a `console.log()` and an `alert()`.
- **How to edit:** When connecting to a backend or transitioning to the Dashboard UI, replace the `alert(...)` line with an API fetch call or DOM transition logic (e.g., hiding the landing card and showing a loader).

## 5. Secondary Action: View Logs Handler
```javascript
btnViewLogs.addEventListener('click', () => { ... })
```
**When/Where to use:** This handles the logic when the "View Logs" button is clicked.
- **Validation:** It only strictly requires the `irisId` (as viewing logs might not depend on the current checkbox scope).
- **Execution:** Currently outputs a `console.log()` and an `alert()`.
- **How to edit:** When connecting to the log viewer page or API, replace the `alert(...)` line with your routing logic.
