import type {
    BrandGetBrandUserByTokenViewModel,
    CommonGetNotificationsViewModel,
} from '@bishy/api'

export const brandProfile: BrandGetBrandUserByTokenViewModel = {
    createDate: '2026-02-03T09:00:00Z',
    dialCode: '+90',
    email: 'merve.kaya@kahvedunyasi.example',
    employee: {
        createDate: '2026-01-05T09:00:00Z',
        email: 'ayse.demir@bishy.example',
        id: 'e1000000-0000-4000-8000-000000000001',
        imageUrl: {},
        name: 'Ayşe',
        phone: '5550000001',
        status: 0,
        surname: 'Demir',
    },
    id: 'b1000000-0000-4000-8000-000000000001',
    imageUrl: {},
    name: 'Merve',
    phone: '5550000002',
    status: 0,
    surname: 'Kaya',
    title: 'Pazarlama müdürü',
}

const SUBJECTS = [
    ['Yeni kampanya yayında', 'Kahve Dünyası kampanyan yayına alındı.'],
    ['Ödeme dosyası işlendi', 'Yüklediğin ödeme dosyası başarıyla işlendi.'],
    ['Hesap bilgilendirmesi', 'Hesap yöneticin seninle iletişime geçecek.'],
] as const

export const notifications: CommonGetNotificationsViewModel[] = Array.from(
    { length: 45 },
    (_, index) => {
        const [title, content] =
            SUBJECTS[index % SUBJECTS.length] ?? SUBJECTS[0]
        const createDate = new Date(
            Date.UTC(2026, 5, 1 + index, 10)
        ).toISOString()
        return {
            content: `${content} (${String(index + 1)})`,
            createDate,
            date: createDate,
            id: `b2000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
            isRead: index % 3 === 0,
            status: 0,
            title,
            type: 0,
        }
    }
)
