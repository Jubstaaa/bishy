import { accessRoutes } from '@/routeGroups/access'
import { appContentRoutes } from '@/routeGroups/appContent'
import { campaignsRoutes } from '@/routeGroups/campaigns'
import { contentRoutes } from '@/routeGroups/content'
import { coreRoutes } from '@/routeGroups/core'
import { customerRoutes } from '@/routeGroups/customers'
import { imagesRoutes } from '@/routeGroups/images'
import { ledgerRoutes } from '@/routeGroups/ledger'
import { masterRoutes } from '@/routeGroups/master'
import { reportsRoutes } from '@/routeGroups/reports'
import { supportRoutes } from '@/routeGroups/support'
import { templatesRoutes } from '@/routeGroups/templates'

export const resourceRoutes = (
    <>
        {coreRoutes}
        {customerRoutes}
        {supportRoutes}
        {contentRoutes}
        {templatesRoutes}
        {accessRoutes}
        {masterRoutes}
        {ledgerRoutes}
        {appContentRoutes}
        {imagesRoutes}
        {reportsRoutes}
        {campaignsRoutes}
    </>
)
