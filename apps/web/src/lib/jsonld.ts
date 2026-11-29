import type { Faq } from '@bishy/api'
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

import { LOGO_PATH } from '@/config/site'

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
    crumbs: readonly Crumb[]
): WithContext<BreadcrumbList> {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': crumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            'item': `${env.SITE_URL}${crumb.path}`,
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

export function mobileApplicationJsonLd(
    env: Env
): undefined | WithContext<MobileApplication> {
    const urls = [
        env.NEXT_PUBLIC_APP_STORE_URL,
        env.NEXT_PUBLIC_PLAY_STORE_URL,
    ].filter(url => url !== undefined)
    if (urls.length === 0) {
        return undefined
    }
    return {
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        'applicationCategory': 'FinanceApplication',
        'downloadUrl': urls,
        'name': 'Bishy',
        'operatingSystem': [
            ...(env.NEXT_PUBLIC_APP_STORE_URL ? ['iOS'] : []),
            ...(env.NEXT_PUBLIC_PLAY_STORE_URL ? ['Android'] : []),
        ].join(', '),
    }
}

export function organizationJsonLd(env: Env): WithContext<Organization> {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'logo': `${env.SITE_URL}${LOGO_PATH}`,
        'name': 'Bishy',
        'url': env.SITE_URL,
        ...(env.NEXT_PUBLIC_SAME_AS ? { sameAs: env.NEXT_PUBLIC_SAME_AS } : {}),
    }
}

export function serializeJsonLd(data: object): string {
    return JSON.stringify(data).replaceAll(
        /[<>&\u2028\u2029]/g,
        character => ESCAPES[character] ?? character
    )
}

export function websiteJsonLd(env: Env): WithContext<WebSite> {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'inLanguage': 'tr-TR',
        'name': 'Bishy',
        'url': env.SITE_URL,
    }
}
