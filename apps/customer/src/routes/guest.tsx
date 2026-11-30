import type { RouteObject } from 'react-router'

import { LOGIN_PATH } from '@bishy/dashboard'

import { CustomerLogin } from '@/shell/CustomerLogin'

export const guestRoutes: RouteObject[] = [
    { element: <CustomerLogin />, path: LOGIN_PATH },
]
