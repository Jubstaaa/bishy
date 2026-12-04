import { CheckboxItem, formatAmount } from '@bishy/dashboard'
import { UserFacingError } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { useState } from 'react'

import type {
    MetalCreated,
    MetalOperations,
    MetalQuote,
    MetalSide,
} from '@/pages/metals/metal-flow-types'

import { t } from '@/copy'
import { MoneyFlow } from '@/money/money-flow'
import { MetalAccountStep } from '@/pages/metals/metal-account-step'

const AGREEMENT_URL = 'https://bishy.com.tr/docs/mesafeli-satis-sozlesmesi'

export function MetalFlow({
    operations,
    side,
}: {
    operations: MetalOperations
    side: MetalSide
}) {
    const [isFiatAmount, setFiatAmount] = useState(true)
    const [agreed, setAgreed] = useState(false)
    const [quote, setQuote] = useState<MetalCreated | MetalQuote>()
    return (
        <MoneyFlow
            cancel={operations.cancel}
            complete={withAgreement(
                side === 'sell' || agreed,
                operations.complete
            )}
            copy={{
                confirm: t(`customer.metals.${side}.confirm`),
                done: t('customer.metals.done'),
                doneHint: t('customer.metals.doneHint'),
                recipient: t(`customer.metals.${side}.recipient`),
                title: t(`customer.metals.${side}.title`),
            }}
            renderAmountExtra={() => (
                <div className="flex flex-col gap-2">
                    {quote ? (
                        <p className="text-sm text-muted-foreground">
                            {t('customer.metals.rate')}:{' '}
                            {formatAmount(quote.fixedPrice, quote.currency)} ·{' '}
                            {t('customer.metals.rateFixed')}
                        </p>
                    ) : null}
                    <div
                        aria-label={t('customer.metals.amountIn')}
                        className="flex gap-2"
                        role="group">
                        {quote
                            ? [
                                  [true, quote.currency.code],
                                  [false, quote.preciousMetalCurrency.code],
                              ].map(([fiat, code]) => (
                                  <Button
                                      aria-pressed={isFiatAmount === fiat}
                                      key={String(fiat)}
                                      onClick={() => {
                                          setFiatAmount(fiat as boolean)
                                      }}
                                      type="button"
                                      variant={
                                          isFiatAmount === fiat
                                              ? 'default'
                                              : 'outline'
                                      }>
                                      {code as string}
                                  </Button>
                              ))
                            : null}
                    </div>
                </div>
            )}
            renderReviewExtra={() =>
                'preciousMetalAmount' in (quote ?? {}) ? (
                    <MetalSummary
                        agreed={agreed}
                        onAgree={setAgreed}
                        quote={quote as MetalQuote}
                        side={side}
                    />
                ) : null
            }
            renderStart={begin => (
                <MetalAccountStep
                    create={operations.create}
                    onStarted={(session, created) => {
                        setQuote(created)
                        begin(session)
                    }}
                />
            )}
            updateAmount={async (token, { amount }) => {
                const updated = await operations.update(token, {
                    amount,
                    isFiatAmount,
                })
                setQuote(updated)
                return {
                    ...updated,
                    label: updated.preciousMetalCurrency.title,
                }
            }}
            withNote={false}
        />
    )
}

function MetalSummary({
    agreed,
    onAgree,
    quote,
    side,
}: {
    agreed: boolean
    onAgree: (agreed: boolean) => void
    quote: MetalQuote
    side: MetalSide
}) {
    return (
        <div className="flex flex-col gap-3">
            <dl className="grid grid-cols-2 gap-2 text-sm">
                <dt className="text-muted-foreground">
                    {t('customer.metals.metalAmount')}
                </dt>
                <dd className="text-foreground">
                    {formatAmount(
                        quote.preciousMetalAmount,
                        quote.preciousMetalCurrency
                    )}
                </dd>
                <dt className="text-muted-foreground">
                    {t('customer.metals.rate')}
                </dt>
                <dd className="text-foreground">
                    {formatAmount(quote.fixedPrice, quote.currency)}
                </dd>
                {quote.point > 0 ? (
                    <>
                        <dt>{t('customer.metals.point')}</dt>
                        <dd>{quote.point}</dd>
                    </>
                ) : null}
            </dl>
            {side === 'buy' ? (
                <CheckboxItem
                    checked={agreed}
                    label={
                        <>
                            <a
                                className="underline"
                                href={AGREEMENT_URL}
                                rel="noreferrer"
                                target="_blank">
                                {t('customer.metals.agreementLink')}
                            </a>
                            {' · '}
                            {t('customer.metals.agreement')}
                        </>
                    }
                    onCheckedChange={onAgree}
                />
            ) : null}
        </div>
    )
}

function withAgreement<TResult>(
    agreed: boolean,
    complete: (token: string) => Promise<TResult>
) {
    return (token: string) =>
        agreed
            ? complete(token)
            : Promise.reject(
                  new UserFacingError(t('customer.metals.agreementRequired'))
              )
}
