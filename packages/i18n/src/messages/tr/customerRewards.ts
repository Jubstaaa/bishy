export const customerRewards = {
    cashback: {
        description: 'Şu an geçerli olan kampanyalar.',
        empty: {
            hint: 'Yeni kampanyalar yayınlandığında burada görünür.',
            title: 'Aktif kampanya yok',
        },
        maxDiscount: 'En fazla {amount}',
        ongoing: 'Süresiz',
        terms: 'Kampanya koşulları',
        title: 'Kampanyalar',
        until: '{date} tarihine kadar',
    },
} as const
