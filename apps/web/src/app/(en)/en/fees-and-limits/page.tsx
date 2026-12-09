import type { ReactElement } from 'react'

import {
    feesAndLimitsMetadata,
    FeesAndLimitsPage,
} from '@/routes/fees-and-limits'

export const metadata = feesAndLimitsMetadata('en')

export default function Page(): ReactElement {
    return <FeesAndLimitsPage locale="en" />
}
