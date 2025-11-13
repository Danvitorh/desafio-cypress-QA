import HomePage from '../../pages/home.page'

describe('Página Inicial', () => {
  beforeEach(() => {
    HomePage.visit()  
  })

  it('deve exibir o título "PRODUTOS SUGERIDOS"', () => {
    HomePage.getSuggestedProductsTitle()  
      .should('be.visible') 
  })

 it('deve carregar produtos em destaque', () => {
  HomePage.getFeaturedProducts().should('be.visible') 
  HomePage.getProductCards().its('length').should('be.gte', 1) 
})

})
