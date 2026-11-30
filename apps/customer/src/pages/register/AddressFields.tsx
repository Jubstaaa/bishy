import {
    commonAddressGetCitiesByCountryOptions,
    commonAddressGetCountriesOptions,
    commonAddressGetDistrictsByCityOptions,
    commonAddressGetNeighbourhoodsByDistrictOptions,
} from '@bishy/api'
import { SelectFormField } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { type Control, type UseFormSetValue, useWatch } from 'react-hook-form'

import type { IdentityValues } from '@/pages/register/registerSchemas'

import { t } from '@/copy'

interface Named {
    id: string
    name: string
}

export function AddressFields({
    control,
    setValue,
}: {
    control: Control<IdentityValues>
    setValue: UseFormSetValue<IdentityValues>
}) {
    const [countryId, cityId, districtId] = useWatch({
        control,
        name: ['countryId', 'cityId', 'districtId'],
    })
    const countries = useQuery(commonAddressGetCountriesOptions())
    const cities = useQuery({
        ...commonAddressGetCitiesByCountryOptions({ query: { countryId } }),
        enabled: countryId !== '',
    })
    const districts = useQuery({
        ...commonAddressGetDistrictsByCityOptions({ query: { cityId } }),
        enabled: cityId !== '',
    })
    const neighbourhoods = useQuery({
        ...commonAddressGetNeighbourhoodsByDistrictOptions({
            query: { districtId },
        }),
        enabled: districtId !== '',
    })
    useEffect(() => {
        setValue('cityId', '')
    }, [countryId, setValue])
    useEffect(() => {
        setValue('districtId', '')
    }, [cityId, setValue])
    useEffect(() => {
        setValue('neighbourhoodId', '')
    }, [districtId, setValue])
    return (
        <>
            <SelectFormField
                control={control}
                label={t('customer.register.identity.country')}
                name="countryId"
                options={toOptions(countries.data)}
            />
            <SelectFormField
                control={control}
                label={t('customer.register.identity.city')}
                name="cityId"
                options={toOptions(cities.data)}
            />
            <SelectFormField
                control={control}
                label={t('customer.register.identity.district')}
                name="districtId"
                options={toOptions(districts.data)}
            />
            <SelectFormField
                control={control}
                label={t('customer.register.identity.neighbourhood')}
                name="neighbourhoodId"
                options={toOptions(neighbourhoods.data)}
            />
        </>
    )
}

function toOptions(items: Named[] | undefined) {
    return (items ?? []).map(({ id, name }) => ({ label: name, value: id }))
}
