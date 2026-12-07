import { defineConfig, type UserConfig } from '@hey-api/openapi-ts'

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

const SHELL_OPERATIONS = [
    'GET /Brand/Users/Profile',
    'GET /Common/Notifications',
    'GET /Common/Notifications/UnreadCount',
    'GET /Customer/Users/Profile',
    'GET /Employee/CallRequests/New/Count',
    'GET /Employee/Feedbacks/Unresolved/Count',
    'GET /Employee/Users/Profile',
    'POST /Auth/ForgotPassword',
    'POST /Auth/ForgotPassword/Verify',
    'POST /Auth/Login',
    'POST /Auth/Login/Verify',
    'POST /Auth/ResendVerifyCode',
    'PUT /Auth/ResetPassword',
    'PUT /Common/Notifications/UpdateAsRead',
]

const input = {
    fetch: {
        headers: {
            Accept: 'application/json',
            Authorization: `Basic ${basic}`,
        },
    },
    path: SPEC_URL,
}

const plugins = [
    { enums: 'javascript', name: '@hey-api/typescript' },
    { baseUrl: false, name: '@hey-api/client-fetch' },
    {
        name: '@hey-api/sdk',
        operations: { strategy: 'flat' },
        validator: true,
    },
    {
        $resolvers: {
            string(ctx) {
                if (ctx.schema.format === 'uuid') {
                    ctx.nodes.format = () =>
                        ctx.$(ctx.plugin.imports.z).attr('guid').call()
                }
            },
        },
        compatibilityVersion: 4,
        name: 'zod',
    },
    {
        infiniteQueryOptions: true,
        mutationOptions: true,
        name: '@tanstack/react-query',
        queryOptions: true,
    },
] satisfies UserConfig['plugins']

export default defineConfig([
    { input, output: { path: './src/generated' }, plugins },
    {
        input,
        output: { path: './src/generated-shell' },
        parser: { filters: { operations: { include: SHELL_OPERATIONS } } },
        plugins,
    },
])
