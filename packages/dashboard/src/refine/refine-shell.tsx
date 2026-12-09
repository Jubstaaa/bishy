import type { ReactNode } from 'react'

import { useGetIdentity, useLogin, useLogout } from '@refinedev/core'

import { DashboardLayout } from '../components/dashboard-layout'
import { NotificationBell } from '../components/notification-bell'
import { type UserIdentity, UserMenu } from '../components/user-menu'
import { LoginPage } from '../pages/login-page'
import { Breadcrumb } from './breadcrumb'
import { RefineNavigation } from './refine-navigation'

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
