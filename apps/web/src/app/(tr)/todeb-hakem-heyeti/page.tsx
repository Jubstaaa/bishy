import type { ReactElement } from 'react'

import {
    arbitrationBoardMetadata,
    ArbitrationBoardPage,
} from '@/routes/arbitration-board'

export const metadata = arbitrationBoardMetadata('tr')

export default function Page(): ReactElement {
    return <ArbitrationBoardPage locale="tr" />
}
