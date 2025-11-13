Cypress.Commands.add('login', (email, password) => {
  cy.visit('/minha-conta') 
  cy.get('[data-cy=email-input]').clear().type(email)
  cy.get('[data-cy=password-input]').clear().type(password, { log: false })
  cy.get('[data-cy=login-button]').click()
  cy.get('[data-cy=account-menu]', { timeout: 10000 }).should('be.visible')
})
