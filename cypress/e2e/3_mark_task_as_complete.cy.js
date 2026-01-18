describe('Mark Task as Completed', () => {
  beforeEach(() => {
    cy.login();
  });

  it('TC_UI_Mark_Complete - User should mark task as completed', () => {
    cy.get('input[placeholder="Task title"]').type('Complete me');
    cy.contains('Add Task').click();

    cy.get('input[type="checkbox"]').first().check();
    cy.get('input[type="checkbox"]').first().should('be.checked');
  });
});
