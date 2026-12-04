import {
    DashboardLayout,
    Navigation,
    RouteBoundary,
    UserMenu,
    useSignOut,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { Outlet } from 'react-router'

import { t } from '@/copy'
import { NotificationBell } from '@/pages/notifications/notification-bell'
import { profileQuery } from '@/profile-query'
import { useServices } from '@/services'
import { navItems } from '@/shell/nav-items'

export function CustomerLayout() {
    const { data: profile } = useQuery(profileQuery())
    const signOut = useSignOut(useServices())
    return (
        <DashboardLayout
            appName={t('customer.appName')}
            header={<NotificationBell />}
            mobileNavigation="bottom"
            navigation={variant => (
                <Navigation items={navItems} variant={variant} />
            )}
            userMenu={
                <UserMenu
                    identity={
                        profile
                            ? {
                                  ...(profile.imageUrl.thumbnail
                                      ? { avatar: profile.imageUrl.thumbnail }
                                      : {}),
                                  name: `${profile.name} ${profile.surname}`,
                              }
                            : undefined
                    }
                    onLogout={signOut}
                />
            }>
            <RouteBoundary>
                <Outlet />
            </RouteBoundary>
        </DashboardLayout>
    )
}
