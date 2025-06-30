// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --configuration production` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

// import { DiagLogLevel } from '@opentelemetry/api';

// Don't push changes to this variables
const baseUrl = '${BACKEND_BASE_URL}' || 'http://18.196.100.136:2368';
const traceUrl = 'http://localhost:4318/v1/traces';
const apiVersion1 = '${BACKEND_API_VERSION}' || 'api/v1';
const apiVersion2 = '${BACKEND_API_VERSION_V2}' || 'api/v2';
const baseTLD = '${BACKEND_BASE_TLD}';
const wsBaseName = '${BACKEND_WS_BASE_NAME}';
const telemetryUrl = '${TELEMETRY_URL}';
const telemetryTracing = '${TELEMETRY_TRACING}';
const deployEnvironment = 'local';

const getApiUrl = (isV1 = true) => {
  const namespaceId = localStorage.getItem('tenant');
  const apiVersion = isV1 ? apiVersion1 : apiVersion2;
  return env.API_URL || baseUrl + '/b-' + namespaceId + '.proxy/' + apiVersion;
};

const getGraphqlUrl = () => {
  const namespaceId = localStorage.getItem('tenant');
  return env.API_URL || baseUrl + '/b-' + namespaceId + '.proxy';
};

const getWSUrl = () => {
  return env.API_URL || `${wsBaseName}${baseTLD}/ws`;
};

const getTelemetryUrl = () => {
  return telemetryUrl;
};

const tracingEnabled = () => {
  return telemetryTracing === true || telemetryTracing === "true" || telemetryTracing === "yes"
}

export const environment = {
  environment: deployEnvironment,
  production: false,
  // openTelemetryConfig: {
  //   commonConfig: {
  //     console: true,
  //     production: false,
  //     serviceName: 'web-frontend',
  //     logBody: true,
  //     probabilitySampler: '1',
  //     logLevel: DiagLogLevel.ALL
  //   },
  //   otelcolConfig: {
  //     url: traceUrl,
  //   },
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
      callbackUrlBasePath: `${getApiUrl()}/public/finApi/callbacks`,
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
  // Don't push changes to this variables
  keycloak: {
    keycloakBaseUrl: '${KEYCLOAK_BASE_URL}',
    keycloakClientId: '${KEYCLOAK_CLIENT_ID}',
  },
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
