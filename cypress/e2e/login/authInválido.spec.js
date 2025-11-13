import AuthPage from '../../pages/auth.page'

describe('Cadastro de Usuário', () => {
  beforeEach(() => {
    AuthPage.visit() ,
    cy.fixture('user.json').as('user')
  })
 
  it('deve exibir mensagem de erro ao tentar cadastrar com email já existente', function () {
    const { email, password } = this.user.userExist 

    AuthPage.register(email, password)
    
    AuthPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Uma conta já está registrada com seu endereço de e-mail.')
  })
})
