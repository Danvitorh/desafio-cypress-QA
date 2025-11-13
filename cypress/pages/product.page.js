class ProductPage {
  visit(productName) {
    cy.visit(`/produto/${productName}`)
  }

getProductTitle() {
  return cy.get('h1.product_title.entry-title') 
}

getProductPrice() {
  return cy.get('.price')
}


selectSize(size) {
  return cy.get(`.variable-item[title="${size}"]`).click() 
}

// Método para selecionar a cor
selectColor(color) {
  return cy.get(`.variable-item[title="${color}"]`).click() 
}


getOutOfStockMessage() {
  return cy.contains('Fora de estoque') 
}

}

export default new ProductPage()
