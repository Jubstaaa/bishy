import {
    MOCK_API_URL,
    useMockedApp as useMockedDashboard,
} from '@bishy/dashboard/testing'
import { beforeEach } from 'vitest'

import { App } from '@/app'
import { createServices } from '@/services'
import { markTourSeen } from '@/tour/seen'

export const API_URL = MOCK_API_URL

export function useMockedApp() {
    beforeEach(markTourSeen)
    return useMockedDashboard({ App, createServices })
}
