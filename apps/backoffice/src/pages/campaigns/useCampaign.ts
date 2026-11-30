import type { EmployeeGetCommunicationCampaignByIdViewModel } from '@bishy/api'

import { useOutletContext } from 'react-router'

export function useCampaign(): EmployeeGetCommunicationCampaignByIdViewModel {
    return useOutletContext<EmployeeGetCommunicationCampaignByIdViewModel>()
}
