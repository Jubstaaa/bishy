export const customerAccount = {
    account: {
        agreements: {
            description: 'Bishy sözleşmelerini ve kullanım koşullarını oku.',
            items: {
                commercialConsent: 'Ticari Elektronik İleti İzni',
                explicitConsent: 'Açık Rıza Metni',
                kvkk: 'KVKK Aydınlatma Metni',
                market: 'Bishy Market Kullanım Koşulları',
                points: 'Bishy Puanlar ve Kazanma Şartları',
                wallet: 'Bireysel Cüzdan Sözleşmesi',
                wheel: 'BishyÇark Genel Kuralları ve Koşulları',
            },
            menuDescription: 'Sözleşmeler ve kullanım koşulları',
            opensInNewTab: '(yeni sekmede açılır)',
            title: 'Sözleşmeler',
        },
        deleteAccount: {
            description: 'Hesabını kalıcı olarak silebilirsin.',
            title: 'Hesabı sil',
        },
        hub: {
            changeEmail: 'E-posta adresini değiştir',
            changePhone: 'Telefon numarasını değiştir',
            menuDescription: 'Telefon, e-posta ve güvenlik ayarları',
            title: 'Hesap ayarları',
        },
    },
    changeEmail: {
        current: 'Mevcut e-posta adresin',
        description:
            'Değiştirmek istediğin e-posta adresine doğrulama için kod göndereceğiz. E-posta adresinin doğruluğundan emin ol.',
        invalid: 'Geçersiz e-posta adresi.',
        new: 'Yeni e-posta adresin',
        otpDescription: '{email} adresine gönderdiğimiz doğrulama kodunu gir.',
        success: 'E-posta adresin başarıyla değiştirildi.',
        title: 'E-posta adresini değiştir',
        warning:
            'E-posta adresini değiştirdikten sonra hesabınla ilgili bilgileri yeni e-posta adresine göndereceğiz.',
    },
    changePhone: {
        current: 'Mevcut telefon numaran',
        description:
            'Değiştirmek istediğin numaraya doğrulama için SMS göndereceğiz. Numaranın doğruluğundan emin ol.',
        new: 'Yeni telefon numaran',
        otpDescription:
            '{phone} numaralı telefona gönderdiğimiz SMS doğrulama kodunu gir.',
        success:
            'Telefon numaran başarıyla değiştirildi. Yeni numaranla tekrar giriş yapman gerekecek.',
        title: 'Telefon numarasını değiştir',
        warning:
            'Telefon numaranı değiştirdikten sonra yeni telefon numaranla tekrar giriş yapman gerekecek.',
    },
    communication: {
        description: 'Bishy sana hangi kanaldan ulaşsın.',
        email: 'E-posta ile bilgilendirme',
        error: 'İletişim tercihlerin yüklenemedi.',
        saved: 'Tercihin kaydedildi.',
        sms: 'SMS ile bilgilendirme',
        title: 'İletişim tercihleri',
    },
    contactChange: {
        acknowledge:
            'Bilgilendirme yazısını okudum, hesabın tek kullanıcısı olduğumu onaylıyorum.',
        continue: 'Devam et',
        liability:
            'Hesabında gerçekleşen işlemlerin tamamından yasal olarak sorumlu olduğunu unutma!',
        send: 'Kod gönder',
        steps: {
            confirm: 'Bilgilendirme',
            done: 'Sonuç',
            otp: 'Doğrulama',
            value: 'Bilgi',
        },
        success: 'İşlem başarılı',
    },
    gates: {
        address: {
            description:
                'Hizmetlerimizi kullanmaya devam edebilmek için adresini onaylamalısın.',
            identityNumber: 'Kimlik numarası',
            serialNumber: 'Seri numarası',
            serialNumberInvalid: 'Geçersiz seri numarası.',
            submit: 'Adresimi doğrula',
            success: 'Adresin başarıyla doğrulandı.',
        },
        addressTitle: 'Adres doğrulama',
        attempts: {
            description: 'Hesabına yapılan son başarısız giriş denemeleri:',
            item: '{date} - {system}',
            ok: 'Tamam',
            title: 'Başarısız giriş denemeleri',
        },
        pin: {
            description:
                'Güvenliğin için PIN kodunu her 6 ayda bir yenilemeni bekliyoruz.',
        },
        pinTitle: 'PIN kodunu yenile',
    },
    login: {
        code: 'SMS ile gelen kod',
        codeDescription: 'Telefonuna gönderilen 6 haneli kodu gir.',
        description: 'Telefon numaran ve PIN kodunla devam et.',
        phone: 'Telefon numarası',
        pin: 'PIN kodu',
        title: 'Bishy hesabına giriş',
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
        logout: {
            confirm: 'Çıkış yap',
            description: 'Hesabından çıkış yapmak istediğine emin misin?',
            title: 'Oturumu kapat',
        },
        photo: {
            change: 'Fotoğrafı değiştir',
            choose: 'Fotoğraf seç',
            failed: 'Fotoğraf yüklenemedi.',
            label: 'Profil fotoğrafı',
            remove: 'Fotoğrafı kaldır',
            removed: 'Fotoğrafın kaldırıldı.',
            saved: 'Fotoğrafın güncellendi.',
        },
        title: 'Profil',
        verifyEmail: 'E-posta adresini doğrula',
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
    verifyEmail: {
        description: 'E-postanı doğrula ve tüm ayrıcalıklardan haberin olsun.',
        otpDescription:
            '{email} adresine gönderilen doğrulama kodunu girmelisin.',
        send: 'Kod gönder',
        sendDescription: '{email} adresini doğrulamak istediğine emin misin?',
        success: 'E-posta adresin başarıyla doğrulandı.',
        title: 'E-postanı doğrula',
    },
} as const
