export const backofficeImages = {
    cardTypes: {
        columns: {
            createDate: 'Oluşturulma',
            description: 'Açıklama',
            image: 'Görsel',
            imageUrl: 'Görsel',
            isVirtual: 'Sanal kart',
            name: 'Ad',
            productCode: 'Ürün kodu',
            status: 'Durum',
        },
        create: { title: 'Kart tipi ekle' },
        edit: { title: 'Kart tipini düzenle' },
        filters: {
            isVirtual: 'Sanal',
            name: 'Ad',
            productCode: 'Ürün kodu',
            status: 'Durum',
        },
        show: { title: 'Kart tipi detayı' },
        title: 'Kart tipleri',
    },
    organizationCategories: {
        columns: {
            createDate: 'Oluşturulma',
            darkImageUrl: 'Koyu tema görseli',
            lightImageUrl: 'Açık tema görseli',
            status: 'Durum',
            title: 'Başlık',
        },
        create: { title: 'Kurum kategorisi ekle' },
        edit: { title: 'Kurum kategorisini düzenle' },
        filters: {
            status: 'Durum',
            title: 'Başlık',
        },
        show: { title: 'Kurum kategorisi detayı' },
        title: 'Kurum kategorileri',
    },
    organizations: {
        columns: {
            category: 'Kategori',
            createDate: 'Oluşturulma',
            definitionKey: 'Tanım anahtarı',
            imageUrl: 'Görsel',
            name: 'Ad',
            status: 'Durum',
        },
        create: { title: 'Kurum ekle' },
        edit: { title: 'Kurumu düzenle' },
        filters: {
            name: 'Ad',
            status: 'Durum',
        },
        show: { title: 'Kurum detayı' },
        title: 'Kurumlar',
    },
} as const
