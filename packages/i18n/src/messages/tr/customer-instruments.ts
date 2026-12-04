export const customerInstruments = {
    bankAccounts: {
        add: 'Banka hesabı ekle',
        addFromWithdraw: 'Banka hesabı ekle',
        bankName: 'Banka',
        delete: {
            confirm: 'Hesabı sil',
            description: 'Banka hesabını silmek istediğine emin misin?',
            title: 'Banka hesabını sil?',
        },
        deleted: 'Banka hesabı silindi.',
        empty: {
            description: 'Para çekebilmek için bir banka hesabı eklemelisin.',
            title: 'Henüz banka hesabın yok',
        },
        form: {
            addTitle: 'Banka hesabı ekle',
            editTitle: 'Banka hesabını düzenle',
            iban: 'IBAN',
            name: 'Hesap adı',
            nameInvalid: 'Hesap adı en az 2 karakter olmalı.',
            save: 'Kaydet',
            tip: 'Kendine ait banka hesabını IBAN bilgisini girerek ekleyebilirsin.',
        },
        menuDescription:
            'Bishy bakiyeni dilediğin zaman kendi banka hesaplarına çekebilirsin.',
        notFound: 'Bu banka hesabı bulunamadı.',
        saved: 'Banka hesabı kaydedildi.',
        tip: 'Bishy bakiyeni dilediğin zaman kendi banka hesaplarına çekebilirsin. Buradan yeni hesap ekleyebilir, mevcut hesaplarını düzenleyebilirsin.',
        title: 'Banka hesaplarım',
    },
    bankCards: {
        add: 'Banka/kredi kartı ekle',
        delete: {
            confirm: 'Kartı sil',
            description: 'Banka/kredi kartını silmek istediğine emin misin?',
            title: 'Banka/kredi kartını sil?',
        },
        deleted: 'Banka/kredi kartı silindi.',
        empty: {
            description:
                'Para yüklemek için kendine ait bir banka veya kredi kartı ekleyebilirsin.',
            title: 'Henüz banka veya kredi kartın yok',
        },
        form: {
            addTitle: 'Banka/kredi kartı ekle',
            editTip:
                'Güvenliğin için yalnızca kartın adını değiştirebilirsin. Kart bilgileri için kartı silip yeniden ekle.',
            editTitle: 'Banka/kredi kartını düzenle',
            name: 'Kart adı',
            nameInvalid: 'Kart adı 2 ile 50 karakter arasında olmalı.',
            save: 'Kaydet',
            tip: 'Para yükleme işlemleri için kendine ait banka/kredi kartını ekleyebilirsin. Kart bilgileri kaydedilirken doğrudan gönderilir, bu cihazda saklanmaz.',
        },
        menuDescription:
            'Bishy bakiyeni kendi banka veya kredi kartlarınla yükleyebilirsin.',
        notFound: 'Bu kart bulunamadı.',
        saved: 'Banka/kredi kartı kaydedildi.',
        tip: 'Bishy bakiyeni kendine ait banka/kredi kartlarından istediğin zaman yükseltebilirsin. Güvenliğin için kart numarasının yalnızca son dört hanesi gösterilir.',
        title: 'Banka/kredi kartlarım',
    },
    cardFields: {
        cvv: 'CVV',
        cvvInvalid: 'CVV 3 haneli olmalı.',
        expiry: 'SKT (AA/YY)',
        expiryInvalid: 'Geçerli bir son kullanma tarihi gir.',
        number: 'Kart numarası',
    },
    cards: {
        actions: {
            activate: 'Fiziksel kartını aktive et',
            create: 'Kart oluştur',
        },
        activation: {
            submit: 'Aktive et',
            success: 'Fiziksel kartın aktive edildi.',
            tip: 'Fiziksel kartını aktive edebilmek için kart bilgilerini doğru ve eksiksiz girmelisin. Bu bilgiler saklanmaz.',
            title: 'Fiziksel kartını aktive et',
        },
        blockedBanner:
            'Bu kart kayıp veya çalıntı olarak bildirildi ve kullanıma kapalı.',
        create: {
            noAccount: 'Kart oluşturmak için varsayılan bir hesabın olmalı.',
            notAllowed: 'Şu an yeni kart oluşturamazsın.',
            noTypes: 'Şu an oluşturulabilecek bir kart türü yok.',
            submit: 'Kartı oluştur',
            success: 'Kart başarıyla oluşturuldu.',
            tip: 'Oluşturmak istediğin kart türünü seçebilirsin.',
            title: 'Kart oluştur',
            types: 'Kart türü',
        },
        details: {
            contactless: 'Temassız ödeme',
            holder: 'Kart sahibi',
            number: 'Kart numarası',
            online: 'İnternetten ödeme',
            status: 'Durum',
            type: 'Kart türü',
            validThru: 'Son kullanma',
        },
        empty: {
            description: 'Kartın oluşturulduğunda burada görünecek.',
            title: 'Henüz kartın yok',
        },
        menuDescription:
            'Mevcut kartlarını görüntüleyebilir, ayarlarını değiştirebilir ve kart başvurusunda bulunabilirsin.',
        notFound: 'Bu kart bulunamadı.',
        options: {
            active: 'Kart kullanıma açık',
            failed: 'Ayar kaydedilemedi, tekrar dene.',
            report: 'Kayıp/çalıntı bildir',
            reportConfirm: 'Bildir ve kapat',
            reportDescription:
                'Bu işlemi geri alamazsın. Kartın kullanıma kapatılacak ve bir daha kullanılamayacak. Devam etmek istediğine emin misin?',
            reported: 'Kayıp/çalıntı bildirimin alındı.',
            reportTitle: 'Kayıp/çalıntı bildir',
            title: 'Kart ayarları',
        },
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
