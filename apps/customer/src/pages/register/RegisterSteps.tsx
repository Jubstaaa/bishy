import { OtpStep } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { parsePhoneNumberFromString } from 'libphonenumber-js'

import { t } from '@/copy'
import { IdentityStep } from '@/pages/register/IdentityStep'
import { PhoneStep } from '@/pages/register/PhoneStep'
import { ProfileStep } from '@/pages/register/ProfileStep'
import {
    register,
    saveIdentity,
    saveProfile,
    verifyRegistration,
} from '@/pages/register/registerApi'

export interface Contact {
    dialCode: string
    phone: string
}

export type Stage = 'code' | 'identity' | 'phone' | 'profile' | 'verification'

export function RegisterSteps({
    contact,
    onBack,
    onContact,
    run,
    stage,
}: {
    contact: Contact
    onBack: () => void
    onContact: (contact: Contact) => void
    run: (action: () => Promise<unknown>, next: Stage) => Promise<void>
    stage: Stage
}) {
    switch (stage) {
        case 'code':
            return (
                <div className="flex flex-col gap-4">
                    <OtpStep
                        onResend={() =>
                            register(contact.dialCode, contact.phone)
                        }
                        onVerify={code =>
                            run(() => verifyRegistration(code), 'profile')
                        }
                    />
                    <Button onClick={onBack} type="button" variant="ghost">
                        {t('customer.register.changePhone')}
                    </Button>
                </div>
            )
        case 'identity':
            return (
                <IdentityStep
                    onSubmit={({
                        cityId: _city,
                        countryId: _country,
                        districtId: _district,
                        gender,
                        ...rest
                    }) =>
                        run(
                            () =>
                                saveIdentity({
                                    ...rest,
                                    birthday: new Date(
                                        rest.birthday
                                    ).toISOString(),
                                    gender: gender === 1 ? 1 : 2,
                                }),
                            'verification'
                        )
                    }
                />
            )
        case 'phone':
            return (
                <PhoneStep
                    onSubmit={({ phone }) => {
                        const parsed = parsePhoneNumberFromString(phone)
                        const next = {
                            dialCode: `+${parsed?.countryCallingCode ?? ''}`,
                            phone: parsed?.nationalNumber ?? '',
                        }
                        onContact(next)
                        return run(
                            () => register(next.dialCode, next.phone),
                            'code'
                        )
                    }}
                />
            )
        case 'profile':
            return (
                <ProfileStep
                    onSubmit={({ referenceCode, ...user }) =>
                        run(
                            () =>
                                saveProfile({
                                    ...user,
                                    referenceCode: referenceCode || null,
                                }),
                            'identity'
                        )
                    }
                />
            )
        case 'verification':
            return (
                <p role="status">{t('customer.register.verification.body')}</p>
            )
    }
}
