import { Route } from 'react-router'

import { CampaignCreate } from '@/pages/campaigns/CampaignCreate'
import { CampaignGeneral } from '@/pages/campaigns/CampaignGeneral'
import { CampaignLayout } from '@/pages/campaigns/CampaignLayout'
import { CampaignList } from '@/pages/campaigns/CampaignList'
import { CampaignMessages } from '@/pages/campaigns/CampaignMessages'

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
