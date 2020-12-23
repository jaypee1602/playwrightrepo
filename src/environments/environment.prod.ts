let baseUrl = '${BACKEND_BASE_URL}';
const baseName = '${BACKEND_BASE_NAME}';
const baseTLD = '${BACKEND_BASE_TLD}';
const apiVersion = '${BACKEND_API_VERSION}' || 'api/v1';

const getApiUrl = () => {
  if (!baseUrl) {
    const namespaceId = localStorage.getItem('tenant');
    console.log('namespaceId', namespaceId);
    baseUrl = `${baseName}-${namespaceId}.${baseTLD}`;
    console.log('baseUrl', baseUrl);
  }
  return env.API_URL || `${baseUrl}/${apiVersion}`;
};

export const environment = {
  production: true,
  get api() {
    const apiUrl = getApiUrl();
    return ({
      baseUrl,
      accountsApi: `${apiUrl}/accounts`,
      tokensApi: `${apiUrl}/tokens`,
      usersApi: `${apiUrl}/users`,
      userRightsApi: `${apiUrl}/userRights`,
      workspaceApi: `${apiUrl}/workspace`,
      informationUnitsApi: `${apiUrl}/informationUnits`,
      journalEntryExportContainers: `${apiUrl}/journalEntryExportContainers`,
      filesApi: `${apiUrl}/files`,
      refObjectsApi: `${apiUrl}/referenceObjects`,
      banksApi: `${apiUrl}/banks`,
      matchingApi: `${apiUrl}/txMatchings`,
      journalEntriesApi: `${apiUrl}/journalEntries`,
      partnersApi: `${apiUrl}/partners`,
      bankAccountsApi: `${apiUrl}/bankAccounts`,
      cashBooksApi: `${apiUrl}/cashBooks`,
      widgetsApi: `${apiUrl}/settings/dashboard/widgets`,
      paymentsApi: `${apiUrl}/payments`,
    });
  },
  keycloak: {
    keycloakBaseUrl: '${KEYCLOAK_BASE_URL}',
    keycloakClientId: '${KEYCLOAK_CLIENT_ID}',
    keycloakClientSecret: '${KEYCLOAK_CLIENT_SECRET}'
  }
};

console.log('environment', environment);
