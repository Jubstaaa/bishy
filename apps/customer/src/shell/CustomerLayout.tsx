import {
    DashboardLayout,
    Navigation,
    UserMenu,
    useSignOut,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { Outlet } from 'react-router'

import type { Services } from '@/services'

import { t } from '@/copy'
import { NotificationBell } from '@/pages/notifications/NotificationBell'
import { profileQuery } from '@/profileQuery'
import { navItems } from '@/shell/navItems'

export function CustomerLayout({ services }: { services: Services }) {
    const { data: profile } = useQuery(profileQuery())
    const signOut = useSignOut(services)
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
            <Outlet />
        </DashboardLayout>
    )
}
