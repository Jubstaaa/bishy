import type { ReactElement, ReactNode } from 'react'

import { Section, Text } from '@react-email/components'

import type { Copy, Lang } from '../schema'

import { color } from '../brand'

const footerCopy: Copy<ReactNode> = {
    en: (
        <>
            Bishy Software Trade and Industry Limited Company operates at the
            address AntPlato Plaza, Floor 12, Halkalı Merkez, Dereboyu Street
            No:4, Door No:93, 34303 Küçükçekmece/Istanbul.
            <br />
            <br />
            Our company is registered in the Turkish Trade Registry with the
            Mersis number 0168114124700001.
            <br />
            <br />
            Transparency and accessibility are among our priorities with our
            business partners and users.
            <br />
            For more information about our services, products, or collaboration
            opportunities, you can visit bishy.com.tr, contact us via the email
            address support@bishy.com.tr, or reach us at 444 27 49.
        </>
    ),
    tr: (
        <>
            Bishy Yazılım Ticaret ve Sanayi Limited Şirketi, Halkalı Merkez,
            Dereboyu Caddesi No:4 Kapı No:93, 34303 Küçükçekmece/İstanbul
            AntPlato Plaza Kat:12 adresinde hizmet vermektedir.
            <br />
            <br />
            Şirketimiz, 0168114124700001 Mersis numarası ile Türkiye Ticaret
            Sicilinde kayıtlıdır.
            <br />
            <br />
            İş ortaklarımız ve kullanıcılarımızla olan şeffaflık ve
            erişebilirlik önceliklerimiz arasındadır.
            <br />
            Hizmetlerimiz, ürünlerimiz veya işbirliği fırsatları hakkında daha
            fazla bilgi almak için bishy.com.tr websitesini ziyaret edebilir,
            destek@bishy.com.tr mail adresinden veya 444 27 49 numaralı
            telefondan bize ulaşabilirsin.
        </>
    ),
}

export function Footer({ lang }: { lang: Lang }): ReactElement {
    return (
        <Section
            style={{
                backgroundColor: color.footerBackground,
                padding: '8px 16px',
                textAlign: 'center',
            }}>
            <Text
                style={{
                    color: color.footerText,
                    fontSize: 10,
                    lineHeight: 1.4,
                    margin: 0,
                }}>
                {footerCopy[lang]}
            </Text>
        </Section>
    )
}
