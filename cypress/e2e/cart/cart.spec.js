import CartPage from '../../pages/cart.page'


describe('Carrinho de Compras', () => {
  beforeEach(() => {
    CartPage.visit()
    cy.get('.text-skin.cart-icon').first().click() 
  })

  it('deve exibir mensagem de carrinho vazio', () => {
    CartPage.getCartItems().should('contain', 'You have no items in your shopping cart') 
  })
})
