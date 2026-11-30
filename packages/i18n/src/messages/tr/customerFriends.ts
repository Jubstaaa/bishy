export const customerFriends = {
    blocked: {
        actions: 'Engellenen işlemler',
        detail: 'Engel ayrıntısı',
        empty: {
            hint: 'Engellediğin hesap yok.',
            title: 'Engellenen hesap yok',
        },
        menuDescription: 'Engellediğin hesapları yönet',
        tip: 'Engellediğin kişileri kolayca görüntüleyebilir ve engel durumlarını yönetebilirsin.',
        title: 'Engellediğin Hesaplar',
        unblock: 'Engeli kaldır',
        unblockAction: '{action} engelini kaldır',
        unblockDescription: 'Engeli kaldırmak istediğine emin misin?',
        unblocked: 'Engel başarıyla kaldırıldı',
        unblockPerson: 'Tüm engelleri kaldır',
    },
    friends: {
        add: {
            accountCode: 'Bishy ID',
            accountCodeInvalid: 'Bishy ID 10 haneli bir sayı olmalı.',
            added: 'Arkadaş başarıyla eklendi.',
            email: 'E-posta adresi',
            emailInvalid: 'Geçerli bir e-posta adresi gir.',
            method: 'Nasıl ekleyelim',
            methods: {
                accountCode: 'Bishy ID ile ekle',
                email: 'E-posta ile ekle',
                phone: 'Telefon numarası ile ekle',
            },
            phone: 'Telefon numarası',
            phoneInvalid: 'Geçerli bir telefon numarası gir.',
            submit: 'Arkadaş ekle',
            tip: 'Arkadaşlarını Bishy ID, telefon numarası, e-posta ya da QR ile kolayca ekleyebilirsin.',
            title: 'Arkadaş Ekle',
        },
        delete: 'Sil',
        deleted: 'Arkadaş silindi.',
        deleteDescription:
            'Bu kişiyi arkadaş listesinden silmek istediğine emin misin?',
        deleteTitle: 'Arkadaşı sil?',
        empty: {
            hint: 'Arkadaşlarını ekleyerek hızlıca para gönderebilirsin.',
            title: 'Henüz arkadaşın yok',
        },
        invite: {
            copied: 'Davet bağlantısı kopyalandı.',
            copy: 'Bağlantıyı kopyala',
            message:
                'Hadi, sen de Bishy kullanmaya başla! Bishy dünyasının avantajlarını kaçırma.\n{url}',
            qrLabel: 'Davet bağlantısı QR kodu',
            share: 'Paylaş',
            subtitle:
                'Arkadaşlarınla daha güçlü, daha hızlı, daha eğlenceli! Kampanyalardan yararlan, birlikte harca.',
            title: 'Arkadaşını Davet Et',
        },
        loadMore: 'Daha fazla göster',
        menuDescription: 'Arkadaşlarını yönet, ekle ve davet et',
        noAccountCode: {
            hint: "Hesabın hazır olduğunda Bishy ID'n burada görünür. Bir süre sonra bu sayfayı yenileyebilirsin.",
            title: 'Hesap kodun henüz oluşturulmadı',
        },
        tip: 'Arkadaş listendekilere hızlı bir şekilde para transferi yapabilirsin.',
        title: 'Arkadaşlarım',
    },
    qr: {
        cameraBusy: 'Kamera başka bir uygulama tarafından kullanılıyor.',
        cameraDenied:
            'Kamera izni verilmedi. Tarayıcı ayarlarından izin verebilir ya da QR kodunun fotoğrafını yükleyebilirsin.',
        cameraMissing: 'Bu cihazda kamera bulunamadı.',
        cameraUnavailable:
            'Kamera açılamadı. QR kodunun fotoğrafını yükleyebilirsin.',
        image: {
            hint: 'PNG veya JPG fotoğraf',
            label: 'QR fotoğrafı yükle',
            notFound: 'Fotoğrafta QR kodu bulunamadı.',
        },
        mine: {
            copied: 'Bağlantı kopyalandı.',
            copy: 'Bağlantıyı kopyala',
            label: 'Bishy QR kodum',
            menuDescription: 'QR kodunu göster ve paylaş',
            message:
                'İşte Bishy bilgilerim:\n\nİsim\n{name}\n\nBishy ID\n{accountCode}\n{url}',
            share: 'Paylaş',
            show: 'QR Kodumu Göster',
            tip: 'QR kodunu göstererek para transfer işlemini başlatabilir veya QR kodunu paylaşabilirsin.',
        },
        pay: {
            confirm: 'Öde',
            confirmDescription:
                'Okunan QR koduyla ödeme yapılacak. Onaylıyor musun?',
            confirmTitle: 'Ödemeyi onayla',
            error: 'QR ile ödeme yapılırken bir sorun oluştu.',
            loading: 'Ödemen gerçekleştiriliyor.',
            menuDescription: 'QR kodunu tarayarak öde',
            noVirtualCard: {
                description:
                    'QR ile ödeme yapabilmek için sanal kart oluşturmalısın.',
                title: 'Sanal Kart Bulunamadı',
            },
            retry: 'Tekrar tara',
            scanned: 'QR kod okundu.',
            success: 'Ödemen başarıyla gerçekleşti.',
            title: 'QR ile Öde',
        },
        scan: 'QR ile tara',
        scannerTip: 'Tarama için QR kodu çerçeveye yerleştir.',
        scanTitle: 'QR kodu tara',
        send: 'QR ile gönder',
    },
} as const
