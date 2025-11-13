import AuthPage from '../../pages/auth.page'

describe('Cadastro de Usuário', () => {
  beforeEach(() => {
    AuthPage.visit() 
  })
 
  it('deve cadastrar um novo usuário com sucesso', () => {
    const email = `usuario${Date.now()}@exemplo.com` 
    const password = 'Senha123!3456@' 
    AuthPage.register(email, password) 
    AuthPage.getSuccessMessage().should('be.visible').and('contain', 'Olá,')
    cy.get('.woocommerce-MyAccount-content').should('contain', 'Olá,')
  })

})
