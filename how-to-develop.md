# How to Develop

This document describes the structure and purpose of the main files in the Ruder App project after refactoring to a modular, view-based architecture.

## File Overview

- **index.html**: The main HTML entry point. Contains only a container and a single `<div id="app">` for dynamic rendering. Loads `main.js` as a module.

- **main.js**: The application entry point. Handles navigation and view switching. Imports and coordinates the rendering of login, boats, and history screens.

- **login.js**: Contains UI and logic for login and logout. Exports functions to render the login form and user info/logout button.

- **boats.js**: Contains UI and logic for displaying the boat list, renting, returning, and (for managers) adding/editing boats. Exports a function to render the boats view.

- **history.js**: Contains UI and logic for displaying a user's rental history. Exports a function to render the history view.

- **storage.js**: Provides helper functions for reading and writing boats and rental history to `localStorage`. Used by all other modules.

## Development Notes

- All UI is rendered dynamically via JavaScript modules. No view logic remains in the HTML.
- To add a new screen, create a new JS file and add a function to render that view. Update `main.js` to handle navigation to the new screen.
- Keep each module focused on a single responsibility for maintainability.
