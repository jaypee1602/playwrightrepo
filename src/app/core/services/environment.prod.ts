const baseUrl = 'http://18.185.136.80:2368';

export const environment = {
  production: false,
  api: {
    tokensApi: `${baseUrl}/api/v1/tokens`,
    usersApi: `${baseUrl}/api/v1/users`
  }
};
