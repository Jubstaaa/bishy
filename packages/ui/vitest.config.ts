import { dashboardVitestConfig } from '@bishy/app-config/vitest'
import { defineConfig, mergeConfig } from 'vitest/config'

export default mergeConfig(
    dashboardVitestConfig,
    defineConfig({
        test: { coverage: { exclude: ['src/components/**', 'src/hooks/**'] } },
    })
)
