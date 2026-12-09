import type { ReactElement } from 'react'

import { payWithLinkMetadata, PayWithLinkPage } from '@/routes/pay-with-link'

export const metadata = payWithLinkMetadata('en')

export default function Page(): ReactElement {
    return <PayWithLinkPage locale="en" />
}
