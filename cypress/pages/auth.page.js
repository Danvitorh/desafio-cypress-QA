class AuthPage {
  visit() {
    cy.visit('/minha-conta') 
  }

  getEmailInput() {
    return cy.get('#reg_email') 
  }

  getPasswordInput() {
    return cy.get('#reg_password') 
  }

  getRegisterButton() {
    return cy.get('[name="register"]') 
  }

  getSuccessMessage() {
    return cy.get('.woocommerce-MyAccount-content').should('be.visible').should('contain', 'Olá,');

  }

  getErrorMessage() {
    return cy.get('.woocommerce-error').should('contain', 'Uma conta já está registrada com seu endereço de e-mail. ')
  }

  register(email, password) {
    this.getEmailInput().clear().type(email)
    this.getPasswordInput().clear().type(password, { log: false }) 
    this.getRegisterButton().click() 
  }
}

export default new AuthPage()
