export const legalDocuments = [
    { slug: 'aydinlatma-metni', title: 'KVKK Aydınlatma Metni' },
    { slug: 'cerez-politikasi', title: 'Çerez Politikası' },
    { slug: 'kullanim-sozlesmesi', title: 'Kullanım Sözleşmesi' },
    { slug: 'kvkk', title: 'KVKK' },
] as const

export type LegalSlug = (typeof legalDocuments)[number]['slug']
