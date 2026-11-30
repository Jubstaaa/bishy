import { describe, expect, it } from 'vitest'

import { STORE_LINKS } from './stores'

describe('STORE_LINKS', () => {
    it('holds the store links of the old site', () => {
        expect(STORE_LINKS).toEqual({
            appStore: 'https://apps.apple.com/us/app/bishy/id6670708668',
            playStore:
                'https://play.google.com/store/apps/details?id=com.bishy.android',
        })
    })
})
