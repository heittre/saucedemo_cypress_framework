describe('login', () => {
  it('login test with correct credentials', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get("#user-name").type('standard_user')
    cy.get("#password").type('secret_sauce')
    cy.get("#login-button").click() 
    cy.url().should('include','inventory')
  })
  
  it('login test with incorrect password', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get("#user-name").type('standard_user')
    cy.get("#password").type('123333')
    cy.get("#login-button").click()
    cy.get("h3[data-test='error']").should('exist')
    .and('contain.text','Epic sadface: Username and password do not match a')
  })
  it('login test with incorrect username', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get("#user-name").type('1fdf')
    cy.get("#password").type('secret_sauce')
    cy.get("#login-button").click()
    cy.get("h3[data-test='error']").should('exist')
    .and('contain.text','Epic sadface: Username and password do not match a')
  })
})