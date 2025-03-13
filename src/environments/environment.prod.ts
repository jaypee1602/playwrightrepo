// import { DiagLogLevel } from '@opentelemetry/api';

let baseUrl = '${BACKEND_BASE_URL}';
let baseWSUrl = '${BACKEND_BASE_URL}';
const baseName = '${BACKEND_BASE_NAME}';
const baseTLD = '${BACKEND_BASE_TLD}';
const apiVersion1 = '${BACKEND_API_VERSION}';
const apiVersion2 = '${BACKEND_API_VERSION_V2}';
const traceUrl = '';
const wsBaseName = '${BACKEND_WS_BASE_NAME}';
const telemetryUrl = '${TELEMETRY_URL}';
const deployEnvironment = '${ENVIRONMENT}';

const getApiUrl = (isV1 = true) => {
  const namespaceId = localStorage.getItem('tenant');
  if (baseUrl == 'FAKE_NOT_IN_USE' && namespaceId) {
    baseUrl = baseName + '-' + namespaceId + '.' + baseTLD;
  }
  const apiVersion = isV1 ? apiVersion1 : apiVersion2;
  return env.API_URL || baseUrl + '/' + apiVersion;
};

const getGraphqlUrl = () => {
  const namespaceId = localStorage.getItem('tenant');
  if (baseUrl == 'FAKE_NOT_IN_USE' && namespaceId) {
    baseUrl = baseName + '-' + namespaceId + '.' + baseTLD;
  }
  return env.API_URL || baseUrl;
};

const getWSUrl = () => {
  const namespaceId = localStorage.getItem('tenant');
  if (baseWSUrl == 'FAKE_NOT_IN_USE' && namespaceId) {
    baseWSUrl = wsBaseName + '-' + namespaceId + '.' + baseTLD;
  }
  return env.API_URL || baseWSUrl + '/ws';
};

const getTelemetryUrl = () => {
  return telemetryUrl;
};

export const environment = {
  environment: deployEnvironment,
  production: true,
  // openTelemetryConfig: {
  //   commonConfig: {
  //     console: false,
  //     production: true,
  //     serviceName: 'web-frontend',
  //     logBody: true,
  //     probabilitySampler: '1',
  //     logLevel: DiagLogLevel.ALL
  //   }
  // },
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
      actionItemsApi: `${getApiUrl()}/actionItems`,
      dashboardApi: `${getApiUrl()}/dashboard`,
      financialAssetsApi: `${getApiUrl()}/financialAssets`,
      ws: getWSUrl(),
      graphqlApi: `${getGraphqlUrl()}/graphql`,
      telemetry: getTelemetryUrl(),
      businessPerformanceAnalyticsApi: `${getApiUrl(false)}/businessPerformanceAnalytics`,
    };
  },
  keycloak: {
    keycloakBaseUrl: '${KEYCLOAK_BASE_URL}',
    keycloakClientId: '${KEYCLOAK_CLIENT_ID}',
    keycloakClientSecret: '${KEYCLOAK_CLIENT_SECRET}',
  },
};
