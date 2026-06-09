/// <reference types="cypress" />



    it('Mortgage payment  Calculator', () => {

    cy.visit('https://www.calculator.net/mortgage-calculator.html')

    cy.get('[type="button"]').click()

     
    cy.wait(1000)
    cy.get('[name="chouseprice"]').type('300000')       

    cy.wait(1000)
    cy.get('[name="cdownpayment"]').type('60000')       

    cy.wait(1000)
    cy.get('[name="cloanterm"]').type('30')         

    cy.wait(1000)           
    cy.get('[name="cinterestrate"]').type('3.5')

    cy.wait(1000)
    cy.get('[name="cstartmonth"]').select('Jan')
    cy.wait(1000)

    cy.get('[name="cstartyear"]').type('2024')
    cy.wait(1000)   
    
    cy.get('[name="x"]').click()

})






