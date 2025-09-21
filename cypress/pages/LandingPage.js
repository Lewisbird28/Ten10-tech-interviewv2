class LandingPage {
  visit() {
    cy.visit("http://3.8.242.61");
  }

   getWelcomeMessage() {
    return cy.get("H1");
  }

  getLoginButton() {
    return cy.contains('button', 'Login');
  }
}

module.exports = new LandingPage();