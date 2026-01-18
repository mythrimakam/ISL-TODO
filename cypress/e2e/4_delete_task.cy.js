describe('Delete Task', () => {
  beforeEach(() => {
    cy.login();
  });

  it('TC_UI_Delete_Task - User should delete a specific task', () => {
    const taskName = 'Delete me';

    cy.get('input[placeholder="Task title"]').type(taskName);
    cy.contains('Add Task').click();

    cy.contains(taskName).should('be.visible');

    cy.contains(taskName)
      .parentsUntil('body')
      .find('button')
      .contains('Delete')
      .click();

    cy.reload();

    cy.contains(taskName).should('not.exist');
  });
});
