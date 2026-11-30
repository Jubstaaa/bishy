import { backofficeAccess } from './backofficeAccess'
import { backofficeCampaigns } from './backofficeCampaigns'
import { backofficeContent } from './backofficeContent'
import { backofficeCustomers } from './backofficeCustomers'
import { backofficeImages } from './backofficeImages'
import { backofficeLedger } from './backofficeLedger'
import { backofficeMaster } from './backofficeMaster'
import { backofficeReports } from './backofficeReports'
import { backofficeSupport } from './backofficeSupport'
import { backofficeTemplates } from './backofficeTemplates'

export const backoffice = {
    ...backofficeImages,
    ...backofficeCampaigns,
    ...backofficeLedger,
    ...backofficeReports,
    ...backofficeMaster,
    ...backofficeSupport,
    ...backofficeAccess,
    ...backofficeContent,
    ...backofficeCustomers,
    ...backofficeTemplates,
    accounts: {
        columns: {
            balance: 'Bakiye',
            createDate: 'Oluşturulma',
            creditBalance: 'Alacak',
            currency: 'Para birimi',
            debitBalance: 'Borç',
            iban: 'IBAN',
            isDefault: 'Varsayılan',
            status: 'Durum',
        },
        filters: { iban: 'IBAN', status: 'Durum' },
        show: { title: 'Hesap detayı' },
        title: 'Hesaplar',
    },
    appName: 'Bishy Yönetim',
    common: {
        no: 'Hayır',
        notFound: 'Kayıt bulunamadı.',
        yes: 'Evet',
    },
    dashboard: {
        charts: {
            amounts: {
                description: 'Türlerine göre bugünkü işlem tutarları.',
                title: 'Bugünkü işlem tutarları',
            },
            counts: {
                description: 'Türlerine göre bugünkü işlem adetleri.',
                title: 'Bugünkü işlem adetleri',
            },
            types: {
                cancel: 'İptal',
                cashback: 'Cashback',
                deposit: 'Para yatırma',
                payment: 'Ödeme',
                refund: 'İade',
                transfer: 'Transfer',
                withdraw: 'Para çekme',
            },
            users: {
                completed: 'Kaydı tamamlanan',
                description:
                    'Toplam kullanıcıların kayıt durumuna göre dağılımı.',
                title: 'Kullanıcı kayıt durumu',
                uncompleted: 'Kaydı tamamlanmayan',
            },
        },
        description: 'Cüzdan ve kullanıcı hareketlerinin günlük özeti.',
        kpis: {
            dailyDepositAmount: 'Bugünkü yatırım',
            dailyNewUsers: 'Bugünkü yeni kullanıcı',
            dailyPaymentAmount: 'Bugünkü ödeme',
            dailyTransferCount: 'Bugünkü transfer',
            totalBalanceInWallet: 'Cüzdanlardaki toplam bakiye',
            totalCompletedUserCount: 'Kaydı tamamlanan kullanıcı',
            totalUnCompletedUserCount: 'Kaydı tamamlanmayan kullanıcı',
            totalUserCount: 'Toplam kullanıcı',
        },
        title: 'Genel bakış',
    },
    login: {
        description: 'Çalışan hesabınla devam et.',
        title: 'Yönetim paneline giriş',
    },
    profile: {
        details: {
            email: 'E-posta',
            name: 'Ad Soyad',
            phone: 'Telefon',
            since: 'Kayıt tarihi',
        },
        title: 'Profilim',
    },
    referenceCodes: {
        columns: {
            code: 'Kod',
            createDate: 'Oluşturulma',
            isDefault: 'Varsayılan',
            referredAmount: 'Davet edilen tutarı',
            referrerAmount: 'Davet eden tutarı',
            status: 'Durum',
        },
        create: {
            code: 'Kod',
            currencyId: 'Para birimi',
            referredAmount: 'Davet edilen tutarı',
            referrerAmount: 'Davet eden tutarı',
            title: 'Referans kodu oluştur',
            userId: 'Kullanıcı kimliği',
            userType: 'Kullanıcı tipi',
        },
        edit: { status: 'Durum', title: 'Referans kodunu düzenle' },
        filters: { code: 'Kod', status: 'Durum' },
        show: { title: 'Referans kodu detayı' },
        title: 'Referans kodları',
    },
    resources: {
        accounts: 'Hesaplar',
        bankBins: "Banka BIN'leri",
        banks: 'Bankalar',
        brands: 'Markalar',
        callRequests: 'Arama talepleri',
        cardTypes: 'Kart tipleri',
        communicationCampaigns: 'İletişim kampanyaları',
        contacts: 'İletişim mesajları',
        contractedBankAccounts: 'Anlaşmalı banka hesapları',
        corporates: 'Kurumsal hesaplar',
        customerEventReports: 'Müşteri olay raporları',
        customerReports: 'Müşteri raporları',
        customers: 'Müşteriler',
        dashboard: 'Genel bakış',
        employees: 'Çalışanlar',
        faqs: 'Sık sorulan sorular',
        feedbacks: 'Geri bildirimler',
        feedbackTemplates: 'Geri bildirim şablonları',
        notificationLogs: 'Bildirim kayıtları',
        notificationTemplateConfigs: 'Bildirim ayarları',
        notificationTemplates: 'Bildirim şablonları',
        organizationCategories: 'Kurum kategorileri',
        organizations: 'Kurumlar',
        profile: 'Profilim',
        referenceCodes: 'Referans kodları',
        roles: 'Roller',
        smsLogs: 'SMS kayıtları',
        smsTemplates: 'SMS şablonları',
        templateParameters: 'Şablon parametreleri',
        transactions: 'Hesap hareketleri',
        uncompletedCustomers: 'Tamamlanmamış müşteriler',
        vposApplies: 'VPOS başvuruları',
    },
    userTypes: {
        brand: 'Marka',
        corporate: 'Kurumsal',
        customer: 'Müşteri',
        employee: 'Çalışan',
    },
} as const
