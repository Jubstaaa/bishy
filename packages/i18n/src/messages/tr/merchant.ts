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
        avatar: {
            current: 'Profil fotoğrafı',
            error: 'Fotoğraf yüklenemedi.',
            submit: 'Fotoğrafı kaydet',
            success: 'Profil fotoğrafın güncellendi.',
        },
        communication: {
            description:
                'Bu tercihler şu an yalnızca görüntülenebilir; marka hesapları için değiştirme henüz desteklenmiyor.',
            email: 'E-posta',
            none: 'Bu hesap için kayıtlı bir iletişim tercihi yok.',
            off: 'Kapalı',
            on: 'Açık',
            sms: 'SMS',
            title: 'İletişim tercihleri',
        },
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
        support: 'Destek',
        taxExemption: 'Vergi muafiyeti',
    },
    support: {
        corporate: {
            email: 'kurumsaldestek@bishy.com.tr',
            name: 'Bishy Payment',
            phone: '444 27 49',
            role: 'Bishy Payment Kurumsal Destek',
        },
        description: 'Hesap yöneticine ve kurumsal desteğe buradan ulaş.',
        manager: 'Hesap yöneticin',
        title: 'Destek',
    },
    taxExemption: {
        description:
            'Yemek bedelinin vergi muafiyetinden yıllık tasarrufunu hesapla. Hesap bu sayfada yapılır, hiçbir bilgi kaydedilmez.',
        fields: {
            dailyMealCost: 'Günlük yemek bedeli (TL)',
            employeeCount: 'Çalışan sayısı',
            exemptionPercent: 'Vergi muafiyeti (%)',
            monthCount: 'Ay sayısı',
            workingDays: 'Ayda çalışılan gün sayısı',
        },
        result: 'Yıllık tasarruf',
        title: 'Vergi muafiyeti hesaplama',
    },
} as const
