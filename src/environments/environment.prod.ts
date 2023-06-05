import { DiagLogLevel } from '@opentelemetry/api';

let baseUrl = '${BACKEND_BASE_URL}';
const baseName = '${BACKEND_BASE_NAME}';
const baseTLD = '${BACKEND_BASE_TLD}';
const apiVersion = '${BACKEND_API_VERSION}' || 'api/v1';
const traceUrl = '';

const getApiUrl = () => {
  const namespaceId = localStorage.getItem('tenant');
  console.warn('namespaceId', namespaceId);
  console.warn('baseName', baseName);
  console.warn('baseUrl', baseUrl);
  if (baseUrl == 'FAKE_NOT_IN_USE' || namespaceId) {
    baseUrl = baseName + '-' + namespaceId + '.' + baseTLD;
  }
  console.warn('baseUrl', baseUrl);
  return env.API_URL || baseUrl + '/' + apiVersion;
};

export const environment = {
  production: true,
  openTelemetryConfig: {
    commonConfig: {
      console: false,
      production: true,
      serviceName: 'web-frontend',
      logBody: true,
      probabilitySampler: '1',
      logLevel: DiagLogLevel.ALL
    }
  },
  api() {
    return {
      baseUrl,
      accountsApi: `${getApiUrl()}/accounts`,
      usersApi: `${getApiUrl()}/users`,
      userRightsApi: `${getApiUrl()}/userRights`,
      informationUnitsApi: `${getApiUrl()}/informationUnits`,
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
      transactionAssignsApi: `${getApiUrl()}/transactionAssigns`,
      paymentInstanceAPI: `${getApiUrl()}/paymentInstances`,
    };
  },
  keycloak: {
    keycloakBaseUrl: '${KEYCLOAK_BASE_URL}',
    keycloakClientId: '${KEYCLOAK_CLIENT_ID}',
    keycloakClientSecret: '${KEYCLOAK_CLIENT_SECRET}',
  },
};
