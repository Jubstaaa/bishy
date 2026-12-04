import type { ComponentType, ReactNode } from 'react'

import {
    CanAccess,
    useGetIdentity,
    useLogin,
    useLogout,
    useMenu,
} from '@refinedev/core'
import { z } from 'zod'

import type { NavVariant } from '../components/navigation'

import { DashboardLayout } from '../components/dashboard-layout'
import { NavigationLink, NavigationList } from '../components/navigation'
import { NotificationBell } from '../components/notification-bell'
import { type UserIdentity, UserMenu } from '../components/user-menu'
import { LoginPage } from '../pages/login-page'
import { Breadcrumb } from './breadcrumb'

type LoginPageProps = Parameters<typeof LoginPage>[0]

export function RefineLayout({
    appName,
    children,
    notificationsPath,
    profilePath,
}: {
    appName: string
    children: ReactNode
    notificationsPath?: string | undefined
    profilePath?: string | undefined
}) {
    const { data: identity } = useGetIdentity<UserIdentity>()
    const { mutate: logout } = useLogout()
    return (
        <DashboardLayout
            appName={appName}
            header={<Breadcrumb />}
            navigation={variant => <RefineNavigation variant={variant} />}
            userMenu={
                <>
                    <NotificationBell allPath={notificationsPath} />
                    <UserMenu
                        identity={identity}
                        onLogout={() => {
                            logout()
                        }}
                        profilePath={profilePath}
                    />
                </>
            }>
            {children}
        </DashboardLayout>
    )
}

export function RefineLoginPage(props: Omit<LoginPageProps, 'completeLogin'>) {
    const { mutateAsync: login } = useLogin<{
        otpCode: string
        password: string
    }>()
    return <LoginPage {...props} completeLogin={values => login(values)} />
}

function RefineNavigation({ variant }: { variant: NavVariant }) {
    const { menuItems } = useMenu()
    return (
        <NavigationList variant={variant}>
            {menuItems.map(({ icon, key, label, meta, name, route }) => (
                <CanAccess action="list" key={key} resource={name}>
                    <NavigationLink
                        item={{
                            badge: badgeOf(meta),
                            icon,
                            label: label ?? name,
                            to: route ?? '/',
                        }}
                        variant={variant}
                    />
                </CanAccess>
            ))}
        </NavigationList>
    )
}

const badgeMetaSchema = z.object({
    badge: z.custom<ComponentType>(value => typeof value === 'function'),
})

function badgeOf(meta: unknown): ReactNode {
    const parsed = badgeMetaSchema.safeParse(meta)
    if (!parsed.success) return null
    const Badge = parsed.data.badge
    return <Badge />
}
