import { useTranslation } from 'react-i18next'
import { capitalizeFirstLetter } from '@/utils/capitalize'
import { useCallback } from 'react'

export const useTranslate = () => {
    const { i18n } = useTranslation()

    const translate = useCallback(
        <T extends Record<string, any>>(obj: T | null, key: keyof T) => {
            if (!obj) return ''

            if (
                i18n.language !== 'en' &&
                obj[`${String(key)}${capitalizeFirstLetter(i18n.language)}`]
            ) {
                return obj[
                    `${String(key)}${capitalizeFirstLetter(i18n.language)}`
                ]
            }

            return obj[key] || ''
        },
        [i18n.language],
    )

    return {
        translate,
    }
}
