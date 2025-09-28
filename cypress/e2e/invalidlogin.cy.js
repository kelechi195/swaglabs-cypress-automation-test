describe('invalid login test', () => {
  beforeEach(()=>{
    cy.visit('https://www.saucedemo.com/')

  });
  it("it should show error for invalid login", () => {
    cy.get("#user-name").type("standrd");
    cy.get("#password").type("sole190");
    cy.get("#login-button").click();
    cy.get('[data-test="error"]').should("be.visible")
    .and ('contain.text', 'Username and password do not match any user in this service');
  });
});