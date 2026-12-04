import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CampaignCreate = lazyPage(
    () => import('@/pages/campaigns/campaign-create'),
    'CampaignCreate'
)
const CampaignGeneral = lazyPage(
    () => import('@/pages/campaigns/campaign-general'),
    'CampaignGeneral'
)
const CampaignLayout = lazyPage(
    () => import('@/pages/campaigns/campaign-layout'),
    'CampaignLayout'
)
const CampaignList = lazyPage(
    () => import('@/pages/campaigns/campaign-list'),
    'CampaignList'
)
const CampaignMessages = lazyPage(
    () => import('@/pages/campaigns/campaign-messages'),
    'CampaignMessages'
)

export const campaignsRoutes = (
    <>
        <Route path="/communication-campaigns">
            <Route element={<CampaignList />} index />
            <Route element={<CampaignCreate />} path="create" />
            <Route element={<CampaignLayout />} path="show/:id">
                <Route element={<CampaignGeneral />} index />
                <Route element={<CampaignMessages />} path="list" />
            </Route>
        </Route>
    </>
)
