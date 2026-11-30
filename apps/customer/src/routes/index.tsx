import type { RouteObject } from 'react-router'

import { GuestRoute, SessionRoute } from '@bishy/dashboard'

import { profileQuery } from '@/profileQuery'
import { accountRoutes } from '@/routes/account'
import { coreRoutes } from '@/routes/core'
import { friendRoutes } from '@/routes/friends'
import { gateRoutes } from '@/routes/gates'
import { guestRoutes } from '@/routes/guest'
import { instrumentRoutes } from '@/routes/instruments'
import { moneyRoutes } from '@/routes/money'
import { rewardRoutes } from '@/routes/rewards'
import { supportRoutes } from '@/routes/support'
import { CustomerLayout } from '@/shell/CustomerLayout'
import { ProfileGate } from '@/shell/ProfileGate'

const sessionRoutes: RouteObject[] = [
    ...coreRoutes,
    ...moneyRoutes,
    ...instrumentRoutes,
    ...accountRoutes,
    ...supportRoutes,
    ...friendRoutes,
    ...rewardRoutes,
]

export const appRoutes: RouteObject[] = [
    {
        children: guestRoutes,
        element: <GuestRoute profileQuery={profileQuery} />,
    },
    {
        children: [
            {
                children: [
                    ...gateRoutes,
                    { children: sessionRoutes, element: <CustomerLayout /> },
                ],
                element: <ProfileGate />,
            },
        ],
        element: <SessionRoute profileQuery={profileQuery} />,
    },
]
