import { accessRoutes } from '@/route-groups/access'
import { appContentRoutes } from '@/route-groups/app-content'
import { campaignsRoutes } from '@/route-groups/campaigns'
import { contentRoutes } from '@/route-groups/content'
import { coreRoutes } from '@/route-groups/core'
import { customerRoutes } from '@/route-groups/customers'
import { imagesRoutes } from '@/route-groups/images'
import { ledgerRoutes } from '@/route-groups/ledger'
import { masterRoutes } from '@/route-groups/master'
import { reportsRoutes } from '@/route-groups/reports'
import { supportRoutes } from '@/route-groups/support'
import { templatesRoutes } from '@/route-groups/templates'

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
