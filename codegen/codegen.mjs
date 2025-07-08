import { generate } from '@graphql-codegen/cli';
import { writeFileSync } from 'fs';
import fetch from 'node-fetch';

import { config } from 'dotenv';
config();

const token = process.env.TOKEN;
if (!token) {
    console.error('❌ TOKEN is missing in environment variables.');
    process.exit(1);
}

const ref = process.env.SOURCE_REF;
if (!ref) {
    console.error('❌ SOURCE_REF is missing in environment variables.');
    process.exit(1);
}

const owner = 'Digital-Office-24';
const repo = 'web-backend-ng';
const filePath = 'app/spring-graphql/src/main/resources/graphql/schema.graphqls';
const schemaFile = 'schema.graphqls';

const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}?ref=${ref}`;

async function downloadSchema() {
    console.log(`⬇️  Fetching schema via GitHub API from: ${apiUrl}`);
    const res = await fetch(apiUrl, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github.raw'
        }
    });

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
