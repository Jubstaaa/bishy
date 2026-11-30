export const customerSupport = {
    callRequest: {
        activeRequest: 'Aktif bir aranma talebin bulunmaktadır.',
        button: 'Aranma talebi oluştur',
        confirmDescription: 'Müşteri temsilcimiz seni en kısa sürede arayacak.',
        confirmTitle: 'Aranma talebi oluşturulsun mu',
        success: 'Aranma talebi başarıyla alındı',
    },
    faq: {
        description: 'Sık sorulan sorular ve cevapları.',
        menuDescription:
            'Aklına takılan sorulara hızlıca göz atarak cevapları bulabilirsin.',
        title: 'Sıkça sorulan sorular',
    },
    feedback: {
        create: {
            description:
                'Geri bildirimlerin bizim için önemlidir. Geri bildirimlerini bir konu seçerek oluşturabilirsin.',
            noTemplates: 'Şu anda seçilebilecek bir konu yok.',
            sent: 'Geri bildirim başarıyla gönderildi.',
            submit: 'Gönder',
            templateHint: 'Geri bildirim konusu',
            templateRequired: 'Geri bildirim konusu seçilmelidir!',
            title: 'Geri bildirim oluştur',
        },
        detail: {
            back: 'Geri bildirimlerime dön',
            description:
                'Geri bildirimlerin bizim için önemlidir. Bildirim detayını bu sayfadan takip edebilirsin.',
            message: 'Mesaj',
            noResponse: 'Henüz bir cevap yok.',
            response: 'Cevap',
            title: 'Geri bildirim detayları',
        },
        list: {
            empty: {
                hint: 'Oluşturduğun geri bildirimler burada görünür.',
                title: 'Geri bildirimin yok',
            },
            title: 'Geçmiş geri bildirimlerim',
        },
        status: {
            answered: 'Cevaplandı',
            open: 'Bekliyor',
        },
    },
    notifications: {
        bellUnread: 'Bildirimler, {count} okunmamış',
        delete: 'Bildirimi sil',
        deleteAll: 'Tümünü sil',
        deleteAllDescription: 'Tüm bildirimlerin silinecek.',
        deleteAllTitle: 'Bildirimler silinsin mi',
        empty: {
            hint: 'Yeni bildirimlerin burada görünür.',
            title: 'Bildirimin yok',
        },
        markAllRead: 'Bu sayfayı okundu yap',
        markRead: 'Okundu yap',
        next: 'Sonraki',
        open: 'Aç',
        pagination: 'Bildirim sayfaları',
        previous: 'Önceki',
        title: 'Bildirimler',
        unread: 'Yeni',
    },
    support: {
        activeCount: '{count} aktif geri bildirimin var',
        contact: {
            callCenter: 'Çağrı merkezi',
            email: 'E-posta adresi',
            website: 'Web sitesi',
        },
        description:
            'Desteğe ihtiyacın olması halinde, aşağıdaki iletişim kanallarından bize ulaşabilir veya geri bildirim formumuzu doldurabilirsin.',
        email: 'destek@bishy.com.tr',
        feedback: 'Geri bildirim oluştur',
        history: 'Geçmiş geri bildirimlerim',
        menuDescription:
            'Çağrı merkezi, e-posta ve geri bildirim ile bize ulaş.',
        phone: '444 27 49',
        title: 'Destek merkezi',
        website: 'bishy.com.tr',
    },
} as const
