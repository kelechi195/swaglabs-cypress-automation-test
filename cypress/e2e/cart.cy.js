describe('successfully add to cart workflow', () => {
  beforeEach(() =>{
cy.visit('https://www.saucedemo.com/')
  })
  it('successful purchase of product', () => {
    cy.login('standard_user','secret_sauce');
    cy.url().should('include','/inventory.html');
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    cy.get(".shopping_cart_link").click();
    cy.get('[data-test="checkout"]').click();
    cy.get("#first-name").type("James");
    cy.get("#last-name").type("Jon");
    cy.get("#postal-code").type("1234");
    cy.get("#continue").click();
    cy.get("#finish").click();
    cy.contains('Thank you for your order!').should('be.visible');
  });
});