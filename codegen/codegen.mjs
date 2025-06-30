import { generate } from '@graphql-codegen/cli';
import { writeFileSync } from 'fs';
import fetch from 'node-fetch';

const token = process.env.GITHUB_TOKEN;
if (!token) {
    console.error('❌ GITHUB_TOKEN is missing in environment variables.');
    process.exit(1);
}

const ref = process.env.SOURCE_REF;
if (!ref) {
    console.error('❌ SOURCE_REF is missing in environment variables.');
    process.exit(1);
}

const schemaUrl = `https://raw.githubusercontent.com/Digital-Office-24/web-backend-ng/${ref}/app/spring-graphql/src/main/resources/graphql/schema.graphqls?token=${token}`;
const schemaFile = 'schema.graphqls';

async function downloadSchema() {
    console.log(`⬇️  Fetching schema from: ${schemaUrl}`);
    const res = await fetch(schemaUrl);

    if (!res.ok) {
        console.error(`❌ Failed to fetch schema: ${res.status} ${res.statusText}`);
        process.exit(1);
    }

    const schema = await res.text();
    writeFileSync(schemaFile, schema);
    console.log(`✅ Schema saved as ${schemaFile}`);
}

async function runCodegen() {
    const config = {
        schema: schemaFile,
        generates: {
            './src/app/shared/graphql.generated.ts': {
                overwrite: true,
                plugins: [
                    'typescript',
                    'typescript-operations',
                    'typescript-apollo-angular',
                ],
                config: {
                    maybeValue: 'T',
                    inputMaybeValue: 'T | null | undefined',
                },
            },
        },
    };

    console.log('⚙️  Running GraphQL Codegen...');
    await generate(config, true);
    console.log('✅ Codegen complete.');
}

(async () => {
    await downloadSchema();
    await runCodegen();
})();
