import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const AccountPage = lazyPage(
    () => import('@/pages/account/AccountPage'),
    'AccountPage'
)
const AgreementsPage = lazyPage(
    () => import('@/pages/account/AgreementsPage'),
    'AgreementsPage'
)
const ChangeEmailPage = lazyPage(
    () => import('@/pages/account/ChangeEmailPage'),
    'ChangeEmailPage'
)
const ChangePhonePage = lazyPage(
    () => import('@/pages/account/ChangePhonePage'),
    'ChangePhonePage'
)
const ProfilePage = lazyPage(
    () => import('@/pages/profile/ProfilePage'),
    'ProfilePage'
)
const VerifyEmailPage = lazyPage(
    () => import('@/pages/verify/VerifyEmailPage'),
    'VerifyEmailPage'
)

export const accountRoutes: RouteObject[] = [
    { element: <ProfilePage />, path: '/profile' },
    { element: <AccountPage />, path: '/profile/account' },
    { element: <ChangePhonePage />, path: '/profile/phone' },
    { element: <ChangeEmailPage />, path: '/profile/email' },
    { element: <VerifyEmailPage />, path: '/profile/verify-email' },
    { element: <AgreementsPage />, path: '/profile/agreements' },
]
