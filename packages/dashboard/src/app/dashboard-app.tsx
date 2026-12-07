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
} from '@refinedev/react-router'
import { type ReactNode, useMemo, useState } from 'react'
import {
    createBrowserRouter,
    createRoutesFromElements,
    Outlet,
    Route,
    RouterProvider,
} from 'react-router'

import type { DashboardServices } from './services'

import { DashboardProviders } from '../components/dashboard-providers'
import { RouteBoundary } from '../components/route-boundary'
import { ForbiddenPage } from '../pages/forbidden-page'
import { NotFoundPage } from '../pages/not-found-page'
import { createI18nProvider } from '../refine/i18n-provider'
import { createNotificationProvider } from '../refine/notification-provider'
import { RefineLayout } from '../refine/refine-shell'
import { UnsavedChangesDialog } from '../refine/unsaved-changes-dialog'
import { IdleLogout } from '../session/idle-logout'
import { LOGIN_PATH } from '../session/paths'
import { ReauthDialog } from '../session/reauth-dialog'
import { guestRoutes } from './guest-routes'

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

export function DashboardApp(props: DashboardAppProps) {
    const [router] = useState(() =>
        createBrowserRouter(
            createRoutesFromElements(
                <Route element={<DashboardRoot {...props} />}>
                    <Route
                        element={
                            <Authenticated
                                fallback={<CatchAllNavigate to={LOGIN_PATH} />}
                                key="protected">
                                <IdleLogout services={props.services} />
                                <RefineLayout
                                    appName={props.appName}
                                    notificationsPath={props.notificationsPath}
                                    profilePath={props.profilePath}>
                                    <CanAccess fallback={<ForbiddenPage />}>
                                        <RouteBoundary>
                                            <Outlet />
                                        </RouteBoundary>
                                    </CanAccess>
                                </RefineLayout>
                            </Authenticated>
                        }>
                        {props.routes}
                        <Route
                            element={
                                <NotFoundPage homeLabel={props.homeLabel} />
                            }
                            path="*"
                        />
                    </Route>
                    <Route
                        element={
                            <Authenticated fallback={<Outlet />} key="public">
                                <NavigateToResource />
                            </Authenticated>
                        }>
                        {guestRoutes({
                            appName: props.appName,
                            loginDescription: props.loginDescription,
                            loginTitle: props.loginTitle,
                            services: props.services,
                        })}
                    </Route>
                </Route>
            )
        )
    )
    return <RouterProvider router={router} />
}

function DashboardRoot({ appName, resources, services }: DashboardAppProps) {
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
        <DashboardProviders>
            <Refine
                accessControlProvider={services.accessControlProvider}
                authProvider={services.authProvider}
                dataProvider={services.dataProvider}
                i18nProvider={i18nProvider}
                notificationProvider={notificationProvider}
                options={{
                    disableTelemetry: true,
                    reactQuery: { clientConfig: services.queryClient },
                    syncWithLocation: true,
                    warnWhenUnsavedChanges: true,
                }}
                resources={resources}
                routerProvider={routerProvider}>
                <Outlet />
                <ReauthDialog secret="password" services={services} />
                <UnsavedChangesDialog />
                <DocumentTitleHandler handler={documentTitle} />
            </Refine>
        </DashboardProviders>
    )
}
