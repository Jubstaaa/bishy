export const customerRewards = {
    cashback: {
        description: 'Şu an geçerli olan kampanyalar.',
        detail: {
            back: 'Kampanyalara dön',
            maxDiscount: 'En yüksek indirim',
            maxUsage: 'En fazla kullanım',
            notFound: 'Kampanya bulunamadı.',
            period: 'Kampanya geçerlilik tarihi',
            terms: 'Kullanım koşulları',
        },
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
    market: {
        back: 'Markete dön',
        buy: 'Ödülü Al',
        confirm: {
            description: 'Hesabından {amount} puan kullanılacak',
            title: 'Ödülü almak istediğine emin misin?',
        },
        description:
            "Bishy Market'te kazandığın puanlarla dilediğin ödülü seç ve hemen al. Puanlarını biriktir, ödülleri kaçırma.",
        empty: {
            hint: 'Yeni ödüller eklendiğinde burada görünür.',
            title: 'Şu an ödül yok',
        },
        history: {
            empty: {
                hint: 'Aldığın ödüller burada listelenir.',
                title: 'Henüz ödül almadın',
            },
            link: 'Ödül Geçmişi',
            title: 'Ödül Geçmişi',
        },
        menuDescription: 'Puanlarınla ödül al.',
        notEnoughPoints: 'Bu ödül için puanın yetersiz.',
        notFound: 'Ödül bulunamadı.',
        points: 'Toplam Puan {points}',
        progress: '{points} / {price}',
        success: {
            home: 'Ana Sayfaya Git',
            market: 'Markete Git',
            title: 'Ürün başarıyla alındı.',
        },
        title: 'Bishy Market',
    },
    rewardsTour: {
        accounts: {
            description: 'Buradan farklı hesaplar arasında geçiş yapabilirsin.',
            title: 'Hesaplar',
        },
        stories: {
            description:
                'Güncel kampanya ve duyurulara ait hikayeleri burada görüntüleyebilirsin.',
            title: 'Hikayeler',
        },
        wheel: {
            description:
                "BishyÇark'ı çevirmek için kalan süreyi buradan görebilir ve BishyÇark sayfasına gidebilirsin.",
            title: 'BishyÇark',
        },
    },
    stories: {
        next: 'Sonraki hikaye',
        openCategory: '{title} hikayelerini aç',
        previous: 'Önceki hikaye',
        progress: 'Hikaye {current} / {total}',
        title: 'Hikayeler',
        wheelButton: "BishyÇark'a Git",
    },
    wheel: {
        agreements: {
            accept: 'Onayla',
            description:
                'BishyÇark’ı kullanabilmek için BishyÇark ve Bishy Market sözleşmelerini onaylaman gerekiyor.',
            market: 'Bishy Market kullanım koşullarını okudum, onaylıyorum.',
            title: 'BishyÇark',
            wheel: 'BishyÇark genel kuralları ve koşullarını okudum, onaylıyorum.',
        },
        countdown: 'Sonraki çevirme: {time}',
        description:
            'Çarkı 72 saatte bir çevirebilirsin. Kampanya şartları ve detaylar için buraya tıkla.',
        earned: '{point} Puan Kazandın',
        history: {
            empty: {
                hint: 'Çevirdiğinde sonuçların burada listelenir.',
                title: 'Henüz çevirmedin',
            },
            title: 'BishyÇark Geçmişi',
        },
        menuDescription: 'Çarkı çevir, puan kazan.',
        spin: 'Çevirmek İçin Dokun',
        spinning: 'Çark dönüyor',
        title: 'BishyÇark',
        totalPoint: 'Toplam Puan {points}',
        types: {
            pass: 'Pas',
            reward: 'Ödül',
            tryAgain: 'Tekrar Dene',
        },
    },
} as const
