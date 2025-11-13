import ProductPage from '../../pages/product.page'


describe('Página de Produto', () => {
  beforeEach(() => {
    ProductPage.visit('abominable-hoodie')
  })

  it('deve exibir informações do produto', () => {
    ProductPage.getProductTitle().should('be.visible')
    ProductPage.getProductPrice().should('be.visible')
  })

  it('deve exibir mensagem de fora de estoque ao selecionar tamanho e cor', () => {

  ProductPage.selectSize('M')
  ProductPage.selectColor('Red')
  ProductPage.getOutOfStockMessage().should('be.visible')
})
})