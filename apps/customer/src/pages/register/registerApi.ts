import {
    type AuthRegisterUpdateInfoUserModel,
    customerAuthRegister,
    customerAuthRegisterUpdateInfo,
    customerAuthRegisterVerify,
} from '@bishy/api'
import { getDeviceId } from '@bishy/auth'

const WEB_PLATFORM = 1
const skipResponseValidation = { responseValidator: () => Promise.resolve() }

export interface IdentityInfo {
    address: string
    birthday: string
    gender: 0 | 1 | 2
    identityNumber: string
    neighbourhoodId: string
    serialNumber: string
}

const unusedKycFields = {
    estimatedMonthlyTransactionNumber: '',
    estimatedMontlyTransactionVolume: '',
    incomeResource: '',
    monthlyIncome: '',
    productType: '',
    profiency: '',
    workStatus: '',
}

export async function register(dialCode: string, phone: string) {
    await customerAuthRegister({
        body: { dialCode, phone },
        headers: {
            'Device-Id': getDeviceId(),
            'Platform-Type': WEB_PLATFORM,
        },
        ...skipResponseValidation,
    })
}

export async function saveIdentity(info: IdentityInfo) {
    await customerAuthRegisterUpdateInfo({
        body: { kyc: { ...unusedKycFields, ...info } },
        headers: { 'Device-Id': getDeviceId() },
        ...skipResponseValidation,
    })
}

export async function saveProfile(user: AuthRegisterUpdateInfoUserModel) {
    await customerAuthRegisterUpdateInfo({
        body: { user },
        headers: { 'Device-Id': getDeviceId() },
        ...skipResponseValidation,
    })
}

export async function verifyRegistration(otpCode: string) {
    await customerAuthRegisterVerify({
        body: { otpCode },
        headers: { 'Device-Id': getDeviceId() },
        ...skipResponseValidation,
    })
}
