import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'
import { Navigate } from 'react-router'

import { TransferLink } from '@/friends/transfer-link'

const BlockedUserDetailPage = lazyPage(
    () => import('@/pages/blocked/blocked-user-detail-page'),
    'BlockedUserDetailPage'
)
const BlockedUsersPage = lazyPage(
    () => import('@/pages/blocked/blocked-users-page'),
    'BlockedUsersPage'
)
const AddFriendPage = lazyPage(
    () => import('@/pages/friends/add-friend-page'),
    'AddFriendPage'
)
const FriendsPage = lazyPage(
    () => import('@/pages/friends/friends-page'),
    'FriendsPage'
)
const InviteFriendPage = lazyPage(
    () => import('@/pages/friends/invite-friend-page'),
    'InviteFriendPage'
)
const MyQrPage = lazyPage(
    () => import('@/pages/friends/my-qr-page'),
    'MyQrPage'
)
const PayWithQrPage = lazyPage(
    () => import('@/pages/pay/pay-with-qr-page'),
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
