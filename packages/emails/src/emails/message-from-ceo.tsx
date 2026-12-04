import type { ReactElement } from 'react'
import type { ReactNode } from 'react'

import { z } from 'zod'

import type { Copy } from '../schema'

import { CeoMessage } from '../components/ceo-message'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({ name: z.string() })

type Props = z.infer<typeof schema>

const copy = ({
    name,
}: Props): Copy<{ body: ReactNode; greeting: string }> => ({
    en: {
        body: (
            <>
                Thank you for your Bishy membership. It is a great pleasure for
                me to see you as part of the Bishy family. We designed Bishy to
                make your financial life easier, ensure secure transactions, and
                help you earn rewards with every expense.
                <br />
                <br />
                We will strive to do better for you every day because your
                satisfaction is more important to us than anything else.
                <br />
                <br />
                This journey is not just a financial experience for us; it’s a
                success story we are building together. I am truly delighted
                that you are part of this story.
                <br />
                <br />
                For any issues or requests, you can reach me anytime at
                osman.sadik.dogan@bishy.com.tr.
                <br />
                <br />
                Best regards,
                <br />
                Osman Sadık Doğan
                <br />
                Bishy CEO
            </>
        ),
        greeting: `Hello ${name},`,
    },
    tr: {
        body: (
            <>
                Bishy üyeliğin için teşekkür ederim. Seni Bishy ailesinin bir
                parçası olarak görmek benim için büyük bir mutluluk.
                Bishy&apos;i, finansal hayatını kolaylaştırmak, işlemlerini
                güvenle yapmanı sağlamak ve her harcamanda kazanç elde etmen
                için tasarladık.
                <br />
                <br />
                Senin için her gün daha iyisini yapmaya çalışacağız, çünkü
                memnuniyetin bizim için her şeyden daha önemli.
                <br />
                <br />
                Bu yolculuk bizim için sadece bir finansal deneyim değil;
                birlikte ele aldığımız bir başarı hikayesi. Bu hikayenin bir
                parçası olmandan dolayı büyük bir mutluluk duyuyorum.
                <br />
                <br />
                Her türlü sorun ve talebin için bana dilediğin zaman
                osman.sadik.dogan@bishy.com.tr adresinden ulaşabilirsin.
                <br />
                <br />
                Sevgilerimle,
                <br />
                Osman Sadık Doğan
                <br />
                Bishy CEO
            </>
        ),
        greeting: `Merhaba ${name},`,
    },
})

export default function MessageFromCeo(props: Props): ReactElement {
    return <CeoMessage lang={props.lang} {...copy(props)[props.lang]} />
}

MessageFromCeo.PreviewProps = { lang: 'tr', name: 'Ayşe' } satisfies Props
