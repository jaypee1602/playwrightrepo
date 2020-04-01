const baseUrl = env.BASE_URL || 'http://18.185.136.80:2368';
const apiVersion = env.API_VERSION || 'api/v1';
const apiUrl = env.API_URL || `${baseUrl}/${apiVersion}`;

export const environment = {
  production: true,
  api: {
    baseUrl,
    tokensApi: `${apiUrl}/tokens`,
    usersApi: `${apiUrl}/users`,
    userRightsApi: `${apiUrl}/userRights`,
    workspaceApi: `${apiUrl}/workspace`,
    refTreeApi: `${apiUrl}/referenceObjects`,
    informationUnitsApi: `${apiUrl}/informationUnits`,
    filesApi: `${apiUrl}/files`,
    partyApi: `${apiUrl}/partners`,
    refObjectsApi: `${apiUrl}/referenceObjects`,
    banksApi: `${apiUrl}/banks`,
    paymentAccountsApi: `${apiUrl}/paymentAccounts`,
    matchingApi: `${apiUrl}/txMatchings`,
    journalEntriesApi: `${apiUrl}/journalEntries`,
    creditorsApi: `${apiUrl}/creditors`,
    debtorsApi: `${apiUrl}/debtors`,
  }
};
