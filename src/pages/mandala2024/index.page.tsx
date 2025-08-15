import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Box } from '@chakra-ui/react'
import { Footer } from '@/components/Footer/Footer'
import React, { useMemo } from 'react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './Mandala.module.scss'
import GifCard from '@/pages/mandala2024/components/GifCard'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

function Mandala() {
    const { isMobile } = useBreakpoints()

    return (
        <>
            <HeaderNavigation mode={'light'} logo={'black'} />

            <Box background={'#EAEAEA'} width={'100%'}>
                <div className={styles.headerContainer}>
                    <h1 className={styles.title}>Mandala: 2024 Talisman</h1>
                    <p>Angelo Plessas</p>
                    <div className={styles.cardsContainer}>
                        <GiftCards />
                    </div>
                </div>
            </Box>

            <Box backgroundColor={'#F1F1F1'} width={'100%'}>
                <ContentContainer>
                    <div className={styles.drop}>
                        <div className={styles.dropAbout}>
                            <span className={styles.dropBadge}>
                                about the drop
                            </span>
                            <p>
                                {'Mandala is one of the oldest spiritual symbols. It operates as a meditation device or a gateway, enabling mental transformative states. They are very common in Ancient Greece and in Eastern traditions, as well as more contemporary motifs. \n' +
                                    '\n' +
                                    'I made this series of mandalas complex, filled with shapes and geometries that evoke different variations of forms and figures. This drop is a seed for connection between the real and imaginary, the ancient and contemporary, the online and the offline.'}
                            </p>
                        </div>

                        <div className={styles.formContainer}>
                            <img
                                src="https://cdn72109500.ahacdn.me/gifs/12.gif"
                                alt="mandala"
                            />

                            <form
                                action="https://login.sendpulse.com/forms/simple/u/eyJ1c2VyX2lkIjo4NTMyMDExLCJhZGRyZXNzX2Jvb2tfaWQiOjQ5MzcyMCwibGFuZyI6ImVuIn0="
                                method="post"
                            >
                                <input
                                    type="text"
                                    name="name"
                                    placeholder={'First name'}
                                />

                                <input
                                    type="email"
                                    required
                                    name="email"
                                    placeholder={'Email'}
                                />
                                <input
                                    type="text"
                                    required
                                    name="wallet"
                                    placeholder={'Wallet Address'}
                                />
                                <input
                                    type="hidden"
                                    name="sender"
                                    value="newsletter@taex.com"
                                />
                                <button>Add to collection</button>
                            </form>

                            {/*<div className="sp-form-outer sp-force-hide">*/}
                            {/*  <div*/}
                            {/*    id="sp-form-231165"*/}
                            {/*    sp-id="231165"*/}
                            {/*    sp-hash="c0899246ed4c7b7509e23fb4b9c267ea8642f17b8c8a16792263d461cb2e6e13"*/}
                            {/*    sp-lang="en"*/}
                            {/*    className="sp-form-regular sp-form-embed"*/}
                            {/*    sp-show-options="%7B%22satellite%22%3Afalse%2C%22maDomain%22%3A%22login.sendpulse.com%22%2C%22formsDomain%22%3A%22forms.sendpulse.com%22%2C%22condition%22%3A%22onEnter%22%2C%22scrollTo%22%3A25%2C%22delay%22%3A10%2C%22repeat%22%3A3%2C%22background%22%3A%22rgba(0%2C%200%2C%200%2C%200.5)%22%2C%22position%22%3A%22bottom-right%22%2C%22animation%22%3A%22%22%2C%22hideOnMobile%22%3Afalse%2C%22submitRedirectUrl%22%3A%22https%3A%2F%2Ftaex.com%2Fmandala2024%22%2C%22urlFilter%22%3Afalse%2C%22urlFilterConditions%22%3A%5B%7B%22force%22%3A%22hide%22%2C%22clause%22%3A%22contains%22%2C%22token%22%3A%22%22%7D%5D%2C%22analytics%22%3A%7B%22ga%22%3A%7B%22eventLabel%22%3A%22Subscription_form_Mandala_2024%22%2C%22send%22%3Afalse%7D%7D%2C%22utmEnable%22%3Afalse%7D"*/}
                            {/*  >*/}
                            {/*    <div className="sp-form-fields-wrapper">*/}
                            {/*      <div className="sp-message">*/}
                            {/*        <div></div>*/}
                            {/*      </div>*/}
                            {/*      <form noValidate className="sp-element-container ">*/}
                            {/*        <div*/}
                            {/*          className={styles.spField}*/}
                            {/*          sp-id="sp-323daa63-3989-4caf-b497-34266a894b40"*/}
                            {/*        >*/}
                            {/*          <input*/}
                            {/*            type="text"*/}
                            {/*            sp-type="input"*/}
                            {/*            name="sform[RnVsbCBOYW1l]"*/}
                            {/*            placeholder="Full Name"*/}
                            {/*            sp-tips="%7B%22required%22%3A%22Required%20field%22%7D"*/}
                            {/*            autoComplete="on"*/}
                            {/*            required*/}
                            {/*          />*/}
                            {/*        </div>*/}
                            {/*        <div*/}
                            {/*          className={styles.spField}*/}
                            {/*          sp-id="sp-cbac6f06-14aa-454b-ad38-f346c602470d"*/}
                            {/*        >*/}
                            {/*          <input*/}
                            {/*            type="email"*/}
                            {/*            sp-type="email"*/}
                            {/*            name="sform[email]"*/}
                            {/*            placeholder="Email"*/}
                            {/*            sp-tips="%7B%22required%22%3A%22Required%20field%22%2C%22wrong%22%3A%22Wrong%20email%22%7D"*/}
                            {/*            autoComplete="on"*/}
                            {/*            required*/}
                            {/*          />*/}
                            {/*        </div>*/}
                            {/*        <div*/}
                            {/*          className={styles.spField}*/}
                            {/*          sp-id="sp-78b2b2e2-193b-4eb7-876b-2034f13ce8cd"*/}
                            {/*        >*/}
                            {/*          <input*/}
                            {/*            type="text"*/}
                            {/*            sp-type="input"*/}
                            {/*            name="sform[V2FsbGV0IEFkZHJlc3M=]"*/}
                            {/*            placeholder="ETH Wallet Address"*/}
                            {/*            sp-tips="%7B%22required%22%3A%22Required%20field%22%7D"*/}
                            {/*            autoComplete="on"*/}
                            {/*            required*/}
                            {/*          />*/}
                            {/*        </div>*/}
                            {/*        <div*/}
                            {/*          className="sp-field sp-button-container "*/}
                            {/*          sp-id="sp-b3be57ca-8888-4302-ab83-ef5007dfe6f9"*/}
                            {/*        >*/}
                            {/*          <button id="sp-b3be57ca-8888-4302-ab83-ef5007dfe6f9">*/}
                            {/*            Add to collection*/}
                            {/*          </button>*/}
                            {/*        </div>*/}
                            {/*      </form>*/}
                            {/*      <div className="sp-link-wrapper sp-brandname__left "></div>*/}
                            {/*    </div>*/}
                            {/*  </div>*/}
                            {/*</div>*/}
                            {/*<script*/}
                            {/*  type="text/javascript"*/}
                            {/*  async*/}
                            {/*  src="//web.webformscr.com/apps/fc3/build/default-handler.js?1703590217668"*/}
                            {/*></script>*/}
                        </div>
                    </div>
                </ContentContainer>
            </Box>

            <Box
                backgroundColor={'#EAEAEA'}
                py={isMobile ? '50px' : '86px'}
                className={styles.cardsContainer}
            >
                <GiftCards />
            </Box>

            <div className={styles.divider}>
                <p>
                    This drop is a sneak peek of Angelo’s booth and collection
                    for Art Dubai 2024.
                </p>
            </div>

            <ContentContainer>
                <div className={styles.bioContainer}>
                    <img
                        src={'/assets/mandala2024/portrait.png'}
                        alt={'Angelo Plessas'}
                    />
                    <div>
                        <h3>Angelo Plessas</h3>
                        <p>
                            {'​​Angelo Plessas is an artist making work in and around the internet through interactive websites and technoshamanistic rituals. The focus of his practice is to network the offline with the online in ways that make us understand aspects of both conditions and to generate new ways of relating to them. \n' +
                                '\n' +
                                'His work highlights the ambiguous approach of spirituality with technology opening up themes of freedom of speech, social relations and identity.\n'}
                        </p>
                    </div>
                </div>
            </ContentContainer>

            <Footer mode={'dark'} />
        </>
    )
}

function GiftCards() {
    const rows = useMemo(() => {
        const gifs = Array.from(Array(50).keys()).map((i) => i + 1)

        return Array.from(Array(3).keys()).map(() =>
            gifs.sort(() => Math.random() - 0.5).slice(0, 50),
        )
    }, [])

    return (
        <div className={styles.gifsContainer}>
            {rows.map((row, index) => (
                <div key={index} className={styles.gifsRow}>
                    {row.map((gif) => (
                        <GifCard key={gif} gif={gif} />
                    ))}
                </div>
            ))}
        </div>
    )
}

export default Mandala
