import type { ReactElement } from 'react'

import { Img } from '@react-email/components'
import { z } from 'zod'

import { imageUrl } from '../brand'
import { Accent } from '../components/accent'
import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function Thanksgive(): ReactElement {
    return (
        <Announcement
            body="Bishy ile geçirdiğin vakit bizi çok mutlu etti. Her gün daha fazla yenilik, fırsatlar ve hayatını kolaylaştıracak adımlar atmaya devam ediyoruz. Sen de her zaman, bir adım önde olmak için bizimle kalmaya devam et."
            title={
                <>
                    <Accent>bishy</Accent>&apos;i Tercih Ettiğin İçin <br />{' '}
                    Teşekkürler{' '}
                    <Img
                        alt=""
                        src={imageUrl(
                            '883675fa-d8c2-4969-99c5-14dba020bca4/160x160.png'
                        )}
                        style={{ display: 'inline-block' }}
                        width={30}
                    />
                </>
            }
            titleSize={28}
        />
    )
}
