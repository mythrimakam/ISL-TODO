describe('Logout Flow', () => {
  it('TC_UI_Logout - User should logout successfully', () => {
    cy.login();
    cy.contains('Logout').click();
    cy.contains('Login').should('be.visible');
  });
});
