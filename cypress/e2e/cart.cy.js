/// <reference types="cypress" />

describe('cart functionalities', () => { 
    beforeEach('login',()=> {
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
    })
    it('add to cart and remove from cart button in product listing card', () => { 
        cy.get('.inventory_item')
        .should('be.visible')
        .first().within(()=>{
        cy.get('button').then($btn=>{
            if($btn.text().includes('Remove')){
                cy.wrap($btn).click()
                cy.contains('button','Add to cart').click()
                cy.contains('button','Remove').should('be.visible')
            }
            else if($btn.text().includes('Add to cart')){
                cy.wrap($btn).click()
                cy.contains('button','Remove').click()
                cy.contains('button','Add to cart').should('be.visible')
            }   
        })  
        })  
       
     })
    it('cart button in navigation bar', () => { 
        cy.get('#shopping_cart_container').click()
        cy.get('#checkout').should('be.visible')
     })
    //cart functionalities
    //check items added are the ones being added
    //cart plus minus signs
    describe('cart page',()=> {
        it('placeholder test for cart page', ()=> {
            // add cart page tests here
            cy.get('.cart_item').first().within(() => {
                
            })
        })
    })
 })