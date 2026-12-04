import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const AccountPage = lazyPage(
    () => import('@/pages/account/account-page'),
    'AccountPage'
)
const AgreementsPage = lazyPage(
    () => import('@/pages/account/agreements-page'),
    'AgreementsPage'
)
const ChangeEmailPage = lazyPage(
    () => import('@/pages/account/change-email-page'),
    'ChangeEmailPage'
)
const ChangePhonePage = lazyPage(
    () => import('@/pages/account/change-phone-page'),
    'ChangePhonePage'
)
const ProfilePage = lazyPage(
    () => import('@/pages/profile/profile-page'),
    'ProfilePage'
)
const VerifyEmailPage = lazyPage(
    () => import('@/pages/verify/verify-email-page'),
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
