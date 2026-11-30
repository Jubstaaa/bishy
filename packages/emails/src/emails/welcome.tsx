import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/Notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ name }: Props): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                We are thrilled to have you join us. You've stepped into a
                brand-new world filled with exclusive offers, advantages, and
                surprises. We can't wait to provide you with the best
                experience. If you're ready, you can start exploring right away.
                <br />
                <br />- Personalized recommendations and offers
                <br />- Cashback Opportunities
                <br />- User-friendly shopping and service experience
            </>
        ),
        title: <>Welcome {name}</>,
    },
    tr: {
        subTitle: (
            <>
                Aramıza katıldığın için çok mutluyuz. Sana özel fırsatlar,
                avantajlar ve sürprizlerle dolu yepyeni bir dünyaya adım attın.
                Sana en iyi deneyimi sunmak için sabırsızlanıyoruz. Hazırsan,
                hemen keşfetmeye başlayabilirsin.
                <br />
                <br />- Kişisel öneriler ve fırsatlar
                <br />- Cashback Fırsatları
                <br />- Kullanıcı dostu alışveriş ve hizmet deneyimi
            </>
        ),
        title: <>Hoş Geldin {name}</>,
    },
})

export default function Welcome(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '02576fcd-5904-4b0a-a9c9-e5bdc8fee8a1/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

Welcome.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
} satisfies Props
