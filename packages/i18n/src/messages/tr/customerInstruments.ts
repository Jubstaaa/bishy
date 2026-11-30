export const customerInstruments = {
    cards: {
        details: {
            contactless: 'Temassız ödeme',
            holder: 'Kart sahibi',
            number: 'Kart numarası',
            online: 'İnternetten ödeme',
            status: 'Durum',
            type: 'Kart türü',
            validThru: 'Son kullanma',
        },
        disabled: 'Kapalı',
        empty: {
            description: 'Kartın oluşturulduğunda burada görünecek.',
            title: 'Henüz kartın yok',
        },
        enabled: 'Açık',
        menuDescription:
            'Mevcut kartlarını görüntüleyebilir, detaylarını inceleyebilir ve kart başvurusunda bulunabilirsin.',
        notFound: 'Bu kart bulunamadı.',
        secretNote:
            'Güvenliğin için kart numarasının tamamı ve güvenlik kodu burada gösterilmez.',
        status: {
            active: 'Aktif',
            blocked: 'Bloklu',
            inactive: 'Etkin değil',
        },
        title: 'Kartlarım',
        type: { physical: 'Fiziksel kart', virtual: 'Sanal kart' },
    },
} as const
