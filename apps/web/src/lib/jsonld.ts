import type { Locale } from '@bishy/i18n'
import type {
    Article,
    BreadcrumbList,
    FAQPage,
    MobileApplication,
    Organization,
    WebSite,
    WithContext,
} from 'schema-dts'

import type { Env } from '@/env'
import type { Faq } from '@/lib/api-types'

import { localePath } from '@/i18n/locale-path'
import { LOGO_PATH } from '@/site/site'
import { SITE_SETTINGS } from '@/site/site-settings'

export interface Crumb {
    name: string
    path: string
}

export interface Post {
    description: string
    image: string
    modified?: string
    path: string
    published: string
    title: string
}

const ESCAPES: Record<string, string> = {
    '\u2028': '\\u2028',
    '\u2029': '\\u2029',
    '&': '\\u0026',
    '<': '\\u003c',
    '>': '\\u003e',
}

export function articleJsonLd(env: Env, post: Post): WithContext<Article> {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        'author': { '@type': 'Organization', 'name': 'Bishy' },
        'dateModified': post.modified ?? post.published,
        'datePublished': post.published,
        'description': post.description,
        'headline': post.title,
        'image': post.image,
        'mainEntityOfPage': `${env.SITE_URL}${post.path}`,
        'publisher': {
            '@type': 'Organization',
            'logo': {
                '@type': 'ImageObject',
                'url': `${env.SITE_URL}${LOGO_PATH}`,
            },
            'name': 'Bishy',
        },
    }
}

export function breadcrumbJsonLd(
    env: Env,
    locale: Locale,
    crumbs: readonly Crumb[]
): WithContext<BreadcrumbList> {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': crumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            'item': `${env.SITE_URL}${localePath(locale, crumb.path)}`,
            'name': crumb.name,
            'position': index + 1,
        })),
    }
}

export function faqPageJsonLd(
    faqs: readonly Pick<Faq, 'answer' | 'question'>[]
): undefined | WithContext<FAQPage> {
    if (faqs.length === 0) {
        return undefined
    }
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqs.map(faq => ({
            '@type': 'Question',
            'acceptedAnswer': { '@type': 'Answer', 'text': faq.answer },
            'name': faq.question,
        })),
    }
}

export function mobileApplicationJsonLd(): WithContext<MobileApplication> {
    return {
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        'applicationCategory': 'FinanceApplication',
        'downloadUrl': [
            SITE_SETTINGS.stores.appStore,
            SITE_SETTINGS.stores.playStore,
        ],
        'name': 'Bishy',
        'operatingSystem': 'iOS, Android',
    }
}

export function organizationJsonLd(env: Env): WithContext<Organization> {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'logo': `${env.SITE_URL}${LOGO_PATH}`,
        'name': 'Bishy',
        'sameAs': SITE_SETTINGS.socialProfiles.map(profile => profile.url),
        'url': env.SITE_URL,
    }
}

export function serializeJsonLd(data: object): string {
    return JSON.stringify(data).replaceAll(
        /[<>&\u2028\u2029]/g,
        character => ESCAPES[character] ?? character
    )
}

export function websiteJsonLd(env: Env, locale: Locale): WithContext<WebSite> {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'inLanguage': locale === 'en' ? 'en-US' : 'tr-TR',
        'name': 'Bishy',
        'url': `${env.SITE_URL}${localePath(locale, '/')}`,
    }
}
