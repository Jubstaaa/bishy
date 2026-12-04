export const backofficeAccess = {
    employees: {
        columns: {
            createDate: 'Oluşturulma',
            email: 'E-posta',
            name: 'Ad soyad',
            phone: 'Telefon',
            role: 'Rol',
            status: 'Durum',
        },
        create: { title: 'Çalışan ekle' },
        edit: { title: 'Çalışanı düzenle' },
        filters: { name: 'Ad soyad', role: 'Rol', status: 'Durum' },
        form: {
            password: 'Şifre',
            userId: 'Kullanıcı kimliği',
        },
        show: { title: 'Çalışan detayı' },
        title: 'Çalışanlar',
    },
    roles: {
        columns: {
            createDate: 'Oluşturulma',
            description: 'Açıklama',
            key: 'Anahtar',
            name: 'Ad',
            permissions: 'Yetkiler',
            status: 'Durum',
            userType: 'Kullanıcı tipi',
        },
        create: { title: 'Rol ekle' },
        edit: { title: 'Rolü düzenle' },
        filters: { name: 'Ad', status: 'Durum', userType: 'Kullanıcı tipi' },
        show: { title: 'Rol detayı' },
        title: 'Roller',
    },
} as const
