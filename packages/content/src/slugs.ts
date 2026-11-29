export interface DocumentEntry {
    slug: string
    title: string
}

export const legalDocuments = [
    { slug: 'aydinlatma-metni', title: 'Gizlilik Sözleşmesi' },
    {
        slug: 'complaint-and-satisfaction-policy',
        title: 'ŞİKAYET VE MEMNUNİYET POLİTİKAMIZ',
    },
    { slug: 'cerez-politikasi', title: 'Çerez Politikamız' },
    { slug: 'information-security', title: 'Bilgi Güvenliği Politikamız' },
    { slug: 'kullanim-sozlesmesi', title: 'HİZMET VE KULLANIM SÖZLEŞMESİ' },
    {
        slug: 'kvkk',
        title: 'Bishy Yazılım Ticaret ve Sanayi Ltd. Kişisel Verilerin İşlenmesi Aydınlatma Metni',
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

export const pageDocuments = [
    { slug: 'about-us', title: 'Hakkımızda' },
    { slug: 'contact', title: 'İletişim' },
] as const satisfies readonly DocumentEntry[]

export const blogPosts: readonly DocumentEntry[] = []
export const pressReleases: readonly DocumentEntry[] = []
export const socialResponsibilityProjects: readonly DocumentEntry[] = []

export type CampaignSlug = (typeof campaignDocuments)[number]['slug']
export type LegalSlug = (typeof legalDocuments)[number]['slug']
export type PageSlug = (typeof pageDocuments)[number]['slug']

export const documentKinds = {
    blog: blogPosts,
    docs: campaignDocuments,
    legal: legalDocuments,
    pages: pageDocuments,
    press: pressReleases,
    projects: socialResponsibilityProjects,
} as const satisfies Record<string, readonly DocumentEntry[]>
