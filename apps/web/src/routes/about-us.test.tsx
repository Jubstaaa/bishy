import { getMessages } from '@bishy/i18n/catalog'
import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, stubSiteEnv } from '@/test/fixtures'

import { AboutPage, aboutUsMetadata } from './about-us'

const metadata = aboutUsMetadata('tr')

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

const texts = (container: HTMLElement, selector: string): string[] =>
    [...container.querySelectorAll(selector)].map(node => node.textContent)

describe('about us page', () => {
    it('renders the headings and sentences of the old site from the catalog', async () => {
        const { container } = render(AboutPage({ locale: 'tr' }))
        expect(texts(container, 'h1, h2, h3')).toEqual([
            'Hakkımızda',
            'Tarihçemiz',
            'Misyonumuz',
            'Vizyonumuz',
            'Değerlerimiz',
            'Güvenilirlik',
            'İnovasyon',
            'Kullanıcı Odaklılık',
            'Güvenlik',
            'Sektörel Hedefler',
            'Sektör',
            'Yeni Teknolojiler ve İnovasyon',
            'Uluslararası Genişleme',
            'Güvenlik ve Uyumluluk',
            'Müşteri Deneyimi',
            'Stratejik Ortaklıklar',
        ])
        expect(texts(container, 'p')).toEqual([
            'Bishy 2021 yılında temelleri atılmış bir finansal teknoloji şirketidir. İnsanların satın alım gücünü arttırmak için finansal teknoloji ve stratejik iş ortaklıkları geliştirmek üzere kurulmuştur.',
            'Kullanıcılarımız için güvenli, hızlı ve erişilebilir ödeme çözümleri sunarak finansal işlemleri kolaylaştırmak. Yenilikçi teknolojilerle müşteri memnuniyetini arttırmak ve her kesimden birey ve işletmelere değer katmak.',
            'Global ölçekte güvenli, hızlı ve yenilikçi ödeme çözümleri sunarak bireyler ve işletmeler arasında finansal bağlantılar kurmak. Müşteri deneyimini ön planda tutarak dijital dönüşümde öncü olmak ve her türlü finansal işlemi kolaylaştırmak.',
            'Paydaşlarımıza her işlemde güvenilir ödeme süreçleri sağlamak.',
            'Sürekli gelişen teknolojiyi ödeme süreçlerine entegre ederek daha inovatif finans çözümleri geliştirmek.',
            'Kullanıcılarımızın ihtiyaçlarını anlamak ve en iyi hizmeti sunmak.',
            'Tüm işlemlerde en üst düzeyde güvenlik önlemleri almak ve veri koruma standartlarına uymak.',
            'Kısa süre (24 ay) içinde hedef pazarda lider konumuna gelmek.',
            'Yapay zeka ve makine öğrenimi gibi yeni teknolojileri entegre ederek ödeme sistemlerini geliştirmek.',
            'Global pazarlara açılarak yeni kullanıcılara ulaşmak ve uluslararası iş hacmini arttırmak.',
            'Ödeme işlemlerinde en yüksek güvenlik standartlarını sağlamak ve tüm ihtiyaçlara cevap verecek teknolojik geliştirmeler sağlamak.',
            'Müşteri geri bildirimlerini değerlendirerek kullanıcı deneyimini sürekli iyileştirmek ve müşteri sadakatini artırmak.',
            'Diğer Fintech şirketleri, finansal kurumlar, Kobi ve kurumsal zincir firmalar ile stratejik ortaklıklar kurarak hizmet yelpazesini genişletmek.',
        ])
    })

    it('takes every rendered text from the catalog', () => {
        const { container } = render(AboutPage({ locale: 'tr' }))
        const { about } = getMessages()
        const catalog = new Set<string>()
        const collect = (value: unknown): void => {
            if (typeof value === 'string') {
                catalog.add(value)
            } else if (value !== null && typeof value === 'object') {
                Object.values(value).forEach(collect)
            }
        }
        collect(about)
        for (const text of texts(container, 'h1, h2, h3, p')) {
            expect(catalog.has(text), text).toBe(true)
        }
    })

    it('keeps the metadata, landmarks and breadcrumb', async () => {
        const { container } = render(AboutPage({ locale: 'tr' }))
        expect(metadata.title).toBe('Hakkımızda')
        expect(metadata.alternates?.canonical).toBe('/about-us')
        expect(metadata.description).toContain('2021 yılında')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
        expect(
            container.querySelectorAll('section[aria-labelledby]')
        ).toHaveLength(3)
        expect((await axe(container)).violations).toEqual([])
    })
})
