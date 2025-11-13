class CartPage {
   visit() {
    cy.visit('/') 
  }

 
  getCartItems() {
    return cy.get('.cart_empty li') 
  }
}

export default new CartPage()
