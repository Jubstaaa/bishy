import { dashboardViteConfig } from '@bishy/app-config/vite'
import { THEME_BOOT_SCRIPT } from '@bishy/ui/theme-boot'

export default dashboardViteConfig({
    headScript: THEME_BOOT_SCRIPT,
    port: 5175,
    root: import.meta.dirname,
})
