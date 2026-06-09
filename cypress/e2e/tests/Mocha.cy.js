/// <reference types="cypress" />

  describe('Calculator Group', () => {

      beforeEach('Navigate to shared common URL before each test',() => {  
        // This will run before each test in this block
        cy.visit('https://www.calculator.net/salary-calculator.html')
        cy.wait(1000)
      })  

    it('Day Salary Calculator', () => {
    //cy.visit('https://www.calculator.net/salary-calculator.html')
    //cy.wait(1000)
    cy.get('[type="button"]').click()
    cy.wait(1000)
    cy.get('[name="camount"]').type('35')
    cy.wait(1000)
    cy.get('select').select('Day')
    cy.wait(1000)
    cy.get('[name="chours"]').type('4')
    cy.wait(1000)
    cy.get('[name="cdays"]').type('5')
    cy.wait(1000)
    cy.get('[name="cholidays"]').type('12')
    cy.wait(1000)
    cy.get('[name="cvacation"]').type('14')
    cy.wait(1000)
  //Submit button
  cy.get('[name="x"]').click()

})

    it('Weekly Salary Calculator', () => {
    //cy.visit('https://www.calculator.net/salary-calculator.html')
    //cy.wait(1000)
    cy.get('[type="button"]').click()
    cy.wait(1000)
    cy.get('[name="camount"]').type('175')
    cy.wait(1000)
    cy.get('select').select('Weekly')
    cy.wait(1000)
    cy.get('[name="chours"]').type('80')
    cy.wait(1000)
    cy.get('[name="cdays"]').type('5')
    cy.wait(1000)
    cy.get('[name="cholidays"]').type('12')
    cy.wait(1000)
    cy.get('[name="cvacation"]').type('14')
    cy.wait(1000)
  //Submit button
  cy.get('[name="x"]').click()

}) 

    it('Monthly Salary Calculator', () => {
   // cy.visit('https://www.calculator.net/salary-calculator.html')
   // cy.wait(1000)
    cy.get('[type="button"]').click()
    cy.wait(1000)
    cy.get('[name="camount"]').type('700')
    cy.wait(1000)
    cy.get('select').select('Monthly')
    cy.wait(1000)
    cy.get('[name="chours"]').type('160')
    cy.wait(1000)
    cy.get('[name="cdays"]').type('20')
    cy.wait(1000)
    cy.get('[name="cholidays"]').type('12')
    cy.wait(1000)
    cy.get('[name="cvacation"]').type('14')
    cy.wait(1000)
  //Submit button
  cy.get('[name="x"]').click()

})
     
  })

