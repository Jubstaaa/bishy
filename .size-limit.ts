import { sizeLimit } from '@jubstaa/config/size-limit'

export default sizeLimit({
    'backoffice': {
        limit: '550 kB',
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
        limit: '600 kB',
        path: [
            'apps/customer/dist/assets/*.js',
            'apps/customer/dist/assets/*.css',
        ],
    },
    'merchant': {
        limit: '490 kB',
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
