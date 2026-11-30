import type { ReactElement } from 'react'

import { z } from 'zod'

import { Announcement } from '../components/Announcement'

export const schema = z.object({})

export default function CompleteRegister(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    Sevgili kullanıcımız, üyeliğini tamamlamak için son günün
                    olduğunu hatırlatmak isteriz.{' '}
                    <b>
                        Kimlik doğrulama işlemlerini 25/03/2025 tarihine kadar
                        tamamlanmamış olan kullanıcıların, yasal mevzuat gereği
                        üyelik bilgileri silinmektedir.
                    </b>{' '}
                    Şimdi hesabını doğrula, bishy ayrıcalıklarının tadını
                    çıkarmaya başla.
                </>
            }
            title={
                <>
                    Üyeliğini Tamamlamak İçin <br />
                    <b>Son Günün</b>
                </>
            }
            titleSize={28}
        />
    )
}
