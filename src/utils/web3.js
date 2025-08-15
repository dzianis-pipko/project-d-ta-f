import { web3Store } from '@/stores/Web3Store'

const getNetworkAddress = () => {
    switch (web3Store.network) {
        case 'rinkeby': {
            return 'https://rinkeby.etherscan.io/address/'
        }
        case 'goerli': {
            return 'https://goerli.etherscan.io/address/'
        }
        case 'mainnet': {
            return 'https://etherscan.io/address/'
        }
        default:
            return null
    }
}

export const openAddress = (address) => {
    if (getNetworkAddress()) {
        window.open(
            getNetworkAddress() + address,
            '_blank',
            'noopener noreferrer',
        )
    }
}
