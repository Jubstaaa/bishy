import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    transaction_amount: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ name, transaction_amount }: Props): NoticeCopy => ({
    en: {
        description: (
            <>
                Cashback Amount Earned: <b>{transaction_amount}</b>
            </>
        ),
        subTitle: (
            <>
                Dear {name},<br />
                We are pleased to inform you that you have earned cashback on
                your purchases with Bishy. You can use this amount for your
                future purchases.
            </>
        ),
        title: "You've Earned Cashback",
    },
    tr: {
        description: (
            <>
                Kazandığın Cashback Tutarı: <b>{transaction_amount}</b>
            </>
        ),
        subTitle: (
            <>
                Sevgili {name},<br />
                Bildirmekten mutluluk duyuyoruz. Bishy olarak, yaptığın
                alışverişlerde kazandığın cashback tutarını bildirmek isteriz.
                <br />
                Kazandığın bu tutarı, gelecekteki alışverişlerinde
                kullanabilirsin.
            </>
        ),
        title: 'Cashback Kazandın',
    },
})

export default function Cashback(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '98438567-0179-44e1-9a29-214ee4355665/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

Cashback.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    transaction_amount: '₺1.250,00',
} satisfies Props
