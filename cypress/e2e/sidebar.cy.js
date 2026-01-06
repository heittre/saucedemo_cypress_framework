/// <reference types="cypress" />
describe('sidebar testing', () => { 
    beforeEach(()=> {
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
        cy.get('#react-burger-menu-btn').click()
    })
    it('opens the sidebar',()=>{
        cy.get('.bm-menu').should('be.visible')
    })
    it('shows all sidebar links',()=>{
        cy.get('a#inventory_sidebar_link').should('be.visible')
        .and('contain.text','All Items')

        cy.get('#about_sidebar_link')
        .should('be.visible')
        .and('contain.text','About')

        cy.get('#logout_sidebar_link')
        .should('be.visible')
        .and('contain.text','Logout')

        cy.get('#reset_sidebar_link')
        .should('be.visible')
        .and('contain.text','Reset App State')
    })

    it('closes the sidebar',()=> {
        cy.get('#react-burger-cross-btn').click()
        cy.get('.bm-menu').should('not.be.visible')
    })

    it('logs out via sidebar',()=> {
        cy.get('#logout_sidebar_link').click()
        cy.get('#login-button').should('exist')
    })

    describe('viewport testing',()=> {
        it('shows hamburger button on small screens',()=> {
        cy.viewport('iphone-6')
        cy.get('#react-burger-menu-btn')
        .should('be.visible')
        })

        it('shows hamburger menu on large screens',()=> {
        cy.viewport('macbook-16')
        cy.get('#react-burger-menu-btn')
        .should('be.visible')
        })
    })
 })