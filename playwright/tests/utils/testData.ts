export const USERS = {
  valid: {
    username: process.env.VALID_USERNAME!,
    password: process.env.VALID_PASSWORD!,
  },
  invalid: {
    username: 'invalid@domain.com',
    password: 'wrongpassword'
  }
};

export const companyUnit = {
  username: 'test@do24.eu',
  //password: 'dgc_svc_bJvNma4_AB',   // develop
  password: 'dgc_svc_bJvNma4_AB',
  workspace: 'Test QA & Partner',
  
  companyName: 'Test Unternehmen',

  finApiUser: 'demo',
  finApiPass: 'demo',
  importedAccountName: 'Main-TestAccount',

  ownerUser: {
    lastName: 'Test',
    firstName: 'User',
    email: 'testuser@do24.eu'
  }
};
