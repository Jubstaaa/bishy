export const customerAccount = {
    communication: {
        description: 'Bishy sana hangi kanaldan ulaşsın.',
        email: 'E-posta ile bilgilendirme',
        error: 'İletişim tercihlerin yüklenemedi.',
        saved: 'Tercihin kaydedildi.',
        sms: 'SMS ile bilgilendirme',
        title: 'İletişim tercihleri',
    },
    gates: {
        addressTitle: 'Adres doğrulama',
        attempts: {
            description: 'Hesabına yapılan son başarısız giriş denemeleri:',
            item: '{date} - {system}',
            ok: 'Tamam',
            title: 'Başarısız giriş denemeleri',
        },
        pinTitle: 'PIN kodunu yenile',
        placeholder: 'Bu adım yakında burada olacak.',
    },
    login: {
        code: 'SMS ile gelen kod',
        codeDescription: 'Telefonuna gönderilen 6 haneli kodu gir.',
        description: 'Telefon numaran ve PIN kodunla devam et.',
        phone: 'Telefon numarası',
        pin: 'PIN kodu',
        title: 'Bishy hesabına giriş',
        unblock: {
            cancel: 'Vazgeç',
            confirm: 'Blokeyi kaldır',
            description:
                'Telefon hattın bloke görünüyor, bu yüzden SMS kodu gönderemiyoruz. Blokeyi kaldırıp tekrar giriş yapmayı deneyebilirsin.',
            done: 'Blokeyi kaldırdık, tekrar giriş yapmayı dene.',
            title: 'Hat blokesini kaldır',
        },
    },
    profile: {
        details: {
            accountCode: 'Hesap kodu',
            email: 'E-posta',
            emailUnverified: 'Doğrulanmadı',
            emailVerified: 'Doğrulandı',
            joined: 'Üyelik tarihi',
            phone: 'Telefon',
            referenceCode: 'Davet kodu',
        },
        error: 'Profilin yüklenemedi.',
        title: 'Profil',
    },
    tour: {
        done: 'Tamam',
        next: 'İleri',
        previous: 'Geri',
        profile: {
            description:
                'Profil detaylarına ve ekstra menü seçeneklerine buradan ulaşabilirsin.',
            title: 'Profilim',
        },
        progress: '{current} / {total}',
        restart: 'Turu yeniden başlat',
        skip: 'Turu atla',
    },
} as const
