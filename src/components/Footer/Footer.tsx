import styles from './Footer.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box, Flex } from '@chakra-ui/react'
import classNames from 'classnames'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { FooterMobile } from '@/components/Footer/FooterMobile'
import { useTranslation } from 'react-i18next'
import { StyledInput } from '@/components/StyledInput/StyledInput'
import React, { useState } from 'react'
import axios from 'axios'
import { MailerLiteGroups } from '@/pages/api/mailchimp.page'
import Link from 'next/link'
import { SocialIcons } from '@/components/SocialIcons/SocialIcons'
import { InstagramIcon, LogoIconRed } from '@/assets'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'

interface FooterProps {
    mode?: 'dark' | 'light'
    showSubscribe?: boolean
}

export const Footer = ({
    mode = 'dark',
    showSubscribe = false,
}: FooterProps) => {
    const { isMobile } = useBreakpoints()
    const { t } = useTranslation()
    const [email, setEmail] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const onSubmit = async () => {
        await axios
            .post('/api/mailchimp', {
                email_address: email,
                group: MailerLiteGroups.CollectorClub,
            })
            .then(() => {
                setSuccessMessage('Thank you! Check your inbox.')
                setEmail('')
                setTimeout(() => {
                    setSuccessMessage('')
                }, 3000)
            })
            .catch()
    }

    const links = {
        product: [
            {
                label: 'Artists',
                link: '/artists',
            },
            {
                label: 'Curators',
                link: '/curators',
            },
            {
                label: 'Collections',
                link: '/collections',
            },
        ],
        company: [
            {
                label: 'Instagram',
                link: 'https://instagram.com/taex_com',
            },
            {
                label: 'Threads',
                link: 'https://www.threads.net/@taex_com',
            },
            {
                label: 'X / Twitter',
                link: 'https://twitter.com/taex_com',
            },
        ],
        connect: [
            {
                label: 'About',
                link: '/about',
            },
            {
                label: 'Contact',
                link: 'mailto:info@taex.com',
            },
        ],
        partners: [
            {
                label: 'Muse Frame',
                link: 'https://www.museframe.io/',
            },
        ],
    }

    const taexLinks = [
        {
            label: t('footer.privacyPolicy'),
            link: '/privacy_policy',
        },
        {
            label: t('common.terms'),
            link: '/terms_of_service',
        },
        {
            label: t('common.disclaimer'),
            link: '/disclaimer',
        },
        {
            label: 'Cookies policy',
            link: '/cookies_policy',
        },
        {
            label: 'Help center',
            link: '/help-center',
        },
    ]

    if (isMobile) {
        return (
            <FooterMobile
                showSubscribe={showSubscribe}
                links={links}
                taexLinks={taexLinks}
                mode={mode}
            />
        )
    }

    return (
        <div className={classNames(styles.container, styles[mode])}>
            <ContentContainer>
                <Flex width={'100%'} flexDirection={'column'} gap={128}>
                    {showSubscribe && (
                        <Flex flexDirection={'column'} gap={'24px'}>
                            <h4 className={styles.sectionTitle}>
                                {t('footer.emailCTA')}
                            </h4>
                            <StyledInput
                                placeholder={t('footer.emailPlaceholder')}
                                buttonLabel={t('footer.emailSubscribe')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onClick={onSubmit}
                                successText={successMessage}
                                inputProps={{
                                    type: 'email',
                                }}
                                mode={mode}
                            />
                        </Flex>
                    )}

                    <Flex
                        justifyContent={'space-between'}
                        width={'100%'}
                        mb={'160px'}
                    >
                        <Flex
                            width={'50%'}
                            justifyContent={'space-between'}
                            gap={'81px'}
                        >
                            <div className={styles.logoContainer}>
                                {mode === 'dark' ? (
                                    <LogoIconRed />
                                ) : (
                                    <LogoIconRed />
                                )}
                            </div>

                            <Box>
                                <span className={styles.title}>
                                    {'EXPLORE'}
                                </span>
                                {links.product.map((link) => (
                                    <Link
                                        key={link.label}
                                        href={link.link}
                                        className={styles.link}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </Box>

                            <Box>
                                <span className={styles.title}>
                                    {'CONNECT'}
                                </span>
                                {links.company.map((link) => (
                                    <Link
                                        key={link.label}
                                        href={link.link}
                                        className={styles.link}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </Box>

                            <Box>
                                <span className={styles.title}>
                                    {'COMPANY'}
                                </span>
                                {links.connect.map((link) => (
                                    <Link
                                        key={link.label}
                                        href={link.link}
                                        className={styles.link}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </Box>
                            <Box>
                                <span className={styles.title}>
                                    {'PARTNERS'}
                                </span>
                                {links.partners.map((link) => (
                                    <Link
                                        key={link.label}
                                        href={link.link}
                                        className={styles.link}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </Box>
                        </Flex>
                        <Link href={'https://www.instagram.com/taex_com'}>
                            <DefaultButton
                                mode={
                                    mode === 'dark'
                                        ? 'transparentRed'
                                        : 'transparentRed'
                                }
                                className={styles.instaButton}
                            >
                                <InstagramIcon />
                                {'FOLLOW ON INSTAGRAM'}
                            </DefaultButton>
                        </Link>
                    </Flex>
                </Flex>
            </ContentContainer>

            <ContentContainer>
                <Flex justifyContent={'space-between'} w={'100%'}>
                    <div>
                        <span className={styles.copyright}>
                            {t('footer.copyright', {
                                yearNow: new Date().getFullYear(),
                            })}
                        </span>
                        <span className={styles.copyrightLocation}>
                            {taexLinks.map((link) => (
                                <Link key={link.label} href={link.link}>
                                    {link.label}
                                </Link>
                            ))}
                        </span>
                    </div>

                    <SocialIcons />
                </Flex>
            </ContentContainer>
        </div>
    )
}
