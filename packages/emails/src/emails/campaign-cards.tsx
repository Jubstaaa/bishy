import type { ReactElement } from 'react'

import { z } from 'zod'

import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function Cards(): ReactElement {
    return (
        <Announcement
            body="Çok yakında, senin için özel olarak tasarladığımız Bishy Kart ile dijital alışverişte tüm dünyaya bağlanmanın keyfi bambaşka.Modern ödeme teknolojisi sayesinde eşsiz bir deneyim. Kartını hemen oluştur ve özgürce harcama yapmanın tadını çıkar."
            image={{
                path: 'bb583457-5128-4843-bb9a-3ffdce671b10/1026x382.png',
                width: 513,
            }}
            title="Özgürlüğe Sınır Yok"
        />
    )
}
