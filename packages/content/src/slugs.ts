export const legalDocuments = [
    { slug: 'aydinlatma-metni', title: 'Aydınlatma Metni' },
    { slug: 'cerez-politikasi', title: 'Çerez Politikası' },
    { slug: 'kullanim-sozlesmesi', title: 'Kullanım Sözleşmesi' },
    { slug: 'kvkk', title: 'KVKK Politikası' },
] as const

export type LegalSlug = (typeof legalDocuments)[number]['slug']
