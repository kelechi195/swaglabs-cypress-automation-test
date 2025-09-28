describe('Purchase workflow for swaglab', () => {
  beforeEach(() =>{
   cy.visit('https://www.saucedemo.com/')  
  });
  it('should login', () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.contains("Products").should("be.visible");
    cy.url().should('include','/inventory.html');
    
  });
});