import type { Locale } from '@bishy/i18n'

import type { Cashback } from '@/lib/api-types'

import { formatDiscount } from '@/lib/format'

export interface Brand {
    discount: string
    id: Cashback['id']
    logo: string
    title: string
}

export function toBrands(
    cashbacks: readonly Cashback[],
    locale: Locale
): Brand[] {
    return cashbacks.flatMap(cashback =>
        cashback.lightImageUrl.thumbnail
            ? [
                  {
                      discount: formatDiscount(cashback, locale),
                      id: cashback.id,
                      logo: cashback.lightImageUrl.thumbnail,
                      title: cashback.title,
                  },
              ]
            : []
    )
}
