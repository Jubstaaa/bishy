import type { ReactElement } from 'react'

import { AboutPage, aboutUsMetadata } from '@/routes/about-us'

export const metadata = aboutUsMetadata('tr')

export default function Page(): ReactElement {
    return <AboutPage locale="tr" />
}
