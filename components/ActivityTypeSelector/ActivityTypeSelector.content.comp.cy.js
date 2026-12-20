import ActivityTypeSelector from '@comps/ActivityTypeSelector/ActivityTypeSelector.vue';

describe('Test the default ActivityTypeSelector content', () => {
  beforeEach(() => {
    cy.restoreLocalStorage();
    cy.restoreSessionStorage();
  });

  afterEach(() => {
    cy.saveLocalStorage();
    cy.saveSessionStorage();
  });

  it('Checks the content of each part of the selector UI', () => {
    /*
     * See the Components Guide (`docs/contributing/components.md` for more
     * information about component testing. Also, see other components in
     * the `components/` directory for examples.
     */
    const readySpy = cy.spy().as('readySpy');

    cy.mount(ActivityTypeSelector, {
      props: {
        onReady: readySpy,
      },
    });

    cy.get('@readySpy')
      .should('have.been.calledOnce')
      .then(() => {
        /*
         * Check that all of the selector UI elements exist and have the expected
         * default content.
         */
        cy.get('[data-cy="component-group"]').should('exist');
        cy.get('[data-cy="activity-type-selector"]').should('exist');
        cy.get('[data-cy="selector-group"]').should('exist');
        cy.get('[data-cy="selector-label"]').should('have.text', 'Type:');
        cy.get('[data-cy="selector-required"]').should('not.exist');
        cy.get('[data-cy="selector-input"]')
          .should('exist')
          .and('have.value', null);
        cy.get('[data-cy="selector-input"]')
          .find('option')
          .should('have.length', 14);
        cy.get('[data-cy="selector-option-0"]')
          .should('be.disabled')
          .and('have.value', '');
        cy.get('[data-cy="selector-option-1"]').should(
          'have.text',
          'amendment'
        );
        cy.get('[data-cy="selector-option-13"]').should(
          'have.text',
          'weed_control'
        );
        cy.get('[data-cy="selector-invalid-feedback"]').should(
          'contain.text',
          'An activity type is required.'
        );
        cy.get('[data-cy="selector-add-button"]').should('not.exist');
        cy.get('[data-cy="selector-delete-button"]').should('not.exist');
      });
  });

  it('Checks that props are passed through to SelectorBase', () => {
    const readySpy = cy.spy().as('readySpy');

    cy.mount(ActivityTypeSelector, {
      props: {
        required: true,
        selected: 'amendment',
        showValidityStyling: true,
        onReady: readySpy,
      },
    });

    cy.get('@readySpy')
      .should('have.been.calledOnce')
      .then(() => {
        cy.get('[data-cy="selector-label"]').should('have.text', 'Type:');
        cy.get('[data-cy="selector-required"]').should('have.text', '*');
        cy.get('[data-cy="selector-input"]')
          .should('have.value', 'amendment')
          .and('have.class', 'is-valid');
        cy.get('[data-cy="selector-invalid-feedback"]').should(
          'contain.text',
          'An activity type is required.'
        );
      });
  });
});
