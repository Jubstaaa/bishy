export interface DocumentEntry {
    slug: string
    title: string
}

export const legalDocuments = [
    {
        slug: 'acik-riza-metni',
        title: 'Vepara Elektronik Para ve Ödeme Hizmetleri Anonim Şirketi Kullanıcı Açık Rıza Metni',
    },
    { slug: 'aydinlatma-metni', title: 'Gizlilik Sözleşmesi' },
    {
        slug: 'complaint-and-satisfaction-policy',
        title: 'ŞİKAYET VE MEMNUNİYET POLİTİKAMIZ',
    },
    {
        slug: 'bireysel-cuzdan-sozlesmesi',
        title: 'VEPARA BİREYSEL CÜZDAN SÖZLEŞMESİ',
    },
    { slug: 'cerez-politikasi', title: 'Çerez Politikamız' },
    { slug: 'information-security', title: 'Bilgi Güvenliği Politikamız' },
    { slug: 'kullanim-sozlesmesi', title: 'HİZMET VE KULLANIM SÖZLEŞMESİ' },
    {
        slug: 'kvkk-aydinlatma',
        title: 'Vepara Mobil Uygulama Kullanıcılarının Kişisel Verilerine Yönelik Aydınlatma Metni',
    },
    {
        slug: 'kvkk',
        title: 'Bishy Yazılım Ticaret ve Sanayi Ltd. Kişisel Verilerin İşlenmesi Aydınlatma Metni',
    },
    {
        slug: 'ticari-elektronik-ileti-izni',
        title: 'TİCARİ ELEKTRONİK İLETİ İZNİ',
    },
] as const satisfies readonly DocumentEntry[]

export const campaignDocuments = [
    {
        slug: 'bishy-market-kullanim-kosullari',
        title: 'BISHY MARKET KULLANIM KOŞULLARI',
    },
    {
        slug: 'bishy-puanlar-ve-kazanma-sartlari',
        title: 'Bishy Puanlar ve Kazanma Şartları',
    },
    { slug: 'cark-genel-kosullar', title: 'GENEL KURALLAR VE KOŞULLAR' },
    {
        slug: 'gizlilik-ve-cerez-politikasi',
        title: 'GİZLİLİK VE KİŞİSEL VERİLERİ KORUMA POLİTİKASI',
    },
    { slug: 'mesafeli-satis-sozlesmesi', title: 'MESAFELİ SATIŞ SÖZLEŞMESİ' },
    { slug: 'uyelik-sozlesmesi', title: 'ÜYELİK SÖZLEŞMESİ' },
] as const satisfies readonly DocumentEntry[]

export const blogPosts: readonly DocumentEntry[] = []
export const pressReleases: readonly DocumentEntry[] = []
export const socialResponsibilityProjects: readonly DocumentEntry[] = []

export type CampaignSlug = (typeof campaignDocuments)[number]['slug']
export type LegalSlug = (typeof legalDocuments)[number]['slug']

export const documentKinds = {
    blog: blogPosts,
    docs: campaignDocuments,
    legal: legalDocuments,
    press: pressReleases,
    projects: socialResponsibilityProjects,
} as const satisfies Record<string, readonly DocumentEntry[]>
