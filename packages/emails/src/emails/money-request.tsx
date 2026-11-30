import type { ReactElement } from 'react'

import { z } from 'zod'

import { appUrl } from '../brand'
import { Notice, type NoticeCopy } from '../components/Notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    description: z.string().optional(),
    full_name: z.string(),
    name: z.string(),
    transaction_amount: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({
    description,
    full_name,
    name,
    transaction_amount,
}: Props): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                Dear {name},<br />
                <br />
                {full_name} has requested {transaction_amount} from you
                {description ? (
                    <>
                        {' '}
                        and added the following note:
                        <br />
                        <br />
                        {description}
                    </>
                ) : (
                    '.'
                )}
                <br />
                <br />
                You can log in to your account to see the transaction details.
            </>
        ),
        title: 'You Have Received a Money Request',
    },
    tr: {
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                {full_name}, senden {transaction_amount} tutarında para
                talebinde bulundu
                {description ? (
                    <>
                        {' '}
                        ve şu açıklamayı ekledi:
                        <br />
                        <br />
                        {description}
                    </>
                ) : (
                    '.'
                )}
                <br />
                <br />
                İşlemin detaylarını görmek için hesabına giriş yapabilirsin.
            </>
        ),
        title: 'Hesabına Para İsteği Geldi',
    },
})

const openApp = { en: 'Open App', tr: 'Uygulamayı Aç' }

export default function MoneyRequest(props: Props): ReactElement {
    return (
        <Notice
            button={{ href: appUrl, text: openApp[props.lang] }}
            icon={{
                path: '084140d4-6fbe-44bb-b0b2-5ec6c8e17dad/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

MoneyRequest.PreviewProps = {
    description: 'Akşam yemeği payı',
    full_name: 'Mehmet Yılmaz',
    lang: 'tr',
    name: 'Ayşe',
    transaction_amount: '₺500,00',
} satisfies Props
