import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/Notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    transaction_amount: z.string(),
    transaction_date: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({
    name,
    transaction_amount,
    transaction_date,
}: Props): NoticeCopy => ({
    en: {
        description: (
            <>
                Refund Amount: <b>{transaction_amount}</b>
                <br />
                Refund Date: <b>{transaction_date}</b>
            </>
        ),
        subTitle: (
            <>
                Dear {name},<br />
                the refund for your purchase has been successfully processed.
                You can find the transaction details below.
            </>
        ),
        title: 'Your Refund Has Been Processed',
    },
    tr: {
        description: (
            <>
                Transfer Tutarı: <b>{transaction_amount}</b>
                <br />
                İade Tarihi: <b>{transaction_date}</b>
            </>
        ),
        subTitle: (
            <>
                Sevgili {name},<br />
                yaptığın harcamanın iadesi başarıyla gerçekleştirilmiştir. İşlem
                detaylarını aşağıda bulabilirsin.
            </>
        ),
        title: 'İade İşlemin Gerçekleştirilmiştir',
    },
})

export default function Refund(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: 'a28e3cef-62c5-43ba-b1d5-3b62e10affc6/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

Refund.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    transaction_amount: '₺1.250,00',
    transaction_date: '12.03.2026 14:30',
} satisfies Props
