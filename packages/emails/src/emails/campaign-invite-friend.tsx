import type { ReactElement } from 'react'

import { z } from 'zod'

import { Accent } from '../components/accent'
import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function InviteFriend(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    Arkadaşlarınla kazanmanın en kolay yolu, onu{' '}
                    <b>
                        <Accent>bishy&apos;e</Accent>
                    </b>{' '}
                    davet etmek. Davet kodunu arkadaşınla paylaş üyeliğini
                    tamamladığında <b>ikinize de 500’er puan kazandır.</b>{' '}
                    Sevdiklerinle birlikte kazan. Şimdi davet et, birlikte
                    kazanmanın tadını çıkar.
                </>
            }
            image={{
                path: '6cccdd54-9f96-44b5-ac5b-7d3b1815a80d/1080x826.png',
                width: 370,
            }}
            title="Arkadaşlarını Davet Et, Birlikte Kazanın"
            titleSize={22}
        />
    )
}
