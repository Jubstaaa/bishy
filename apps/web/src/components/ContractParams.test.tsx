import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { contractComponents } from '@/components/ContractParams'
import { DocumentPage } from '@/components/DocumentPage'

const NOTICE =
    'Bu belge, bağlantıdaki bilgilerle doldurulmuş bir bilgilendirme örneğidir; bağlayıcı sipariş sözleşmesi uygulama içinde size sunulandır.'

function Body({
    components,
}: {
    components?: ReturnType<typeof contractComponents>
}) {
    const Param = components?.Param as
        ((props: { name: string }) => React.ReactElement) | undefined
    return (
        <p data-testid="body">
            {Param ? <Param name="first_name" /> : null}|
            {Param ? <Param name="last_name" /> : null}
        </p>
    )
}

afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

function stubEnv(): void {
    vi.stubEnv('API_URL', 'https://api.example.com')
    vi.stubEnv('DEPLOY_ENV', 'dev')
    vi.stubEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 'site')
    vi.stubEnv('SITE_URL', 'https://testwww.bishy.com.tr')
}

describe('contract page', () => {
    it('shows the notice at the top when a parameter is present', () => {
        stubEnv()
        const { container, getByRole } = render(
            <DocumentPage
                components={contractComponents({ first_name: 'Ayşe' })}
                Content={Body}
                crumbs={[]}
                notice={NOTICE}
                title="Sözleşme"
            />
        )
        expect(getByRole('note').textContent).toBe(NOTICE)
        expect(container.querySelector('article')?.firstElementChild).toBe(
            getByRole('note')
        )
    })

    it('shows no notice and leaves static blanks without parameters', () => {
        stubEnv()
        const { getByTestId, queryByRole } = render(
            <DocumentPage
                components={contractComponents({})}
                Content={Body}
                crumbs={[]}
                title="Sözleşme"
            />
        )
        expect(queryByRole('note')).toBeNull()
        expect(getByTestId('body').textContent).toBe('|')
    })

    it('renders values as trimmed, length-limited text only', () => {
        stubEnv()
        const payload = `  <img src=x onerror=alert(1)>${'b'.repeat(300)}  `
        const { container, getByTestId } = render(
            <DocumentPage
                components={contractComponents({
                    first_name: payload,
                    last_name: ['Yılmaz', 'x'],
                })}
                Content={Body}
                crumbs={[]}
                title="Sözleşme"
            />
        )
        const body = getByTestId('body')
        expect(body.querySelector('img')).toBeNull()
        expect(container.querySelector('img')).toBeNull()
        const [first = '', last = ''] = body.textContent.split('|')
        expect(first).toHaveLength(200)
        expect(first.startsWith('<img src=x onerror=alert(1)>')).toBe(true)
        expect(last).toBe('Yılmaz')
    })
})
