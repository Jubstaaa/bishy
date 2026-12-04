import type { ReactElement } from 'react'

import { z } from 'zod'

import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function Investment(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    Para yatırmak hiç bu kadar kazançlı olmamıştı. Hesabına para
                    yatır, <b>75 puan</b> kazanma fırsatını yakala.{' '}
                    <b>Bishy Çark</b> sayfasından ödülünü seçmeyi unutma ve
                    çarkını çevirmeyi de ihmal etme.
                </>
            }
            image={{
                path: 'cc73f097-3670-4766-88a2-9981da252248/2000x2000.png',
                position: 'top',
                width: 175,
            }}
            title="Para Yatır, Puan Kazan"
            titleSize={28}
        />
    )
}
