import type { ReactElement } from 'react'

import { z } from 'zod'

import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function Cashback(): ReactElement {
    return (
        <Announcement
            body="Çok yakında, alt limit tutarı olmadan, sevdiğin onlarca markada yapacağın tüm alışverişlerde harika cashback avantajları. Kazanç elde etmenin keyfini çıkar ve markalardaki cashback fırsatlarını kaçırma."
            image={{
                path: 'a51b3260-11f0-41d6-9fac-47f161d92ad8/426x214.png',
                width: 426,
            }}
            title="Sevdiğin Markalarda Cashback Fırsatları"
        />
    )
}
