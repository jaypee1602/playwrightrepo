// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

const baseUrl = env.BASE_URL || 'http://localhost:2368';
const apiVersion = env.API_VERSION || 'api/v1';
const apiUrl = env.API_URL || `${baseUrl}/${apiVersion}`;

export const environment = {
  production: false,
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

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
