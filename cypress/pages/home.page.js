class HomePage {
  
  visit() {
    cy.visit('/') 
  }

  getSuggestedProductsTitle() {
    return cy.get('.widget-title span')  
      .contains('Produtos sugeridos')  
  }


getFeaturedProducts() {
  return cy.get('#main > div.vc_row.wpb_row.vc_row-fluid.vc_custom_1503474667302') 
}


getProductCards() {
  return cy.get('.product-block.grid')  
}

}

export default new HomePage()
