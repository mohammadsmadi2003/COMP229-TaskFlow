describe('Task lifecycle', () => {
  it('registers, signs in and manages a task', () => {
    const email = `test${Date.now()}@example.com`;
    const password = 'TestPass123';

    cy.intercept('POST', '**/api/auth/signup').as('signup');
    cy.intercept('POST', '**/api/auth/signin').as('signin');

    cy.visit('/');

    cy.contains('button', /^Sign up$/).click();

    cy.get('form input').eq(0).type('Test User');
    cy.get('input[type=email]').type(email);
    cy.get('input[type=password]').type(password);
    cy.get('form button').click();

    cy.wait('@signup', { timeout: 60000 })
      .its('response.statusCode')
      .should('be.oneOf', [200, 201]);

    cy.contains('h1', 'Sign in', { timeout: 30000 })
      .should('be.visible');

    cy.get('input[type=email]').clear().type(email);
    cy.get('input[type=password]').clear().type(password);
    cy.get('form button').click();

    cy.wait('@signin', { timeout: 60000 })
      .its('response.statusCode')
      .should('eq', 200);

    cy.contains('button', 'Create task', { timeout: 30000 })
      .should('be.visible');

    cy.get('form input').first().type('Demo task');
    cy.contains('button', 'Create task').click();
    cy.contains('Demo task').should('be.visible');

    cy.contains('button', 'Edit').click();
    cy.get('form input').first().clear().type('Updated task');
    cy.contains('Save changes').click();
    cy.contains('Updated task').should('be.visible');

    cy.screenshot('task-lifecycle');

    cy.contains('button', 'Delete').click();
    cy.contains('Updated task').should('not.exist');
  });
});
