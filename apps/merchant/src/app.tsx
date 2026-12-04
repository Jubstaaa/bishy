import { DashboardApp } from '@bishy/dashboard'

import type { Services } from '@/services'

import { t } from '@/copy'
import { refineResources } from '@/refine-resources'
import { resourceRoutes } from '@/routes'

export function App({ services }: { services: Services }) {
    return (
        <DashboardApp
            appName={t('merchant.appName')}
            homeLabel={t('merchant.resources.dashboard')}
            loginDescription={t('merchant.login.description')}
            loginTitle={t('merchant.login.title')}
            notificationsPath="/notifications"
            resources={refineResources}
            routes={resourceRoutes}
            services={services}
        />
    )
}
