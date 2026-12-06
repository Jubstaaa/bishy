import { clients } from '@bishy/api/shell'
import { describe, expect, it } from 'vitest'

import { configureCookieClient } from './cookie-client'

describe('configureCookieClient', () => {
    it('configures the page SDK client and the shell SDK client alike', () => {
        const dispose = configureCookieClient('https://api.test', 'employee')
        for (const client of clients) {
            const config = client.getConfig()
            expect(config.baseUrl).toBe('https://api.test')
            expect(config.credentials).toBe('include')
            expect(config.throwOnError).toBe(true)
        }
        dispose()
    })
})
