import type { RouteObject } from 'react-router'

import { FORGOT_PATH, LOGIN_PATH } from '@bishy/dashboard'

import { RegisterPage } from '@/pages/register/RegisterPage'
import { CustomerForgotPin } from '@/shell/CustomerForgotPin'
import { CustomerLogin } from '@/shell/CustomerLogin'

export const guestRoutes: RouteObject[] = [
    { element: <CustomerLogin />, path: LOGIN_PATH },
    { element: <CustomerForgotPin />, path: FORGOT_PATH },
    { element: <RegisterPage />, path: '/register' },
]
