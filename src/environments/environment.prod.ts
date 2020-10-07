const baseUrl = env.BASE_URL || 'http://18.196.100.136:2368';
const apiVersion = env.API_VERSION || 'api/v1';
const apiUrl = env.API_URL || `${baseUrl}/${apiVersion}`;

export const environment = {
  production: true,
  api: {
    baseUrl,
    accountsApi: `${apiUrl}/accounts`,
    tokensApi: `${apiUrl}/tokens`,
    usersApi: `${apiUrl}/users`,
    userRightsApi: `${apiUrl}/userRights`,
    workspaceApi: `${apiUrl}/workspace`,
    informationUnitsApi: `${apiUrl}/informationUnits`,
    filesApi: `${apiUrl}/files`,
    refObjectsApi: `${apiUrl}/referenceObjects`,
    banksApi: `${apiUrl}/banks`,
    matchingApi: `${apiUrl}/txMatchings`,
    journalEntriesApi: `${apiUrl}/journalEntries`,
    partnersApi: `${apiUrl}/partners`,
    bankAccountsApi: `${apiUrl}/bankAccounts`,
    cashBooksApi: `${apiUrl}/cashBooks`,
    widgetsApi: `${apiUrl}/settings/dashBoard/widgets`,
    paymentsApi: `${apiUrl}/payments`,
  }
};
