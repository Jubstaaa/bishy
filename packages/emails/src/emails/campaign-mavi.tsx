import type { ReactElement } from 'react'

import { z } from 'zod'

import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function Mavi(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    Bishy ile Mavi&apos;de yaptığın online alışverişlerde
                    <br />
                    <b>%6’sı anında nakit iade.</b> Alt limit yok, kazancın ise
                    sınırsız.
                    <br />
                    <b>Hemen sanal kartını oluştur, alışverişe başla.</b>
                </>
            }
            image={{
                path: '2ce53d29-a38f-4ca3-841c-eede3b18b1b4/1070x400.png',
                position: 'top',
                width: 535,
            }}
        />
    )
}
