import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'
import { Navigate } from 'react-router'

import { TransferLink } from '@/friends/TransferLink'

const BlockedUserDetailPage = lazyPage(
    () => import('@/pages/blocked/BlockedUserDetailPage'),
    'BlockedUserDetailPage'
)
const BlockedUsersPage = lazyPage(
    () => import('@/pages/blocked/BlockedUsersPage'),
    'BlockedUsersPage'
)
const AddFriendPage = lazyPage(
    () => import('@/pages/friends/AddFriendPage'),
    'AddFriendPage'
)
const FriendsPage = lazyPage(
    () => import('@/pages/friends/FriendsPage'),
    'FriendsPage'
)
const InviteFriendPage = lazyPage(
    () => import('@/pages/friends/InviteFriendPage'),
    'InviteFriendPage'
)
const MyQrPage = lazyPage(() => import('@/pages/friends/MyQrPage'), 'MyQrPage')
const PayWithQrPage = lazyPage(
    () => import('@/pages/pay/PayWithQrPage'),
    'PayWithQrPage'
)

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
