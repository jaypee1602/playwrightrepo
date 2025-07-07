let baseUrl = '${BACKEND_BASE_URL}';
let baseWSUrl = '${BACKEND_BASE_URL}';
const baseName = '${BACKEND_BASE_NAME}';
const baseTLD = '${BACKEND_BASE_TLD}';
const apiVersion1 = '${BACKEND_API_VERSION}';
const apiVersion2 = '${BACKEND_API_VERSION_V2}';
const wsBaseName = '${BACKEND_WS_BASE_NAME}';
const telemetryUrl = '${TELEMETRY_URL}';
const deployEnvironment = '${ENVIRONMENT}';
const tracing: any = '${TRACING_ENABLED}';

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

const isTracingEnabled = () => {
  return tracing === 'yes' || tracing === 'true' || tracing === true;
};

export const environment = {
  environment: deployEnvironment,
  production: true,

  tracing: {
    enabled: isTracingEnabled(),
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
      actionItemsApi: `${getApiUrl()}/actionItems`,
      dashboardApi: `${getApiUrl()}/dashboard`,
      financialAssetsApi: `${getApiUrl()}/financialAssets`,
      ws: getWSUrl(),
      graphqlApi: `${getGraphqlUrl()}/graphql`,
      telemetry: getTelemetryUrl(),
      businessPerformanceAnalyticsApi: `${getApiUrl(false)}/businessPerformanceAnalytics`,
      keycloakRequestChunk: 'auth/realms/master',
    };
  },
  keycloak: {
    keycloakBaseUrl: '${KEYCLOAK_BASE_URL}',
    keycloakClientId: '${KEYCLOAK_CLIENT_ID}',
  },
};
