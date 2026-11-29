import { defineConfig } from '@hey-api/openapi-ts'

export default defineConfig({
    input: './openapi.json',
    output: { path: './src/generated' },
    plugins: [
        '@hey-api/typescript',
        '@hey-api/client-fetch',
        { name: '@hey-api/sdk', operations: { strategy: 'flat' } },
        { compatibilityVersion: 4, name: 'zod' },
        '@tanstack/react-query',
    ],
})
