import { accessRoutes } from '@/routeGroups/access'
import { appContentRoutes } from '@/routeGroups/appContent'
import { contentRoutes } from '@/routeGroups/content'
import { coreRoutes } from '@/routeGroups/core'
import { imagesRoutes } from '@/routeGroups/images'
import { ledgerRoutes } from '@/routeGroups/ledger'
import { masterRoutes } from '@/routeGroups/master'
import { supportRoutes } from '@/routeGroups/support'
import { templatesRoutes } from '@/routeGroups/templates'

export const resourceRoutes = (
    <>
        {coreRoutes}
        {supportRoutes}
        {contentRoutes}
        {templatesRoutes}
        {accessRoutes}
        {masterRoutes}
        {ledgerRoutes}
        {appContentRoutes}
        {imagesRoutes}
    </>
)
