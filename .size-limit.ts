import { sizeLimit } from '@jubstaa/config/size-limit'

export default sizeLimit({
    'backoffice': {
        limit: '390 kB',
        path: [
            'apps/backoffice/dist/assets/{index,vendor-*,copy,rolldown-runtime}*.js',
            'apps/backoffice/dist/assets/*.css',
        ],
    },
    'backoffice (all chunks)': {
        limit: '610 kB',
        path: [
            'apps/backoffice/dist/assets/*.js',
            'apps/backoffice/dist/assets/*.css',
        ],
    },
    'customer': {
        limit: '340 kB',
        path: [
            'apps/customer/dist/assets/{index,vendor-*,copy,rolldown-runtime}*.js',
            'apps/customer/dist/assets/*.css',
        ],
    },
    'customer (all chunks)': {
        limit: '650 kB',
        path: [
            'apps/customer/dist/assets/*.js',
            'apps/customer/dist/assets/*.css',
        ],
    },
    'merchant': {
        limit: '365 kB',
        path: [
            'apps/merchant/dist/assets/{index,vendor-*,copy,dist,sdk.gen,react-query.gen,label,rolldown-runtime}*.js',
            'apps/merchant/dist/assets/*.css',
        ],
    },
    'merchant (all chunks)': {
        limit: '485 kB',
        path: [
            'apps/merchant/dist/assets/*.js',
            'apps/merchant/dist/assets/*.css',
        ],
    },
    'web': {
        limit: '690 kB',
        path: [
            'apps/web/out/_next/static/**/*.js',
            'apps/web/out/_next/static/**/*.css',
        ],
    },
})
