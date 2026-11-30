import type { RouteObject } from 'react-router'

import { ProfilePage } from '@/pages/profile/ProfilePage'

export const accountRoutes: RouteObject[] = [
    { element: <ProfilePage />, path: '/profile' },
]
