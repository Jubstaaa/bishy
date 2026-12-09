import type { ReactElement } from 'react'

import { faqMetadata, FaqPage } from '@/routes/faq'

export const metadata = faqMetadata('en')

export default function Page(): ReactElement {
    return <FaqPage locale="en" />
}
