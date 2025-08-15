import { ethers } from 'ethers'
import { IPurchaseOption } from '@/pages/token/components/TokenPageComponent'

export const formatPriceForDisplay = (price: string, afterDot: number = 2) => {
    price = String(Math.ceil(Number(price) * 10 ** afterDot) / 10 ** afterDot)
    const [integer, fraction] = price.split('.')

    return `${integer}${fraction ? `.${fraction.substring(0, afterDot)}` : ''}`
}

export function formatWeiToEther(wei?: string | number): number {
    if (!wei) return 0

    return Number(ethers.formatUnits(wei.toString(), 'ether'))
}

export const getOptionPriceInEth = (option?: IPurchaseOption): number => {
    if (!option) return 0

    if (option.type === 'rent' && option.durationDays) {
        return formatWeiToEther(option.price) * 86400 * option.durationDays
    }

    return formatWeiToEther(option.price)
}
