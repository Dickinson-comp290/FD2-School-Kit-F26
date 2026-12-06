describe('Check that the winter_kill entry point in farm_fd2_examples exists.', () => {
  it('Loads the page and only shows Next Date when a valid date is selected.', () => {
    // Login if running in live farmOS.
    cy.login('admin', 'admin');
    cy.visit('fd2_examples/winter_kill/');
    cy.waitForPage();

    cy.get('[data-cy="next-date-row"]').should('exist');
    cy.get('[data-cy="next-date"]').should('not.exist');
    cy.get('[data-cy="toggle-checkbox"]').click();
    cy.get('[data-cy="next-date"]').should('be.visible');

    cy.get('[data-cy="winter-kill-date-input"]').clear();
    cy.get('[data-cy="next-date"]').should('not.exist');
    cy.get('[data-cy="next-date-row"]').should('exist');
  });
});
