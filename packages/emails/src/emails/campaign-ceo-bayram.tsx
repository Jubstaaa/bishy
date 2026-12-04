import type { ReactElement } from 'react'

import { z } from 'zod'

import { CeoMessage } from '../components/ceo-message'

export const schema = z.object({ first_name: z.string() })

type Props = z.infer<typeof schema>

export default function CampaignCeoBayram({ first_name }: Props): ReactElement {
    return (
        <CeoMessage
            body={
                <>
                    Paylaşmanın, bir arada olmanın ve kalpleri birleştirmenin
                    kıymetini hatırladığımız bu güzel Ramazan Bayramı’nda, Bishy
                    ailesinin çok değerli bir parçası olduğun için sana gönülden
                    teşekkür ediyorum.
                    <br />
                    <br />
                    Hayatın her anında yanında olmayı hedefleyen finansal bir
                    yol arkadaşı olarak, bayramının huzur, sağlık ve mutluluk
                    getirmesini dilerim.
                    <br />
                    <br />
                    Sevdiklerinle birlikte kalplerinizin tebessüm edeceği bir
                    bayram olsun.
                    <br />
                    <br />
                    Her zaman yanındayım.
                    <br />
                    Sevgilerimle,
                    <br />
                    Osman Sadık Doğan
                </>
            }
            greeting={`Sevgili ${first_name},`}
        />
    )
}

CampaignCeoBayram.PreviewProps = { first_name: 'Ayşe' } satisfies Props
