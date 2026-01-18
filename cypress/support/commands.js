Cypress.Commands.add('login', () => {
  cy.visit('http://localhost:5173');

  // Wait for login page
  cy.contains('Login').should('be.visible');

  // Click the correct button text: "Sign in"
  cy.contains('button', 'Sign in', { timeout: 10000 })
    .should('be.visible')
    .click();

  // Verify successful login
  cy.contains('Todos', { timeout: 10000 }).should('be.visible');
});
