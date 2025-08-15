import { useTranslation } from 'react-i18next'
import classNames from 'classnames'
import { useMemo } from 'react'
import styles from './VerificationBadge.module.scss'
import {
    AttentionIcon,
    VerificationInProgressIcon,
    VerifiedIcon,
} from '../../../assets'

const VerificationBadge = ({ onClick, kycState }) => {
    const { t } = useTranslation()

    const buttonProps = useMemo(() => {
        switch (kycState) {
            case 0:
                // eslint-disable-next-line react/jsx-key
                return [
                    <AttentionIcon key="attention" />,
                    t('pages.profile.verification.verify'),
                    styles.verify,
                ]
            case 1:
                // eslint-disable-next-line react/jsx-key
                return [
                    <VerificationInProgressIcon key="in-progress" />,
                    t('pages.profile.verification.inProgress'),
                    styles.inProgress,
                ]
            case 2:
                // eslint-disable-next-line react/jsx-key
                return [
                    <VerifiedIcon key="verified" />,
                    t('pages.profile.verification.verified'),
                    styles.verified,
                ]
            default:
                return null
        }
    }, [kycState, t])

    if (!buttonProps) return null

    return (
        <div
            onClick={onClick}
            className={classNames(styles.button, buttonProps[2])}
        >
            {buttonProps[0]}
            <span className={styles.buttonText}>{buttonProps[1]}</span>
        </div>
    )
}

export default VerificationBadge
