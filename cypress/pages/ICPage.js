console.log("ICPage loaded")
class InterestCalculatorPage {
  visit() {
    cy.visit("http://3.8.242.61");
  }

  getLogoutButton() {
    return cy.contains('button', 'Logout');
  }

  getHeader() {
    return cy.get("h1");
  }

  assertOnPage() {
    this.getHeader().should("contain.text", "Interest Calculator");
  }

  getPrincipalAmount() {
    return cy.get('#selectedValue');
  }

  getInterestRate() {
    return cy.get('#interestRate');
  }

  getDuration() {
    return cy.get('#durationList .active');
  }

  selectDuration(option) {
    return cy.get('#durationList a').contains(option).click();
  }

  getConsentCheckbox() {
    return cy.get('#gridCheck1');
  }

  setPrincipalAmount(value) {
    this.getPrincipalSlider()
    .invoke('val', value)
    .trigger('input')
    .trigger('change'); 
  }

  getPrincipalSlider() {
    return cy.get('#customRange1');
  }

  getInterestRateDropdown() {
  return cy.get('#dropdownMenuButton');
}

selectInterestRate(rate) {
  this.getInterestRateDropdown().click(); 
  cy.get('.dropdown-menu .dropdown-item')
    .contains(`${rate}%`)
    .parents('.dropdown-item')       
    .find('input[type="checkbox"]')  
    .check({ force: true })
    .should('be.checked');
}
}

module.exports = new InterestCalculatorPage();