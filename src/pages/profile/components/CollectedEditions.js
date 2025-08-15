import styles from './CollectedEditions.module.scss'
import { useTranslation } from 'react-i18next'
import { AddNFTIcon } from '../../../assets'
import { TokensList } from '../../../components/TokensList/TokensList'
import { useRouter } from 'next/router'

const CollectedEditions = ({ loading, tokens = [] }) => {
    const router = useRouter()
    const { t } = useTranslation()

    return (
        <div className={styles.collectedContainer}>
            <h4 className={styles.collectedTitle}>
                {t('pages.profile.collectionTitle')}{' '}
                {!loading && (
                    <span className={styles.count}>{`${tokens.length}`}</span>
                )}
            </h4>

            <div style={{ minHeight: 300 }}>
                {!loading &&
                    (tokens?.length > 0 ? (
                        <TokensList tokens={tokens} />
                    ) : (
                        <div
                            onClick={() => router.push('/drops')}
                            className={styles.addNftContainer}
                        >
                            <AddNFTIcon />
                            <span className={styles.addNftText}>
                                {t('pages.profile.addNFTText')}
                            </span>
                        </div>
                    ))}
            </div>
        </div>
    )
}

export { CollectedEditions }
