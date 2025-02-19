import {login} from "../../support/commands";

describe('Login Page', () => {
  beforeEach(() => {
    login()
  })
  it('login works', () => {
    cy.get('.ng-star-inserted');
  })
})
