# How to Develop

This document describes the structure and purpose of the main files in the Ruder App project after refactoring to a modular, view-based architecture.

## File Overview

- **index.html**: The main HTML entry point. Contains only a container and a single `<div id="app">` for dynamic rendering. Loads `main.js` as a module.

- **main.js**: The application entry point. Handles navigation and view switching. Imports and coordinates the rendering of login, boats, and history screens. Passes all event handlers to the appropriate modules. Handles role logic (customer/manager) and calls the correct history/boat view for each role.

- **login.js**: Contains UI and logic for login and logout. Exports functions to render the login form and user info/logout button. Includes a "Login as Manager" button for manager access without a username.

- **boats.js**: Contains UI and logic for displaying the boat list, renting, returning, and (for managers) adding/editing/removing boats. Exports a function to render the boats view, and provides separate table layouts for customers and managers. All event handlers (add, edit, remove, rent, return) are passed in from main.js.

- **history.js**: Contains UI and logic for displaying rental history. Exports two functions: `renderCustomerHistory` (shows only the current user's rentals) and `renderManagerHistory` (shows all users' rentals with a Customer column). Calculates and displays rental duration, price per hour, total price, and grand total.

- **storage.js**: Provides helper functions for reading and writing boats and rental history to `localStorage`. Used by all other modules. Data is persistent per browser/device, but not shared between users or devices.

- **style.css**: Contains all CSS. Boat and history tables have separate sections using `#boatTable` and `#historyTable` for non-conflicting styles.

## Development Notes

- All UI is rendered dynamically via JavaScript modules. No view logic remains in the HTML.
- To add a new screen, create a new JS file and add a function to render that view. Update `main.js` to handle navigation to the new screen.
- Keep each module focused on a single responsibility for maintainability.
- All data is stored in localStorage. For backup, export/import the localStorage data via browser dev tools or a script.
- The app does not use a backend or database. To use SQLite or other databases, a backend server would be required.
- For styling, use the provided CSS IDs for each table to avoid conflicts.
