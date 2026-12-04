import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

import { CHANGE_PIN_PATH, VERIFY_ADDRESS_PATH } from '@/shell/gate-paths'

const ChangeExpiredPinPage = lazyPage(
    () => import('@/pages/verify/change-expired-pin-page'),
    'ChangeExpiredPinPage'
)
const VerifyAddressPage = lazyPage(
    () => import('@/pages/verify/verify-address-page'),
    'VerifyAddressPage'
)

export const gateRoutes: RouteObject[] = [
    { element: <ChangeExpiredPinPage />, path: CHANGE_PIN_PATH },
    { element: <VerifyAddressPage />, path: VERIFY_ADDRESS_PATH },
]
