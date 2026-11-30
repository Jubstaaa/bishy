import type { ReactNode } from 'react'

import {
    CanAccess,
    useGetIdentity,
    useLogin,
    useLogout,
    useMenu,
} from '@refinedev/core'

import type { NavVariant } from '../components/Navigation'

import { DashboardLayout } from '../components/DashboardLayout'
import { NavigationLink, NavigationList } from '../components/Navigation'
import { type UserIdentity, UserMenu } from '../components/UserMenu'
import { LoginPage } from '../pages/LoginPage'
import { Breadcrumb } from './Breadcrumb'

type LoginPageProps = Parameters<typeof LoginPage>[0]

export function RefineLayout({
    appName,
    children,
}: {
    appName: string
    children: ReactNode
}) {
    const { data: identity } = useGetIdentity<UserIdentity>()
    const { mutate: logout } = useLogout()
    return (
        <DashboardLayout
            appName={appName}
            header={<Breadcrumb />}
            navigation={variant => <RefineNavigation variant={variant} />}
            userMenu={
                <UserMenu
                    identity={identity}
                    onLogout={() => {
                        logout()
                    }}
                />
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
            {menuItems.map(({ icon, key, label, name, route }) => (
                <CanAccess action="list" key={key} resource={name}>
                    <NavigationLink
                        item={{ icon, label: label ?? name, to: route ?? '/' }}
                        variant={variant}
                    />
                </CanAccess>
            ))}
        </NavigationList>
    )
}
