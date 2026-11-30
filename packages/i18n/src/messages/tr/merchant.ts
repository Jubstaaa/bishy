export const merchant = {
    appName: 'Bishy Marka',
    dashboard: {
        charts: {
            notifications: {
                description: 'Okunan ve okunmayan bildirimlerin dağılımı.',
                read: 'Okunmuş',
                title: 'Bildirim durumu',
                unread: 'Okunmamış',
            },
            sales: {
                description: 'Marka satışları için henüz bir rapor yok.',
                title: 'Satış özeti',
            },
        },
        description: 'Hesabının ve bildirimlerinin özeti.',
        kpis: {
            total: 'Toplam bildirim',
            unread: 'Okunmamış bildirim',
        },
        title: 'Genel bakış',
    },
    login: {
        description: 'Marka hesabınla devam et.',
        title: 'Marka paneline giriş',
    },
    notifications: {
        actions: {
            delete: 'Sil',
            deleteAll: 'Tümünü sil',
            markPageRead: 'Sayfadakileri okundu say',
            markRead: 'Okundu say',
        },
        columns: {
            actions: 'İşlemler',
            content: 'İçerik',
            createDate: 'Tarih',
            state: 'Durum',
            title: 'Başlık',
        },
        deleteAll: {
            description: 'Tüm bildirimlerin silinir. Bu işlem geri alınamaz.',
            title: 'Tüm bildirimler silinsin mi?',
        },
        filters: { content: 'İçerik', status: 'Durum', title: 'Başlık' },
        state: { read: 'Okundu', unread: 'Yeni' },
        title: 'Bildirimler',
    },
    profile: {
        details: {
            email: 'E-posta',
            name: 'Ad soyad',
            phone: 'Telefon',
            title: 'Unvan',
        },
        manager: {
            email: 'E-posta',
            name: 'Hesap yöneticisi',
            phone: 'Telefon',
        },
        title: 'Profil',
    },
    resources: {
        dashboard: 'Genel bakış',
        notifications: 'Bildirimler',
        profile: 'Profil',
    },
} as const
