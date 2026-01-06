/// <reference types="cypress" />

const getProductNames = () => {
    return cy.get('.inventory_item_name').then($item => 
    [...$item].map(item => item.innerText)
    )
}

const getProductPrices = () => {
    return cy.get('.inventory_item_price').then($item => 
    [...$item].map(item => parseFloat(item.innerText.replace('$','')))
    )
}

describe('verify product page functionality',()=> {
    beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
    })

    describe('UI smoke tests',()=>{
        it('displays core UI elements', () => {
            // cy.get('.shopping_cart_link').should('exist')
            cy.get('.app_logo').should('exist')
            cy.get('.product_sort_container').should('exist')
            cy.get('.header_secondary_container').should('exist')
            cy.get('#react-burger-menu-btn').should('exist')
        })
    })

    describe('Product listing',()=>{
        beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
    })

    it('test products list loads', () => {
           cy.get('.inventory_item').should('have.length.greaterThan',0)
            
    })

    it('test product card content', () => {
        cy.get('.inventory_item').first().within(() => {
           cy.get('.inventory_item_img').should('exist')
           cy.get('.inventory_item_name').should('exist')
           cy.get('.inventory_item_desc').should('exist')
           cy.get('.inventory_item_price').should('exist')
        })             
    })

    it('Add to card button inside the product listing', ()=>{
        cy.get('button').contains('Add to cart').should('exist')

    })

    })

    describe('Sorting and filters',()=>{
        beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
    })

        it('test filter drop down options',() => {
        cy.get('.product_sort_container').should('exist')
        cy.get('.product_sort_container').should('have.value','az')

        cy.get('.product_sort_container').find('option').should('have.length',4)

        cy.get('.product_sort_container').select('Name (A to Z)')
        cy.get('.product_sort_container').should('have.value','az')
        
        cy.get('.product_sort_container').select('Name (Z to A)')
        cy.get('.product_sort_container').should('have.value','za')
        
        cy.get('.product_sort_container').select('Price (low to high)')
        cy.get('.product_sort_container').should('have.value','lohi')

        cy.get('.product_sort_container').select('Price (high to low)')
        cy.get('.product_sort_container').should('have.value','hilo')
    })
        it('sorts products by name A to Z', () => {        
            cy.get('.product_sort_container').select('Name (A to Z)')
            getProductNames().then(names => {
                const sorted = [...names].sort()
                expect(names).to.deep.equal(sorted)
            })

        // functional test
        })

        it('sorts products by name Z to A', () => {
        // functional test
            cy.get('.product_sort_container').select('Name (Z to A)')
            getProductNames().then(names => {
                const sorted =  [...names].sort().reverse()
                expect(names).to.deep.equal(sorted)
            })


        })

        it('sorts products by price low to high', () => {
        // functional test
        cy.get('.product_sort_container').select('Price (low to high)')

        cy.get('.inventory_item_price').then($prices => {
            const values = [...$prices].map(p=>
                parseFloat(p.innerText.replace('$',''))
            )
            const sorted = [...values].sort(((a,b) => a - b))
            expect(values).to.deep.equal(sorted)
        })
        })

        it('sorts products by price high to low', () => {
        // functional test
        cy.get('.product_sort_container').select('Price (high to low)')
            cy.get('.inventory_item_price').then($prices => {
                const values = [...$prices].map(p=>
                    parseFloat(p.innerText.replace('$',''))
                )
            const sorted = [...values].sort((a,b) => b - a)
            expect(values).to.deep.equal(sorted)
            })
            
        })

    })
    
    
})

