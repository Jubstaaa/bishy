import type { ReactElement } from 'react'

import { z } from 'zod'

import { Accent } from '../components/accent'
import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function SevenTwentyFour(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    <b>
                        <Accent>bishy</Accent>&apos;de işlemler 7/24 devam eder.
                    </b>
                    <br />
                    Dilediğin yerden para yatır para gönder, sevdiklerinden tek
                    bir dokunuşla para iste ve dilediğin zaman da paranı çek.
                    <br />
                    <b>
                        <Accent>bishy</Accent> her an her yerde, seninle.
                    </b>
                </>
            }
            title="Her Şey Senin İçin"
            titleSize={28}
        />
    )
}
