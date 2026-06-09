/// <reference types="cypress" />


  describe('Cypress Chai Assertions', () => {

    it('Calculator using Cypress chai assertions', () => {
    cy.visit('https://www.calculator.net/salary-calculator.html')
    cy.wait(1000)

    
    cy.get('[type="button"]').should('exist')
    cy.get('[type="button"]').should('be.enabled')
    cy.get('[type="button"]').click() 
 
    
    cy.wait(1000)
      
    cy.get('[name="camount"]').type('35')
    cy.get('[name="camount"]').should('have.value', '35')
    cy.wait(1000)
    cy.get('[name="camount"]').should('be.visible')
    cy.get('select').select('Day')
    //cy.get('select').should('have.value', 'Day')
    cy.wait(1000)
    cy.get('[name="camount"]').should('be.visible')
    cy.get('[name="chours"]').type('4')
    cy.get('[name="chours"]').should('have.value', '4')
    cy.wait(1000)
    cy.get('[name="camount"]').should('be.visible')
    cy.get('[name="cdays"]').type('5')
    cy.get('[name="cdays"]').should('have.value', '5')
    cy.wait(1000)
    cy.get('[name="camount"]').should('be.visible') 
    cy.get('[name="cholidays"]').type('12')
    cy.get('[name="cholidays"]').should('have.value', '12')
    cy.wait(1000)
    cy.get('[name="camount"]').should('be.visible')
    cy.get('[name="cvacation"]').type('14')
    cy.get('[name="cvacation"]').should('have.value', '14')
    cy.wait(1000)
    cy.get('[name="camount"]').should('be.visible')
    
  //Submit button
 
  cy.get('[name="x"]').should('be.visible')
  cy.get('[name="x"]').should('be.enabled') 
  cy.get('[name="x"]').should('exist')
   cy.get('[name="x"]').click()

})

  })

