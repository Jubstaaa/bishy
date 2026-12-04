import '@bishy/dashboard/jitless'
import { mountDashboard } from '@bishy/dashboard'

import { App } from '@/App'
import { createServices } from '@/services'

import './index.css'

mountDashboard({
    announceNewVersions: true,
    App,
    createServices,
    env: import.meta.env,
})
