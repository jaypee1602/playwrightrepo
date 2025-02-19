# Cypress

## Run tests locally

Run all tests with default config

```npx cypress run```

Run tests in a specific directory (for parallel use) with dev config

```npx cypress run --spec "cypress/e2e/001-login/**/*" --env configFile=dev```

## Open test suite locally

```npx cypress open```

## Run tests in docker container

```docker run -it -v $PWD:/e2e -w /e2e --name cypress --add-host host.docker.internal:host-gateway cypress/included --spec "cypress/e2e/001-login/*" --env configFile=dev```
