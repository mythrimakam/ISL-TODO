describe('Add Task', () => {
  beforeEach(() => {
    cy.login();
  });

  it('TC_UI_Add_Task - Add task with title and description', () => {
    cy.get('input[placeholder="Task title"]').type('Cypress Add Task');
    cy.get('textarea[placeholder="Description (optional)"]').type('Add task description');
    cy.contains('Add Task').click();

    cy.contains('Cypress Add Task').should('be.visible');
  });
});
