describe('Happy Path 3: Go to admin and create a new user', () => {
  it('should go to admin and create a new user succesfully', () => {
    cy.login('john.doe', 'password123');
    cy.reload(); //to be changed when rendering issue with "admin dashboard" button, on landing page, is resolved
    cy.contains('Admin Dashboard').click();

    cy.get('h1').should('contain', 'Admin Dashboard');
    cy.contains('Username').next().type('TestUser');
    cy.contains('Password').next().type('password123');
    cy.contains('Create User').click();
    cy.get('tr').last().should('contain', 'TestUser');
    cy.contains('TestUser')
      .parent()
      .children('td')
      .find('input')
      .parent()
      .click();
    cy.get('div[id=menu-]').contains('Extra Help').click();
    cy.contains('TestUser')
      .parent()
      .children('td')
      .find('button')
      .first()
      .click();
    cy.contains('TestUser').should('not.exist');
  });
});
