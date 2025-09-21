const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const LandingPage = require("../../pages/LandingPage");
const LoginPage = require("../../pages/LoginPage");
const ICPage = require("../../pages/ICPage");

Given("I have loaded the ten10 page", () => {
  LandingPage.visit();
});

Then("I should see the welcome message", () => {
  LandingPage.getWelcomeMessage().should("be.visible");
});

Then("I should see the login button", () => {
  LandingPage.getLoginButton().should("be.visible");
});

When("I click the login button", () => {
  LandingPage.getLoginButton().click();
});

Then("I should be taken to the login page", () => {
  LoginPage.visit();
});

When("I enter correct credentials and click log in", () => {
  LoginPage.getusername();
  LoginPage.getpassword();
  LoginPage.getLoginButton().click();
});

Then("I see the InterestCalculator Page", () => {
  ICPage.assertOnPage();
});

When("I click the log out button", () => {
  ICPage.getLogoutButton().click(); 
});

Then("I am logged out", () => {
  LoginPage.visit(); 
});

Given("I have logged in with a valid user", () => {
  LoginPage.visit();
  LoginPage.getusername();
  LoginPage.getpassword();
  LoginPage.getLoginButton().click();
});

Then("the header and title are correct", () => {
  cy.get("h1").should("contain.text", "Interest Calculator");
});

Then("the principal amount is set to {int}", (principal) => {
  ICPage.getPrincipalAmount().should("have.text", principal.toString());
});

Then("the InterestRate amount is set to default", () => {
  cy.get("#dropdownMenuButton").should("contain.text", `Select Interest Rate`);
});

When("I change the interest rate to {int}", (rate) => {
  ICPage.selectInterestRate(rate); 
});

Then("the Interest Rate amount is set to {int}", (rate) => {
  cy.get("#dropdownMenuButton").should("contain.text", `Selected Rate: ${rate}%`);
});

Then("the Duration amount is set to {string}", (duration) => {
  cy.get("#durationList .active")
    .should("have.attr", "data-value", duration);
});

Then("Consent box is unchecked", () => {
  ICPage.getConsentCheckbox().should("not.be.checked");
});

When("I select {string} as the duration", (option) => { 
  ICPage.selectDuration(option);
});

When("I change the principal amount to {int}", (principal) => {
  ICPage.setPrincipalAmount(principal); 
});

