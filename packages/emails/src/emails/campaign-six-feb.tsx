import type { ReactElement } from 'react'

import { z } from 'zod'

import { Announcement } from '../components/announcement'

export const schema = z.object({})

export default function SixFeb(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    6 Şubat 2023&apos;te yaşanan deprem felaketinin yıl
                    dönümünde, o gün kaybettiğimiz canlar için içimiz hala
                    yanıyor, yaralı kalplerimizin sızısını hep birlikte
                    hissediyoruz.
                    <br />
                    <br />
                    Bu acı günde hep birlikte olduğumuzu bir kez daha
                    hatırlayalım.
                    <br />
                    <b>
                        Unutmadık ve hep hatırlayacağız.
                        <br />
                        Umutla ve sevgiyle.
                    </b>
                </>
            }
            image={{
                path: '4ea6c68d-e5d3-45ad-a81a-becd45acee38/757x420.png',
                width: 300,
            }}
            theme="dark"
            title="Unutmadık, Birlikte Güçlüyüz"
        />
    )
}
