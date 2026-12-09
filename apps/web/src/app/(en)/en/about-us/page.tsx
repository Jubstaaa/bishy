import type { ReactElement } from 'react'

import { AboutPage, aboutUsMetadata } from '@/routes/about-us'

export const metadata = aboutUsMetadata('en')

export default function Page(): ReactElement {
    return <AboutPage locale="en" />
}
