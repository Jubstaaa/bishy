import {
    MOCK_API_URL,
    useMockedApp as useMockedDashboard,
} from '@bishy/dashboard/testing'

import { App } from '@/App'
import { createServices } from '@/services'

export const API_URL = MOCK_API_URL

export function useMockedApp() {
    return useMockedDashboard({ App, createServices })
}
