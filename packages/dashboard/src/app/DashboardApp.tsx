import {
    Authenticated,
    CanAccess,
    Refine,
    type ResourceProps,
} from '@refinedev/core'
import routerProvider, {
    CatchAllNavigate,
    DocumentTitleHandler,
    NavigateToResource,
    UnsavedChangesNotifier,
} from '@refinedev/react-router'
import { type ReactNode, useMemo } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router'

import type { DashboardServices } from './services'

import { DashboardProviders } from '../components/DashboardProviders'
import { ForbiddenPage } from '../pages/ForbiddenPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { createI18nProvider } from '../refine/i18nProvider'
import { createNotificationProvider } from '../refine/notificationProvider'
import { RefineLayout, RefineLoginPage } from '../refine/RefineShell'
import { IdleLogout } from '../session/IdleLogout'
import { LOGIN_PATH } from '../session/paths'
import { ReauthDialog } from '../session/ReauthDialog'

const notificationProvider = createNotificationProvider()

export interface DashboardAppProps {
    appName: string
    homeLabel: string
    loginDescription: string
    loginTitle: string
    notificationsPath?: string
    profilePath?: string
    resources: ResourceProps[]
    routes: ReactNode
    services: DashboardServices
}

export function DashboardApp({
    appName,
    homeLabel,
    loginDescription,
    loginTitle,
    notificationsPath,
    profilePath,
    resources,
    routes,
    services,
}: DashboardAppProps) {
    const i18nProvider = useMemo(
        () =>
            createI18nProvider(
                Object.fromEntries(
                    resources.map(({ meta, name }) => [
                        `${name}.${name}`,
                        typeof meta?.label === 'string' ? meta.label : name,
                    ])
                )
            ),
        [resources]
    )
    const documentTitle = ({ resource }: { resource?: { name: string } }) =>
        resource?.name
            ? `${i18nProvider.translate(`${resource.name}.${resource.name}`)} | ${appName}`
            : appName
    return (
        <BrowserRouter>
            <DashboardProviders>
                <Refine
                    accessControlProvider={services.accessControlProvider}
                    authProvider={services.authProvider}
                    dataProvider={services.dataProvider}
                    i18nProvider={i18nProvider}
                    notificationProvider={notificationProvider}
                    options={{
                        reactQuery: { clientConfig: services.queryClient },
                        syncWithLocation: true,
                        warnWhenUnsavedChanges: true,
                    }}
                    resources={resources}
                    routerProvider={routerProvider}>
                    <Routes>
                        <Route
                            element={
                                <Authenticated
                                    fallback={
                                        <CatchAllNavigate to={LOGIN_PATH} />
                                    }
                                    key="protected">
                                    <IdleLogout services={services} />
                                    <RefineLayout
                                        appName={appName}
                                        {...(notificationsPath
                                            ? { notificationsPath }
                                            : {})}
                                        {...(profilePath
                                            ? { profilePath }
                                            : {})}>
                                        <CanAccess fallback={<ForbiddenPage />}>
                                            <Outlet />
                                        </CanAccess>
                                    </RefineLayout>
                                </Authenticated>
                            }>
                            {routes}
                            <Route
                                element={<NotFoundPage homeLabel={homeLabel} />}
                                path="*"
                            />
                        </Route>
                        <Route
                            element={
                                <Authenticated
                                    fallback={<Outlet />}
                                    key="public">
                                    <NavigateToResource />
                                </Authenticated>
                            }>
                            <Route
                                element={
                                    <RefineLoginPage
                                        appName={appName}
                                        description={loginDescription}
                                        startLogin={services.session.startLogin}
                                        title={loginTitle}
                                    />
                                }
                                path={LOGIN_PATH}
                            />
                        </Route>
                    </Routes>
                    <ReauthDialog secret="password" services={services} />
                    <UnsavedChangesNotifier />
                    <DocumentTitleHandler handler={documentTitle} />
                </Refine>
            </DashboardProviders>
        </BrowserRouter>
    )
}
