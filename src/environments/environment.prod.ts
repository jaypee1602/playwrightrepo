let baseUrl = '${BACKEND_BASE_URL}';
const baseName = '${BACKEND_BASE_NAME}';
const baseTLD = '${BACKEND_BASE_TLD}';
const apiVersion = '${BACKEND_API_VERSION}' || 'api/v1';

const getApiUrl = () => {
  // eslint-disable-next-line
  if (baseUrl == 'FAKE_NOT_IN_USE') {
    const namespaceId = localStorage.getItem('tenant');
    baseUrl = baseName + '-' + namespaceId + '.' + baseTLD; // eslint-disable-line
  }
  return env.API_URL || baseUrl + '/' + apiVersion; // eslint-disable-line
};

export const environment = {
  production: true,
  api() {
    return {
      baseUrl,
      accountsApi: `${getApiUrl()}/accounts`,
      usersApi: `${getApiUrl()}/users`,
      userRightsApi: `${getApiUrl()}/userRights`,
      informationUnitsApi: `${getApiUrl()}/informationUnits`,
      journalEntryExportContainers: `${getApiUrl()}/journalEntryExportContainers`,
      filesApi: `${getApiUrl()}/files`,
      refObjectsApi: `${getApiUrl()}/referenceObjects`,
      banksApi: `${getApiUrl()}/banks`,
      matchingApi: `${getApiUrl()}/matchings`,
      journalEntriesApi: `${getApiUrl()}/journalEntries`,
      partnersApi: `${getApiUrl()}/partners`,
      bankAccountsApi: `${getApiUrl()}/bankAccounts`,
      cashBooksApi: `${getApiUrl()}/cashBooks`,
      widgetsApi: `${getApiUrl()}/settings/dashboard/widgets`,
      paymentsApi: `${getApiUrl()}/payments`,
      importMappingsApi: `${getApiUrl()}/importMappings`,
      journalEntryImportContainersApi: `${getApiUrl()}/journalEntryImportContainers`,
    };
  },
  keycloak: {
    keycloakBaseUrl: '${KEYCLOAK_BASE_URL}',
    keycloakClientId: '${KEYCLOAK_CLIENT_ID}',
    keycloakClientSecret: '${KEYCLOAK_CLIENT_SECRET}',
  },
};
