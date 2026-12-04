import { DashboardApp } from '@bishy/dashboard'

import type { Services } from '@/services'

import { t } from '@/copy'
import { refineResources } from '@/refine-resources'
import { resourceRoutes } from '@/routes'

export function App({ services }: { services: Services }) {
    return (
        <DashboardApp
            appName={t('backoffice.appName')}
            homeLabel={t('backoffice.resources.dashboard')}
            loginDescription={t('backoffice.login.description')}
            loginTitle={t('backoffice.login.title')}
            profilePath="/profile"
            resources={refineResources}
            routes={resourceRoutes}
            services={services}
        />
    )
}
