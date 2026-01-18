describe('Add Task Negative Scenario', () => {
  beforeEach(() => {
    cy.login();
  });

  it('TC_UI_Add_Task_Negative - Should not add task without title', () => {
    cy.get('textarea[placeholder="Description (optional)"]').type('Only description');
    cy.contains('Add Task').click();

    cy.contains('Title is required').should('exist');
  });
});
