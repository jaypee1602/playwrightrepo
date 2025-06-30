# Do24

This project was generated with [Angular CLI](https://github.com/angular/angular-cli).

## Development setup

There are multiple environment variables, that are used in the `src/environments/environment.ts` file, that need to change.
Currently, it seems, that neither changing them in the .env file, nor in the run configuration of the IDE works.
As such you will need to change the values in the `src/environments/environment.ts` file itself.

When setting up the local dev ecosystem, using the `local-dev-deployment` repository, the following things need to be adapted:
- `const baseUrl` needs to have the value `http://localhost:2368`
- `keycloakBaseUrl` needs to have the value `http://localhost:28080/auth`
- `keycloakClientId` needs to have the value `do24test`
- `keycloakClientSecret` needs to have the value, that is written into the `.env` file of the `local-dev-deployment` repository, when the `init-deploy.sh` has been called

## Generate GraphQL types
Generate GraphQL types with a single command.  
Make sure to set the `GITHUB_TOKEN` environment variable — it's required!  
```bash
GITHUB_TOKEN=XXX npm run graphql:generate
```

## Development server

- Run `nvm use` for correct node version if you don't have nvm please install the [package](https://github.com/nvm-sh/nvm#installing-and-updating).
- Run `npm install`
- Run `npm start` for a dev server Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--configuration production` flag for a production build.

## Running unit tests

Run `test` to execute the unit tests via [jest](https://jestjs.io/).

## Lint

Run `ng lint` to check the code quality. <br>
If you're using WebStorm don't forget to enable ESLint (go to Preferences | Languages & Frameworks | JavaScript | Code quality tools | ESLint) and Prettier (go to Preferences | Languages & Frameworks | JavaScript | Prettier).

## NodeJS version

Build and packages are tested to correctly work with NodeJs version `14.15.4`

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).
