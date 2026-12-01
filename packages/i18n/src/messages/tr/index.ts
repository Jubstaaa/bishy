import { about } from './about'
import { auth } from './auth'
import { backoffice } from './backoffice'
import { cashback } from './cashback'
import { customer } from './customer'
import { dashboard } from './dashboard'
import { errors } from './errors'
import { home } from './home'
import { merchant } from './merchant'
import { payLink } from './payLink'
import { vpos } from './vpos'

export const tr = {
    about,
    auth,
    backoffice,
    blog: {
        description:
            'En son haberlerimiz, içgörülerimiz ve hikayelerimizle güncel kalın',
        title: 'Bishy Blog',
    },
    card: {
        description: 'Çok Yakında',
        empty: 'Kart türleri şu anda gösterilemiyor. Lütfen daha sonra tekrar deneyin.',
        title: 'Bishy Kartın\ngüzel günlerde\nharcaman için',
        types: 'Kart Türleri',
    },
    cashback,
    common: {
        appName: 'Bishy',
        loading: 'Yükleniyor',
        next: 'Sonraki',
        previous: 'Önceki',
    },
    consent: {
        accept: 'Kabul et',
        decline: 'Reddet',
        description: 'Reklam çerezlerine izin verir misiniz?',
        policy: 'Çerez Politikası',
        title: 'Çerez tercihi',
    },
    contact: {
        address:
            'ODTÜ Kuzey Kıbrıs Kampusu, 99738 Kalkanlı, Güzelyurt, KKTC / Mersin 10, Türkiye',
        addressLabel: 'Adres',
        email: 'E-posta',
        emailAddress: 'info@bishy.com.tr',
        fullName: 'Tam Ad',
        message: 'Mesaj',
        phone: 'Telefon',
        phoneNumber: '444 2 749',
        reach: 'Bize Ulaşın',
        rejected:
            'Mesajınız kabul edilmedi. Lütfen bilgilerinizi kontrol edip tekrar deneyin.',
        sent: 'Mesajınız bize ulaştı. Teşekkür ederiz.',
        subject: 'Konu',
        submit: 'Gönder',
        title: 'İletişim Formu',
        tooMany: 'Çok fazla deneme yaptınız. Lütfen biraz bekleyin.',
        unavailable:
            'Mesaj şu anda gönderilemiyor. Lütfen daha sonra tekrar deneyin.',
    },
    contract: {
        notice: 'Bu belge, bağlantıdaki bilgilerle doldurulmuş bir bilgilendirme örneğidir; bağlayıcı sipariş sözleşmesi uygulama içinde size sunulandır.',
    },
    customer,
    dashboard,
    errors,
    faq: {
        empty: 'Sık sorulan sorular şu anda gösterilemiyor. Lütfen daha sonra tekrar deneyin.',
        title: 'Sormak istediğin bishy var mı?',
    },
    fees: {
        daily: 'Günlük Limit',
        empty: 'Ücret ve limit bilgileri şu anda gösterilemiyor. Lütfen daha sonra tekrar deneyin.',
        free: 'Ücretsiz',
        limits: 'Hesap Limitleri',
        monthly: 'Aylık Limit',
        process: 'İşlem Ücretleri',
        title: 'Ücretler ve Limitler',
        unlimited: 'Sınırsız',
    },
    footer: {
        complaint: 'Şikayet ve Memnuniyet Politikası',
        cookie: 'Çerez Politikası',
        copyright: '© 2025 Bishy. Tüm hakları saklıdır.',
        etbis: 'Bishy ETBİS Kaydı',
        getItFree: 'Ücretsiz Edin',
        kvkk: 'KVKK',
        legal: 'Hukuki',
        mastercard: 'Mastercard',
        privacy: 'Gizlilik Sözleşmesi',
        products: 'Bishy',
        security: 'Bilgi Güvenliği',
        usage: 'Kullanım Sözleşmesi',
    },
    hakem: {
        brochure: 'Ek3 - Hakem heyeti broşür',
        info: 'Ek1 - Bilgilendirme metni',
        listLabel: 'Hakem heyeti belgeleri',
        regulation: 'Ek2 - Bireysel müşteri hakem heyeti yönetmeliği',
        title: 'TÖDEB Hakem Heyeti',
    },
    home,
    landing: {
        faqs: 'SSS',
    },
    merchant,
    meta: {
        cardDescription:
            'Bishy Kart ile güzel günlerde harcamanın keyfini çıkar; sanal ve fiziksel kart türlerini incele.',
        cashbackDescription:
            'Bishy Dijital Cüzdan uygulamasını indir, harcama yaptıkça cashback kazan. Alt limit sınırı olmadan, ne kadar harcarsan o kadar kazandıran cashback kampanyaları seni bekliyor.',
        contactDescription: 'Sorularınızı yanıtlamak için buradayız',
        description:
            'Her an, her yerde ücretsiz para transferi yap, Bishy Card ile ücretsiz harcama özgürlüğünün tadını çıkar, internette ve dünyada dilediğin gibi harca, anında nakit avantajını yakala.',
        faqDescription:
            'Bishy hakkında sık sorulan soruların yanıtlarını burada bulabilirsin.',
        feesDescription:
            'Bishy hesabındaki işlemlerin ücretlerini ve hesap limitlerini buradan inceleyebilirsin.',
        hakemDescription:
            'TÖDEB Hakem Heyeti başvurusuna ilişkin bilgilendirme metni, yönetmelik ve broşür.',
        payLinkDescription:
            'Ödeme almak için IBAN ya da hesap bilgisi paylaşmana gerek yok. Bishy ile anında bir ödeme bağlantısı oluştur, müşterilerine güvenli bir ödeme seçeneği sun.',
        title: 'Bishy',
        vposDescription:
            'Bishy sanal POS çözümleri ile hızlı ve güvenli ödeme al, esnek taksit seçeneklerinden ve kolay entegrasyondan yararlan.',
    },
    nav: {
        about: 'Hakkımızda',
        blog: 'Blog',
        card: 'Bishy Kart',
        cashback: 'Cashback',
        contact: 'İletişim',
        corporate: 'Kurumsal',
        faq: 'SSS',
        fees: 'Ücretler ve Limitler',
        hakem: 'TÖDEB Hakem Heyeti',
        home: 'Ana Sayfa',
        individual: 'Bireysel',
        label: 'Ana gezinme',
        menu: 'Menu',
        payLink: 'Link ile Öde',
        posApply: 'POS Başvuru',
        press: 'Basında Biz',
        projects: 'Sosyal Sorumluluk Projeleri',
        skip: 'Ana içeriğe geç',
        vpos: 'Sanal POS',
    },
    notFound: {
        back: 'Ana Sayfaya Git',
        description:
            'Aradığınız sayfayı bulamadık. Ana sayfaya dönerek yeniden başlayabilirsiniz.',
        title: 'Sayfa Bulunamadı!',
    },
    payLink,
    press: {
        description: 'Bishy ile ilgili en güncel haberler ve duyurular',
        empty: 'Henüz yayınlanmış bir basın bülteni bulunmamaktadır.',
        title: 'Basında Biz',
    },
    projects: {
        description:
            "Bishy'nin dahil olduğu sosyal sorumluluk projeleri ve topluma katkı çalışmaları",
        title: 'Sosyal Sorumluluk Projeleri',
    },
    theme: {
        dark: 'Koyu temaya geç',
        light: 'Açık temaya geç',
    },
    vpos,
} as const
