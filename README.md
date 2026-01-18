# Automation Testing – Todo Application

## Overview

UI automation testing was performed for the Todo application using Cypress.
The automation focuses on validating core and stable user flows.

## Tool Used

- Cypress
- JavaScript
- Node.js

## Automated Scenarios

The following scenarios were automated:

- Login
- Add task
- Validation for empty task title
- Mark task as completed
- Delete task
- Logout

## Project Structure

cypress/
└── e2e/
├── login.cy.js
├── add_task.cy.js
├── negative_test_empty_title.cy.js
├── mark_task_as_complete.cy.js
├── delete_task.cy.js
└── logout.cy.js

## How to Run Tests

### Install dependencies

npm install

### Open Cypress

npx cypress open

### Run tests in headless mode

npx cypress run

## Notes

- Login credentials are pre-filled in the application, so automation only clicks the Sign in button.
- Edit task functionality is not automated as it is not available in the application.
- UI and UX related issues are covered as part of manual testing.

## Conclusion

This automation suite ensures that the main user flows of the Todo application work as expected.
