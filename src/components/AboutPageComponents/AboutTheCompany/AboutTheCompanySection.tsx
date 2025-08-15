import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './AboutTheCompanySection.module.scss'
import React from 'react'
import AboutTheCompany from '@/assets/aboutNew/aboutTheCompany.jpg'
import Image from 'next/image'

export const AboutTheCompanySection = () => {
    return (
        <div className={styles.container}>
            <ContentContainer>
                <div className={styles.content}>
                    <div className={styles.content__left}>
                        <h6>ABOUT THE COMPANY</h6>
                        <p>
                            {`Since 2022 we’ve been building a new art community whose
							aspirations spread beyond the material with the goal to expand the
							horizons of contemporary art.`}
                            <br />
                            <span>
                                Our activities span both online and offline:
                                exhibitions, art fairs, talks, games, and
                                critique. With advanced legal expertise and a
                                bespoke approach, we deliver seamless and secure
                                collecting and publishing experiences, working
                                with both individuals and institutions.
                            </span>

                            <span>
                                Together with like-minded individuals, who
                                believe that the central value in art is created
                                by exciting ideas and expertise, not media hype,
                                we work to reform the art scene.
                            </span>
                        </p>
                    </div>

                    <div className={styles.content__right}>
                        <div className={styles.content__rightImageWrap}>
                            <Image
                                src={AboutTheCompany.src}
                                alt="about the company persone"
                                width={312}
                                height={264}
                                // layout='fill'
                                objectFit="cover"
                                // quality={100}
                            />
                        </div>
                        <div className={styles.content__rightTextWrap}>
                            <span>Founder</span>
                            <h6>Inna Bazhenova</h6>
                            <p>
                                Inna Bazhenova is an art collector, cultural
                                projects initiator, former publisher of The Art
                                Newspaper International Network (2012-2023), and
                                founder of IN ARTIBUS foundation.
                            </p>
                        </div>
                    </div>
                </div>
            </ContentContainer>
        </div>
    )
}
