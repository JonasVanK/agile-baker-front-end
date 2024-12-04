describe('Happy Path 2: Go to create order page and create a new order', () => {
  it('should go to create order page and complete the create order flow succesfully', () => {
    const now = new Date(2024, 11, 1);

    cy.clock(now);
    cy.login('john.doe', 'password123');
    cy.contains('Bestelling').click();

    //first page
    cy.get('h1').should('contain', 'Bestelling');
    cy.get('input[id=name]').type('TestUser');
    cy.contains('Volgende week').click();
    cy.contains('wo').next().click();
    cy.contains('Klaar').click();
    cy.window()
      .its('localStorage')
      .then((result) => {
        expect(result.getItem('name'), 'stored value').to.equal('TestUser');
        expect(result.getItem('day'), 'stored value').to.equal('woensdag');
        expect(result.getItem('date'), 'stored value').to.equal('04/12/2024');
      });

    //second page
    cy.get('li').first().find('button').dblclick();
    cy.get('li').first().find('button').parent().next().click();
    cy.contains('Geselecteerde producten')
      .parent()
      .first('li')
      .should('contain', 'Aantal: 2')
      .and('contain', 'Bread');
    cy.contains('Geselecteerde producten')
      .first('li')
      .next()
      .should('contain', 'Aantal: 1')
      .and('contain', 'Croissant');
    cy.contains('Klaar').click();

    //third page
    cy.get('h1').should('contain', 'Wie regelt deze bestelling');
    cy.contains('john doe').click();
    cy.contains('Klaar').click();
    cy.url().should('include', '/landing');
  });
});
