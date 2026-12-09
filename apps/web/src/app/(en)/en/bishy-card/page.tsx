import type { ReactElement } from 'react'

import { bishyCardMetadata, BishyCardPage } from '@/routes/bishy-card'

export const metadata = bishyCardMetadata('en')

export default function Page(): ReactElement {
    return <BishyCardPage locale="en" />
}
