Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('input[id=name]').type(username);
  cy.get('input[id=password]').type(password);
  cy.get('button[type=submit]').click();
  cy.url().should('include', '/landing');
});
