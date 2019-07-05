// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

const baseUrl = 'http://localhost:2368';

export const environment = {
  production: false,
  api: {
    baseUrl,
    tokensApi: `${baseUrl}/api/v1/tokens`,
    usersApi: `${baseUrl}/api/v1/users`,
    workspaceApi: `${baseUrl}/api/v1/mandator`,
    refTreeApi: `${baseUrl}/api/v1/referenceTree`,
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
