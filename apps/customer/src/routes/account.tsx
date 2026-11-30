import type { RouteObject } from 'react-router'

import { AccountPage } from '@/pages/account/AccountPage'
import { AgreementsPage } from '@/pages/account/AgreementsPage'
import { ChangeEmailPage } from '@/pages/account/ChangeEmailPage'
import { ChangePhonePage } from '@/pages/account/ChangePhonePage'
import { ProfilePage } from '@/pages/profile/ProfilePage'
import { VerifyEmailPage } from '@/pages/verify/VerifyEmailPage'

export const accountRoutes: RouteObject[] = [
    { element: <ProfilePage />, path: '/profile' },
    { element: <AccountPage />, path: '/profile/account' },
    { element: <ChangePhonePage />, path: '/profile/phone' },
    { element: <ChangeEmailPage />, path: '/profile/email' },
    { element: <VerifyEmailPage />, path: '/profile/verify-email' },
    { element: <AgreementsPage />, path: '/profile/agreements' },
]
