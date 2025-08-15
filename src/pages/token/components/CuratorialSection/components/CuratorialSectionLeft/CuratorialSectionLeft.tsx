import { Token } from '@/api/drops'
import styles from './CuratorialSectionLeft.module.scss'

interface ICuratorialSectionLeft {
    token: Token
}

const CuratorialSectionLeft = ({ token }: ICuratorialSectionLeft) => {
    return (
        <div className={styles.curatorialLeftContent}>
            <h2 className={styles.curatorialLeftTitle}>CURATORIAL STATEment</h2>
            <p className={styles.curatorialLeftDesc}>{token?.note}</p>
        </div>
    )
}

export default CuratorialSectionLeft
