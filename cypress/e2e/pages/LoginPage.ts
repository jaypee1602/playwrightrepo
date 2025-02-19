export function logInDefaultUser() {
  const url = Cypress.env('url');
  const user = Cypress.env('user');
  const password = Cypress.env('password');
  cy.visit(url);
  cy.get('#username').type(user);
  cy.get('#password').type(password);
  cy.get('#kc-login').click();
}
