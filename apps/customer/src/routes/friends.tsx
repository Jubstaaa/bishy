import type { RouteObject } from 'react-router'

import { Navigate } from 'react-router'

import { TransferLink } from '@/friends/TransferLink'
import { BlockedUserDetailPage } from '@/pages/blocked/BlockedUserDetailPage'
import { BlockedUsersPage } from '@/pages/blocked/BlockedUsersPage'
import { AddFriendPage } from '@/pages/friends/AddFriendPage'
import { FriendsPage } from '@/pages/friends/FriendsPage'
import { InviteFriendPage } from '@/pages/friends/InviteFriendPage'
import { MyQrPage } from '@/pages/friends/MyQrPage'
import { PayWithQrPage } from '@/pages/pay/PayWithQrPage'

export const friendRoutes: RouteObject[] = [
    { element: <FriendsPage />, path: '/friends' },
    { element: <AddFriendPage />, path: '/friends/new' },
    { element: <InviteFriendPage />, path: '/friends/invite' },
    { element: <MyQrPage />, path: '/friends/qr' },
    { element: <BlockedUsersPage />, path: '/blocked' },
    { element: <BlockedUserDetailPage />, path: '/blocked/:id' },
    { element: <PayWithQrPage />, path: '/pay/qr' },
    { element: <TransferLink />, path: '/transfer/:code' },
    { element: <Navigate replace to="/" />, path: '/invitation/:code' },
]
