import { defineConfig } from '@hey-api/openapi-ts'

const SPEC_URL = 'https://api.bishy.com.tr/openapi/v1.json'

const { OPENAPI_BASIC_PASSWORD, OPENAPI_BASIC_USER } = process.env

if (!OPENAPI_BASIC_USER || !OPENAPI_BASIC_PASSWORD) {
    throw new Error(
        'Set OPENAPI_BASIC_USER and OPENAPI_BASIC_PASSWORD (environment or a gitignored .env) to read the backend spec.'
    )
}

const basic = Buffer.from(
    `${OPENAPI_BASIC_USER}:${OPENAPI_BASIC_PASSWORD}`
).toString('base64')

export default defineConfig({
    input: {
        fetch: {
            headers: {
                Accept: 'application/json',
                Authorization: `Basic ${basic}`,
            },
        },
        path: SPEC_URL,
    },
    output: { path: './src/generated' },
    plugins: [
        { enums: 'javascript', name: '@hey-api/typescript' },
        { baseUrl: false, name: '@hey-api/client-fetch' },
        {
            name: '@hey-api/sdk',
            operations: { strategy: 'flat' },
            validator: true,
        },
        { compatibilityVersion: 4, name: 'zod' },
        {
            infiniteQueryOptions: true,
            mutationOptions: true,
            name: '@tanstack/react-query',
            queryOptions: true,
        },
    ],
})
