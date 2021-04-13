let baseUrl = '${BACKEND_BASE_URL}';
const baseName = '${BACKEND_BASE_NAME}';
const baseTLD = '${BACKEND_BASE_TLD}';
const apiVersion = '${BACKEND_API_VERSION}' || 'api/v1';

const getApiUrl = () => {
  if (!baseUrl) {
    const namespaceId = localStorage.getItem('tenant');
    console.log('namespaceId', namespaceId);
    baseUrl = baseName + '-' + namespaceId + '.' + baseTLD; // eslint-disable-line
    console.log('baseUrl', baseUrl);
  }
  return env.API_URL || baseUrl + '/' + apiVersion; // eslint-disable-line
};

export const environment = {
  production: true,
  api() {
    return {
      baseUrl,
      accountsApi: `${getApiUrl()}/accounts`,
      tokensApi: `${getApiUrl()}/tokens`,
      usersApi: `${getApiUrl()}/users`,
      userRightsApi: `${getApiUrl()}/userRights`,
      workspaceApi: `${getApiUrl()}/workspace`,
      informationUnitsApi: `${getApiUrl()}/informationUnits`,
      journalEntryExportContainers: `${getApiUrl()}/journalEntryExportContainers`,
      filesApi: `${getApiUrl()}/files`,
      refObjectsApi: `${getApiUrl()}/referenceObjects`,
      banksApi: `${getApiUrl()}/banks`,
      matchingApi: `${getApiUrl()}/txMatchings`,
      journalEntriesApi: `${getApiUrl()}/journalEntries`,
      partnersApi: `${getApiUrl()}/partners`,
      bankAccountsApi: `${getApiUrl()}/bankAccounts`,
      cashBooksApi: `${getApiUrl()}/cashBooks`,
      widgetsApi: `${getApiUrl()}/settings/dashboard/widgets`,
      paymentsApi: `${getApiUrl()}/payments`,
    };
  },
  keycloak: {
    keycloakBaseUrl: '${KEYCLOAK_BASE_URL}',
    keycloakClientId: '${KEYCLOAK_CLIENT_ID}',
    keycloakClientSecret: '${KEYCLOAK_CLIENT_SECRET}',
  },
};

console.log('environment', environment);
