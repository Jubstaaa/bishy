import {
    createI18nProvider,
    createNotificationProvider,
    DashboardLayout,
    DashboardProviders,
} from '@bishy/dashboard'
import { Authenticated, CanAccess, Refine } from '@refinedev/core'
import routerProvider, {
    CatchAllNavigate,
    DocumentTitleHandler,
    NavigateToResource,
    UnsavedChangesNotifier,
} from '@refinedev/react-router'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router'

import { t } from '@/copy'
import { ForbiddenPage } from '@/pages/ForbiddenPage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { refineResources } from '@/refineResources'
import { resourceRoutes } from '@/routes'
import { LOGIN_PATH, type Services } from '@/services'

const notificationProvider = createNotificationProvider()

const i18nProvider = createI18nProvider(
    Object.fromEntries(
        refineResources.map(({ meta, name }) => [
            `${name}.${name}`,
            typeof meta?.label === 'string' ? meta.label : name,
        ])
    )
)

export function App({ services }: { services: Services }) {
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
                    resources={refineResources}
                    routerProvider={routerProvider}>
                    <Routes>
                        <Route
                            element={
                                <Authenticated
                                    fallback={
                                        <CatchAllNavigate to={LOGIN_PATH} />
                                    }
                                    key="protected">
                                    <DashboardLayout
                                        appName={t('backoffice.appName')}>
                                        <CanAccess fallback={<ForbiddenPage />}>
                                            <Outlet />
                                        </CanAccess>
                                    </DashboardLayout>
                                </Authenticated>
                            }>
                            {resourceRoutes}
                            <Route element={<NotFoundPage />} path="*" />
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
                                    <LoginPage
                                        startLogin={services.session.startLogin}
                                    />
                                }
                                path={LOGIN_PATH}
                            />
                        </Route>
                    </Routes>
                    <UnsavedChangesNotifier />
                    <DocumentTitleHandler handler={documentTitle} />
                </Refine>
            </DashboardProviders>
        </BrowserRouter>
    )
}

function documentTitle({ resource }: { resource?: { name: string } }) {
    const appName = t('backoffice.appName')
    return resource?.name
        ? `${i18nProvider.translate(`${resource.name}.${resource.name}`)} | ${appName}`
        : appName
}
