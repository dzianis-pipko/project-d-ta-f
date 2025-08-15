import styles from './Footer.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box, Flex } from '@chakra-ui/react'
import classNames from 'classnames'
import { InstagramIcon, LogoIcon, LogoIconRed } from '@/assets'
import React, { useState } from 'react'
import { StyledInput } from '@/components/StyledInput/StyledInput'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import { MailerLiteGroups } from '@/pages/api/mailchimp.page'
import Link from 'next/link'
import { SocialIcons } from '@/components/SocialIcons/SocialIcons'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'

interface FooterProps {
    mode?: 'dark' | 'light'
    links: Record<string, { label: string; link: string }[]>
    taexLinks: { label: string; link: string }[]
    showSubscribe?: boolean
}

export const FooterMobile = ({
    mode = 'dark',
    links,
    taexLinks,
    showSubscribe = true,
}: FooterProps) => {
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

    return (
        <div className={classNames(styles.container, styles[mode])}>
            <ContentContainer>
                <Flex flexDirection={'column'} width={'100%'} gap={'36px'}>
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
                        mb={'48px'}
                        flexDirection={'column'}
                    >
                        <div className={styles.footerTOS}>
                            {mode === 'dark' ? <LogoIcon /> : <LogoIconRed />}
                        </div>

                        <Flex mt={'64px'} width={'100%'}>
                            <Box width={'50%'}>
                                <span className={styles.title}>Explore</span>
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
                            <Box width={'50%'}>
                                <span className={styles.title}>Connect</span>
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
                        </Flex>

                        <Flex mb={'80px'} mt={32} width={'100%'}>
                            <Box width={'50%'}>
                                <span className={styles.title}>Company</span>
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
                            <Box width={'50%'}>
                                <span className={styles.title}>Partners</span>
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
                        <Box
                            borderWidth={1}
                            borderColor={'#D8D8D8'}
                            borderStyle={'solid'}
                            borderRadius={100}
                        >
                            <Link href={'https://www.instagram.com/taex_com'}>
                                <DefaultButton
                                    mode={
                                        mode === 'dark'
                                            ? 'transparentWhiteRed'
                                            : 'transparentRed'
                                    }
                                    style={{
                                        width: '100%',
                                    }}
                                >
                                    <span className={styles.instaButton}>
                                        <InstagramIcon />
                                        {'FOLLOW ON INSTAGRAM'}
                                    </span>
                                </DefaultButton>
                            </Link>
                        </Box>
                    </Flex>
                </Flex>
            </ContentContainer>

            <ContentContainer>
                <Flex w={'100%'} flexDirection={'column'}>
                    <Flex
                        mb={'32px'}
                        gap={'16px'}
                        w={'100%'}
                        flexDirection={'row'}
                        flexWrap={'wrap'}
                    >
                        {taexLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.link}
                                className={styles.copyrightLocation}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </Flex>
                    <Flex
                        w={'100%'}
                        flexDirection={'row'}
                        justifyContent={'space-between'}
                        alignItems={'center'}
                    >
                        <span className={styles.copyright}>© TAEX 2024</span>
                        <SocialIcons small />
                    </Flex>
                </Flex>
            </ContentContainer>
        </div>
    )
}
