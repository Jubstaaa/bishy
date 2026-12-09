import type { ReactElement } from 'react'

import { homeMetadata, HomePage } from '@/routes/home'

export const metadata = homeMetadata('en')

export default function Page(): ReactElement {
    return <HomePage locale="en" />
}
