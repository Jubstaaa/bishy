import type { ReactElement } from 'react'

import { z } from 'zod'

import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function WomensDay(): ReactElement {
    return (
        <Announcement
            body="Dünyayı değiştiren, güzelleştiren ve anlam katan kadınların gününü kutluyoruz. Bizim için 8 Mart bir hatırlatma; sadece bugün değil, her gün sizden ilham alıyoruz."
            image={{
                path: '1fbcbd43-be98-457c-a750-c8dadf32e376/3939x4096.png',
                width: 248,
            }}
            title="Dünya Kadınlar Gününüz Kutlu Olsun"
        />
    )
}
