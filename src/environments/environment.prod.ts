const baseUrl = 'http://18.185.136.80:2368';

export const environment = {
  production: false,
  api: {
    baseUrl,
    tokensApi: `${baseUrl}/api/v1/tokens`,
    usersApi: `${baseUrl}/api/v1/users`,
    workspaceApi: `${baseUrl}/api/v1/workspace`,
    refTreeApi: `${baseUrl}/api/v1/referenceTree`,
  }
};
