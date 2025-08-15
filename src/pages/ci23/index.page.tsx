import { observer } from 'mobx-react'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { Box, Flex, Grid } from '@chakra-ui/react'
import styles from './CollectorsClub.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import React, { useState } from 'react'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { useTranslation } from 'react-i18next'
import { StyledInput } from '@/components/StyledInput/StyledInput'
import axios from 'axios'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { MailerLiteGroups } from '@/pages/api/mailchimp.page'

function CollectorsClub() {
    const { t } = useTranslation()
    const [email, setEmail] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const { isMobile } = useBreakpoints()

    const onSubmit = async () => {
        await axios
            .post('/api/mailchimp', {
                email_address: email,
                group: MailerLiteGroups.CI23,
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
        <>
            <Box background={'#000'}>
                <HeaderNavigation logo={'red'} />

                <ContentContainer>
                    <Flex
                        style={{
                            background: '#000',
                        }}
                        flexDirection={'column'}
                        mt={isMobile ? 91 : '187px'}
                        width={'100%'}
                    >
                        <Flex
                            flexDirection={isMobile ? 'column' : 'row'}
                            alignItems={isMobile ? 'flex-start' : 'flex-end'}
                            justifyContent={'space-between'}
                            mb={isMobile ? '42px' : '66px'}
                        >
                            <Flex flexDirection={'column'}>
                                <h4 className={styles.position}>TCC</h4>
                                <h1 className={styles.title}>
                                    {t('pages.ci23.title', 'Neogene')}
                                </h1>
                            </Flex>

                            <div className={styles.description}>
                                {t(
                                    'pages.ci23.description',
                                    'Collection of 3D generated artefacts based on simulations of geological formations from the\n distant past by an award-winning architect and artist Alper Derinboğaz.',
                                )}
                            </div>
                        </Flex>

                        <Box position={'relative'}>
                            <Video
                                options={{
                                    poster: '/assets/ci23/big_m.png',
                                    sources: [
                                        {
                                            src: '/assets/ci23/content.mp4',
                                            type: 'video/mp4',
                                            selected: true,
                                        },
                                    ],
                                    autoplay: 'muted',
                                    preload: 'auto',
                                }}
                                className={styles.video}
                            />
                        </Box>

                        <Flex flexDirection={'column'} gap={'24px'} mt={64}>
                            <h4 className={styles.sectionTitle}>
                                {t(
                                    'pages.сш23.emailCTA',
                                    'Be the first to purchase the collection!',
                                )}
                            </h4>
                            <StyledInput
                                placeholder={t('common.emailPlaceholder')}
                                buttonLabel={t(
                                    'pages.ci23.emailApply',
                                    'Notify me',
                                )}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onClick={onSubmit}
                                successText={successMessage}
                                inputProps={{
                                    type: 'email',
                                }}
                            />

                            <p className={styles.emailDescription}>
                                {t('common.unsubscribeText')}&nbsp;
                                <a href={'/privacy_policy'}>
                                    {t('common.privacyPolicy')}
                                </a>
                            </p>
                        </Flex>

                        <Flex flexDirection={'column'} mb={'85px'} mt={64}>
                            <h4 className={styles.subtitle}>
                                About the Collection
                            </h4>
                            <Grid
                                // background={"#FFF"}
                                gridTemplateColumns={
                                    isMobile ? '1fr' : '1fr 1fr 1fr'
                                }
                                gap={isMobile ? 15 : -1}
                                p={1}
                            >
                                <Box
                                    border={'1px solid white'}
                                    borderRight={isMobile ? undefined : 'none'}
                                    background={'#000'}
                                    color={'#FFF'}
                                    width={'100%'}
                                >
                                    <img
                                        className={styles.benefitImage}
                                        src={
                                            isMobile
                                                ? '/assets/ci23/1m.png'
                                                : '/assets/ci23/1.png'
                                        }
                                        alt={'About the Collection'}
                                    />
                                    <Box
                                        py={isMobile ? 43 : 32}
                                        px={isMobile ? 20 : 28}
                                    >
                                        <h5 className={styles.benefitTitle}>
                                            About the Collection
                                        </h5>
                                        <p
                                            className={
                                                styles.benefitDescription
                                            }
                                        >
                                            TAEX is thrilled to present an drop
                                            by the renowned architect and artist
                                            Alper Derinboğaz, whose drop curated
                                            by Dasha Shkel will be featured on
                                            the platform in early October. In
                                            the Neogene Collection Derinboğaz
                                            continues his research by compiling
                                            geographical data through generative
                                            AI and transforming it by
                                            algorithmic modelling tools. The NFT
                                            drop consists of 3D generated
                                            artefacts based on simulations of
                                            geological formations from the
                                            distant past. The ‘Data Morphosis
                                            ’methodology allows the artist to
                                            transfer ancient layers of our
                                            planet into the digital realm and to
                                            reconstruct the earth&apos;s crust
                                            in blockchain.
                                            <br />
                                            <br />
                                            Each artefact of the Neogene
                                            Collection possesses a unique
                                            pairing of generated 3D-forms and
                                            earth-based material qualities.
                                            TAEX’s preview of the collection
                                            features the White Mass series,
                                            named after the etymological
                                            starting point of the word “bismuth”
                                            — a metal that has been present
                                            since the formation of the Earth.
                                            Bismuth has the longest known alpha
                                            decay half-life, implying that only
                                            a minuscule fraction, approximately
                                            less than one-billionth, of the
                                            original bismuth has transformed
                                            through radioactive decay since the
                                            formation of the Planet Earth,
                                            putting the time-scale of human
                                            existence into perspective.
                                        </p>
                                    </Box>
                                </Box>

                                <Box
                                    border={'1px solid white'}
                                    borderRight={isMobile ? undefined : 'none'}
                                    background={'#000'}
                                    color={'#FFF'}
                                    width={'100%'}
                                >
                                    <img
                                        className={styles.benefitImage}
                                        src={
                                            isMobile
                                                ? '/assets/ci23/2m.png'
                                                : '/assets/ci23/2.png'
                                        }
                                        alt={'Artist'}
                                    />
                                    <Box
                                        py={isMobile ? 43 : 32}
                                        px={isMobile ? 20 : 28}
                                    >
                                        <h5 className={styles.benefitTitle}>
                                            Artist
                                        </h5>
                                        <p
                                            className={
                                                styles.benefitDescription
                                            }
                                        >
                                            Alper Derinboğaz is an architect and
                                            academic seeking communal
                                            relationships between the
                                            environment and spatial elements
                                            through scientific strategies. His
                                            projects vary from cultural
                                            institutions, including the upcoming
                                            Istanbul City Museum, to
                                            architectural installations, and
                                            masterplans. His work, focusing on
                                            the critique of the severance
                                            between man made things and nature,
                                            is recognised as “inventive” (Young
                                            Visioners, 2016). Derinboğaz leads
                                            Salon — one of “the best young
                                            architecture practices” according to
                                            ArchDaily — besides his ongoing
                                            graduate studio at the Istanbul
                                            Technical University.
                                            <br />
                                            <br />
                                            He is a Fulbright Scholar and winner
                                            of the UCLA graduate award besides
                                            European “40 under 40”. His research
                                            has been exhibited in biennales and
                                            museums including the Koolhaas
                                            curated Venice Architecture Biennale
                                            2014 with his Modalities of the
                                            Spontaneous — an in-depth study of
                                            the urban developments in
                                            relationship with geography. His
                                            projects won awards at the
                                            international architecture
                                            competitions from Songdo Library in
                                            Korea to Kaunas Science Island in
                                            Lithuania. His work has been
                                            featured in renowned media including
                                            Time, CNN, Dezeen and Frame. He was
                                            listed as one of the “Top 40
                                            European Architects” by “Platform”.
                                            His collection of projects was
                                            recently published in the book
                                            “Geospaces” of Actar Publishers.
                                        </p>
                                    </Box>
                                </Box>

                                <Box
                                    border={'1px solid white'}
                                    background={'#000'}
                                    color={'#FFF'}
                                    width={'100%'}
                                >
                                    <img
                                        className={styles.benefitImage}
                                        src={
                                            isMobile
                                                ? '/assets/ci23/3m.png'
                                                : '/assets/ci23/3.png'
                                        }
                                        alt={'Curator'}
                                    />
                                    <Box
                                        py={isMobile ? 43 : 32}
                                        px={isMobile ? 20 : 28}
                                    >
                                        <h5 className={styles.benefitTitle}>
                                            Curator
                                        </h5>
                                        <p
                                            className={
                                                styles.benefitDescription
                                            }
                                        >
                                            Dasha Shkel is a TAEX curator and
                                            interdisciplinary artist based in
                                            Istanbul, Sofia, and Berlin. She
                                            explores the many relationships
                                            between technology, culture, and
                                            society by using various methods
                                            from immersive socio-cultural
                                            experiments, immersive practices to
                                            live audio-visual performances.
                                        </p>
                                    </Box>
                                </Box>
                            </Grid>
                        </Flex>
                    </Flex>
                </ContentContainer>
            </Box>

            <Footer showSubscribe={false} />
        </>
    )
}

export default observer(CollectorsClub)
