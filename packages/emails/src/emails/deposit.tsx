import type { ReactElement } from 'react'

import { z } from 'zod'

import { appUrl } from '../brand'
import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    account_code: z.string(),
    method: z.enum(['atm', 'wire', 'card']),
    transaction_amount: z.string(),
})

type Method = Props['method']

type Props = z.infer<typeof schema>

const copy = ({
    account_code,
    transaction_amount,
}: Props): Record<Method, NoticeCopy> => ({
    atm: {
        en: {
            subTitle: `A deposit of ${transaction_amount} has been made to your account numbered ${account_code} via ATM. You can freely use this amount in your account. You can log in to your account to see the transaction details.`,
            title: 'Money Deposited to Your Account via ATM',
        },
        tr: {
            subTitle: `${account_code} No'lu hesabına ATM'den ${transaction_amount} tutarında para yükleme işlemin gerçekleştirilmiştir. Hesabında ki bu tutarı özgürce kullanabilirsin. İşlemin detaylarını görmek için hesabına giriş yapabilirsin.`,
            title: "Hesabına ATM'den Para Yüklendi",
        },
    },
    card: {
        en: {
            subTitle: `A deposit of ${transaction_amount} has been made to your account numbered ${account_code} via your Bank/Credit Card. You can freely use this amount in your account. You can log in to your account to see the transaction details.`,
            title: 'Money Deposited to Your Account via Bank/Credit Card',
        },
        tr: {
            subTitle: `${account_code} No'lu hesabına Banka/Kredi Kartın ile ${transaction_amount} tutarında para yükleme işlemin gerçekleştirilmiştir. Hesabında ki bu tutarı dilediğin gibi kullanabilirsin. İşlemin detaylarını görmek için hesabına giriş yapabilirsin.`,
            title: 'Hesabına Banka/Kredi Kartı İle Para Yüklendi',
        },
    },
    wire: {
        en: {
            subTitle: `A deposit of ${transaction_amount} has been made to your account numbered ${account_code} via Wire Transfer. You can freely use this amount in your account. You can log in to your account to see the transaction details.`,
            title: 'Money Deposited to Your Account via Wire Transfer',
        },
        tr: {
            subTitle: `${account_code} No'lu hesabına Havale/EFT ile ${transaction_amount} tutarında para yükleme işlemin gerçekleştirilmiştir. Hesabında ki bu tutarı dilediğin gibi kullanabilirsin. İşlemin detaylarını görmek için hesabına giriş yapabilirsin.`,
            title: 'Hesabına Havale/EFT İle Para Yüklendi',
        },
    },
})

const openApp = { en: 'Open App', tr: 'Uygulamayı Aç' }

export default function Deposit(props: Props): ReactElement {
    const { lang, method } = props
    return (
        <Notice
            button={{ href: appUrl, text: openApp[lang] }}
            icon={{
                path: '08f0f049-58ae-4bb4-bfea-31562bc584e9/160x160.png',
                width: 30,
            }}
            lang={lang}
            {...copy(props)[method][lang]}
        />
    )
}

Deposit.PreviewProps = {
    account_code: '1234567',
    lang: 'tr',
    method: 'atm',
    transaction_amount: '₺1.250,00',
} satisfies Props
