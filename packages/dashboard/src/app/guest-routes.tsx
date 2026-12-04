import { Route } from 'react-router'

import type { SessionServices } from './services'

import { t } from '../copy'
import { StaffForgotPage } from '../pages/staff-forgot-page'
import { RefineLoginPage } from '../refine/refine-shell'
import { FORGOT_PATH, LOGIN_PATH } from '../session/paths'

export function guestRoutes({
    appName,
    loginDescription,
    loginTitle,
    services,
}: {
    appName: string
    loginDescription: string
    loginTitle: string
    services: SessionServices
}) {
    return (
        <>
            <Route
                element={
                    <RefineLoginPage
                        appName={appName}
                        description={loginDescription}
                        forgot={{
                            label: t('dashboard.forgot.link.password'),
                            to: FORGOT_PATH,
                        }}
                        startLogin={services.session.startLogin}
                        title={loginTitle}
                    />
                }
                path={LOGIN_PATH}
            />
            <Route
                element={
                    <StaffForgotPage appName={appName} services={services} />
                }
                path={FORGOT_PATH}
            />
        </>
    )
}
