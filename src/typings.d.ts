declare var env: Env;

interface Env {
  BASE_URL: string;
  API_VERSION: string;
  API_URL: string;
  KEYCLOAK_BASE_URL: string,
  KEYCLOAK_CLIENT_ID: string,
  KEYCLOAK_CLIENT_SECRET: string,
  KEYCLOAK_REALM: string
}

interface GlobalEnvironment {
  env: Env;
}


