import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './AdvantagesSection.module.scss'
import React from 'react'
import { CirclesIcon, ShellIcon, ShieldIcon, SignatureIcon } from '@/assets'

export const AdvantagesSection = () => {
    return (
        <div className={styles.container}>
            <ContentContainer>
                <div className={styles.content}>
                    <div className={styles.header}>
                        <span className={styles.title}>{'Advantages'}</span>
                    </div>

                    <div className={styles.subHeading}>
                        <span className={styles.subHeadingTitle}>
                            {'Digital art that will stay'}
                        </span>
                        <span className={styles.subHeadingText}>
                            {
                                'Collect, showcase, and experience artworks by leading artists with critical acclaim, selected by curators with academic backgrounds.'
                            }
                        </span>
                    </div>

                    <div className={styles.blocks}>
                        <div className={styles.blocksPart}>
                            <div className={styles.advantage}>
                                <SignatureIcon />
                                <span className={styles.advantageTitle}>
                                    {'UNIQUE COLLECTIONS'}
                                </span>
                                <span className={styles.advantageText}>
                                    {
                                        'Exclusive, previously unreleased artworks by accialmed artists.'
                                    }
                                </span>
                            </div>
                            <div className={styles.advantage}>
                                <CirclesIcon />
                                <span className={styles.advantageTitle}>
                                    {'EQUAL BENEFITS'}
                                </span>
                                <span className={styles.advantageText}>
                                    {
                                        'With royalties, both the artist and the collector benefit from further sales.'
                                    }
                                </span>
                            </div>
                        </div>

                        <div className={styles.blocksPart}>
                            <div className={styles.advantage}>
                                <ShellIcon />
                                <span className={styles.advantageTitle}>
                                    {'IMMUTABLE PROOF'}
                                </span>
                                <span className={styles.advantageText}>
                                    {
                                        'Smart contract ensures undisputable ownership and authorship.'
                                    }
                                </span>
                            </div>
                            <div className={styles.advantage}>
                                <ShieldIcon />
                                <span className={styles.advantageTitle}>
                                    {'BESPOKE APPROACH'}
                                </span>
                                <span className={styles.advantageText}>
                                    {
                                        'Customised service for all: collectors, artists, curators, art fairs.'
                                    }
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </ContentContainer>
        </div>
    )
}
