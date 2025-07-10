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

## 🔧 Local GraphQL Code Generation (REQUIRED)

> 🚨🚨🚨 It does not work with an SSH token or anything else. Use the instructions in this readme. 🚨🚨🚨

To generate the TypeScript types for our GraphQL schema **locally**, run the following command:

```bash
TOKEN=github_pat_xxx npm run graphql:generate
```

Replace `github_pat_xxx` with your **personal GitHub access token (PAT)**.

**Note:** The generated files are **not committed to Git**, so each developer needs to generate them locally.

🔒 Recommendation: Store your token securely in 1Password and use the CLI:

```bash
op item create \
--title "Github" \
--vault "Employee" \
--category="API Credential" \
"pat_token=github_pat_xxx"
```

```bash
TOKEN="$(op read op://Employee/Github/pat_token)" npm run graphql:generate
```
This keeps the token out of your shell history.

### 🔑 How to create a GitHub Fine-Grained Personal Access Token

1. Go to your GitHub profile → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens**  
   👉 [https://github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens)
2. Click **Generate new token**
3. Choose a name and set an expiration date
4. Under **Resource owner**, select **`Digital-Office-24`**
5. Under **Repositories**, select **`Digital-Office-24/web-backend-ng`**
6. Under **Repository permissions**, set `Contents` to **Read-only**
7. Generate the token and **copy it** – it will only be shown once
8. Use it in the command above like `TOKEN=...`

🚨 The token need to be **approved by an organization admin** before it becomes active. This process can take a few minutes or longer, depending on availability.


### 📦 Usage of Generated Types

From now on, **all GraphQL types** must be imported from:

```ts
import { } from '@app/shared/graphql.generated';
```

Please do **not** redefine or duplicate GraphQL types manually. This ensures consistency and full type safety across the project.

You can also extract the type of individual fields using **indexed access types**, for example:

```ts
type FinancialAssetItem = Pick<FinancialAsset, | 'id' | 'name'>
type AssetId = FinancialAssetItem["id"];
```

This helps keep your types in sync with the schema and avoids unnecessary redundancy.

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
