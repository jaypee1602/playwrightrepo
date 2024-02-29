// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --configuration production` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

// import { DiagLogLevel } from '@opentelemetry/api';

// Don't push changes to this variables
let baseUrl = 'http://localhost:2368';
const traceUrl = 'http://localhost:4318/v1/traces';
const apiVersion = 'api/v1' || 'api/v1';
const baseTLD = 'localhost:2368';
const wsBaseName = 'ws://';

const getApiUrl = ()   => {
  const namespaceId = localStorage.getItem('tenant');
  return env.API_URL || baseUrl + '/b-'+namespaceId + '.proxy/' + apiVersion;
};

const getGraphqlUrl = ()   => {
  const namespaceId = localStorage.getItem('tenant');
  return env.API_URL || baseUrl + '/b-'+namespaceId + '.proxy';
};

const getWSUrl = () => {
  return env.API_URL || `${wsBaseName}${baseTLD}/ws`;
};

export const environment = {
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
    };
  },
  // Don't push changes to this variables
  keycloak: {
    keycloakBaseUrl: 'http://localhost:28080/auth',
    keycloakClientId: 'do24test',
    keycloakClientSecret: 'e6f49379-2e28-4db4-a148-15532f0a1172',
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
