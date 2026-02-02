describe('template spec', () => {

  
  it('Sceanrio1 - Visit and selet the category', () => {
    cy.visit('/')
    cy.get('#nav-hamburger-menu', { timeout: 10000 }).click()

    cy.contains('a', 'Computers & Office Supplies', { matchCase: false }).click();
    cy.contains('a', 'Printers & Ink', { matchCase: false }).click();

    cy.contains('a', 'Bambulab', { matchCase: false }).click();
    cy.get('[data-component-type="s-search-result"]').should('have.length.greaterThan', 0)

    cy.get('body').then($body => {
      const resultsText = $body.text();
      const countEl = $body.find('[data-component-type="s-search-result"]');
      const displayedCount = countEl.length;

      expect(displayedCount).to.be.eq(8);

    })

  })

  it('Sceanrio2 -Visit and select Ramdan deal', () => {
    cy.visit('/')


    cy.contains('a', 'Ramadan Deals', { matchCase: false }).click();

    cy.url({ timeout: 10000 }).should('include', '/ramadansale')


    cy.get('button[aria-labelledby="see-more-departments-label"]').click();
    cy.get('div[data-csa-c-element-id="filter-departments-Software"]').should('be.visible');

    cy.get('div[data-csa-c-element-id="filter-departments-Software"]').click();

    cy.get('button[data-csa-c-element-id="filter-departments-15150465031"]').should('be.visible');
    cy.get('button[data-csa-c-element-id="filter-departments-15150465031"]').contains('Software');

  })

  it.only('Sceanrio3 - Currency change', () => {
    cy.visit('/')


  })

})


