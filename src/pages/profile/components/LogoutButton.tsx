import { useAccount, useDisconnect } from 'wagmi'
import styles from '../Profile.module.scss'
import { Magic } from 'magic-sdk'
import { useEffect } from 'react'
import { logOut } from '@/utils/auth'
import { IconButton } from '@chakra-ui/react'
import { Logout } from '@/assets'

const LogoutButton = () => {
    const { connector, status } = useAccount()
    const { disconnect, isSuccess } = useDisconnect()

    const isMagic = connector?.id === 'magic'

    console.log('isMagic', connector)

    useEffect(() => {
        if (isSuccess) {
            ;(async () => {
                if (
                    connector?.options.networks[0] &&
                    isMagic &&
                    status === 'connected'
                ) {
                    const magic = new Magic(
                        process.env.NEXT_PUBLIC_REACT_APP_MAGIC_API_KEY!,
                        {
                            network: connector?.options.networks[0], // Ethereum testnet
                        },
                    )
                    localStorage.removeItem('user')
                    await magic.wallet.disconnect()
                }
                await logOut()
            })()
        }
    }, [connector?.options.networks, isMagic, isSuccess, status])

    // if (!connector) return null

    return (
        <button
            className={styles.logout}
            onClick={async () => {
                disconnect(undefined, undefined)
            }}
        >
            <IconButton aria-label="logout" icon={<Logout />} /> LOG OUT
        </button>
    )
}

export default LogoutButton
