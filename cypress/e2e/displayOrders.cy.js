describe('Happy Path 1: Go to order page and show orders of current day', () => {
  it('should go to order page and display orders of the current day succesfully', () => {
    const now = new Date(2024, 11, 1);

    cy.clock(now);
    cy.login('john.doe', 'password123');
    cy.contains('Afhalen').click();
    cy.get('h1').should('contain', '12/1/2024');
    cy.get('article')
      .nextUntil('button')
      .get('h2')
      .should('contain', 'Bestelling ID');
    cy.get('article').eq(1).get('h2').should('contain', '2');
  });
});
