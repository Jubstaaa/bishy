import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

import { CHANGE_PIN_PATH, VERIFY_ADDRESS_PATH } from '@/shell/gatePaths'

const ChangeExpiredPinPage = lazyPage(
    () => import('@/pages/verify/ChangeExpiredPinPage'),
    'ChangeExpiredPinPage'
)
const VerifyAddressPage = lazyPage(
    () => import('@/pages/verify/VerifyAddressPage'),
    'VerifyAddressPage'
)

export const gateRoutes: RouteObject[] = [
    { element: <ChangeExpiredPinPage />, path: CHANGE_PIN_PATH },
    { element: <VerifyAddressPage />, path: VERIFY_ADDRESS_PATH },
]
