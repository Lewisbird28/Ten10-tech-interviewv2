class LoginPage {
  visit() {
    cy.visit("http://3.8.242.61/Account/Login");
  }
  getusername() {
    return cy.get('input#UserName').type('Username');
  }

  getpassword() {
    return cy.get('input#Password').type('Password');
  }

  getLoginButton() {
    return cy.contains('button', 'Log in');
  }
}

module.exports = new LoginPage();
