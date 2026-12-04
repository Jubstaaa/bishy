import type { RouteObject } from 'react-router'

import { FORGOT_PATH, LOGIN_PATH } from '@bishy/dashboard'

import { CustomerForgotPin } from '@/shell/customer-forgot-pin'
import { CustomerLogin } from '@/shell/customer-login'

export const guestRoutes: RouteObject[] = [
    { element: <CustomerLogin />, path: LOGIN_PATH },
    { element: <CustomerForgotPin />, path: FORGOT_PATH },
]
