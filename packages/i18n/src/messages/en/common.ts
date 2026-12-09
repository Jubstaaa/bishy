import type { tr } from '../tr'
import type { Translated } from '../types'

export const common = {
    appName: 'Bishy',
    loading: 'Loading',
    next: 'Next',
    previous: 'Previous',
} as const satisfies Translated<typeof tr.common>
