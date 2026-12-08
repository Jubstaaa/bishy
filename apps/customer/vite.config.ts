import { dashboardViteConfig } from '@bishy/app-config/vite'

export default dashboardViteConfig({
    capabilities: { qrScanner: true },
    port: 5176,
    root: import.meta.dirname,
})
