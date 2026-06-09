/// <reference types="cypress" />

it('Daily Loan Calculator ', () => {


    //Part 1: subsitute web elements locators with constants
     const Clear = '[type="button"]'
     const LoanAmount = '[name="cloanamount"]'
     const LoanTerm = '[name="cloanterm"]'
     const InterestRate = '[name="cinterestrate"]'
     const Calculate = ':nth-child(6) > td > [name="x"]'

    //Part 2: subsitute test data locators with constants
    const inputLoanAmount = '5000'
    const inputLoanTerm = '12'
    const inputInterestRate = '5'

    //Part 3: stay in control and monitor safe approach test execution


    cy.visit('https://www.calculator.net/loan-calculator.html')
    cy.wait(1000)

    cy.get(Clear).click() 
    cy.wait(1000)   

    cy.get(LoanAmount).type(inputLoanAmount)
    cy.wait(1000)

    cy.get(LoanTerm).type(inputLoanTerm)
    cy.wait(1000)

    cy.get(InterestRate).type(inputInterestRate )
    cy.wait(1000)

    cy.get(Calculate).click()
    cy.wait(1000)

}) 