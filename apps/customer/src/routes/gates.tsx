import type { RouteObject } from 'react-router'

import { ChangeExpiredPinPage } from '@/pages/verify/ChangeExpiredPinPage'
import { VerifyAddressPage } from '@/pages/verify/VerifyAddressPage'
import { CHANGE_PIN_PATH, VERIFY_ADDRESS_PATH } from '@/shell/gatePaths'

export const gateRoutes: RouteObject[] = [
    { element: <ChangeExpiredPinPage />, path: CHANGE_PIN_PATH },
    { element: <VerifyAddressPage />, path: VERIFY_ADDRESS_PATH },
]
