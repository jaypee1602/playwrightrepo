const baseUrl = 'http://18.185.136.80:2368';
const apiVersion = 'api/v1';
const apiUrl = `${baseUrl}/${apiVersion}`;


export const environment = {
  production: true,
  api: {
    baseUrl,
    tokensApi: `${apiUrl}/tokens`,
    usersApi: `${apiUrl}/users`,
    workspaceApi: `${apiUrl}/workspace`,
    refTreeApi: `${apiUrl}/referenceObjects`,
    informationUnitsApi: `${apiUrl}/informationUnits`,
    filesApi: `${apiUrl}/files`,
    partyApi: `${apiUrl}/partners`,
    refObjectsApi: `${apiUrl}/referenceObjects`,
  }
};
