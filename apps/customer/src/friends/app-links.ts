const APP_ORIGIN = 'https://app.bishy.com.tr'
const ACCOUNT_CODE = /^\d{10}$/

export const isAccountCode = (value: string) => ACCOUNT_CODE.test(value)

export const transferUrl = (accountCode: string) =>
    `${APP_ORIGIN}/transfer/${accountCode}`

export const invitationUrl = (accountCode: string) =>
    `${APP_ORIGIN}/invitation/${accountCode}`

export function accountCodeOf(scanned: string): null | string {
    const code = scanned.trim().split('/').pop() ?? ''
    return isAccountCode(code) ? code : null
}
