export const errors = {
    actionFailed: 'İşlem tamamlanamadı',
    actionSucceeded: 'İşlem tamamlandı',
    blocked: 'Hesabın şu an kullanıma kapalı. Destek ekibiyle iletişime geç.',
    conflict: 'Bu kayıt zaten var ya da başka bir işlemle çakışıyor.',
    forbidden: 'Bu işlem için yetkin yok.',
    network: 'Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.',
    notFound: 'Aradığın kayıt bulunamadı.',
    offline:
        'İnternet bağlantın yok. Bağlantı gelince işlemlerin devam edecek.',
    rateLimited: 'Çok fazla deneme yaptın. Biraz bekleyip tekrar dene.',
    rateLimitedAfter:
        'Çok fazla deneme yaptın. {seconds} saniye sonra tekrar dene.',
    server: 'Sunucuda bir sorun oluştu. Biraz sonra tekrar dene.',
    succeeded: 'Başarılı',
    supportCode: 'Destek kodu: {code}',
    timeout: 'İstek zaman aşımına uğradı. Biraz sonra tekrar dene.',
    unauthorized: 'Oturumun sona erdi. Lütfen yeniden giriş yap.',
    uncertainOutcome: 'İşlem sonucu belirsiz, işlemlerini kontrol et.',
    unknown: 'Bir şeyler yanlış gitti. Biraz sonra tekrar dene.',
    validation: 'Girdiğin bilgileri kontrol et.',
} as const
