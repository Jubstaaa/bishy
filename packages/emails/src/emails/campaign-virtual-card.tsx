import type { ReactElement } from 'react'

import { z } from 'zod'

import { Accent } from '../components/accent'
import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function VirtualCard(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    Online alışveriş keyfini sanal kartınla çıkarmaya hazırsın.
                    <br />
                    <b>Dost markalarda anında limitsiz nakit iade</b>
                    <br />
                    <b>
                        fırsatlarını kaçırma.{' '}
                        <Accent>bishy&apos;de her şey senin için.</Accent>
                    </b>
                </>
            }
            bodySize={18}
            image={{
                path: 'b4e4926e-c58d-4479-b57f-cca6960d8e9f/800x1180.png',
                position: 'middle',
                width: 503,
            }}
            title={
                <>
                    <b>bishy</b> Cüzdanını Aç,
                    <br /> Sanal Kartını Oluştur, Alışverişe Başla
                </>
            }
            titleSize={25}
        />
    )
}
