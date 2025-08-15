import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './SubscribeSection.module.scss'
import React, { useEffect } from 'react'
import { SocialIcons } from '@/components/SocialIcons/SocialIcons'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Head from 'next/head'
import Image from 'next/image'

export const SubscribeSection = () => {
    const { isMobile } = useBreakpoints()
    const [loaded, setLoaded] = React.useState(false)

    useEffect(() => {
        setLoaded(true)
    }, [])

    return (
        <ContentContainer>
            <Head>
                <script
                    type="text/javascript"
                    async
                    src="//web.webformscr.com/apps/fc3/build/default-handler.js?1711367729590"
                ></script>
            </Head>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h4 className={styles.title}>Subscribe to Newsletter</h4>
                    <span className={styles.text}>
                        Be the first to learn about new collections, events, and
                        more.
                    </span>

                    {/*{successMessage ? (*/}
                    {/*  <div className={styles.successText}>{successMessage}</div>*/}
                    {/*) : (*/}
                    {/*  <form*/}
                    {/*    action="https://login.sendpulse.com/forms/simple/u/eyJ1c2VyX2lkIjo4NTMyMDExLCJhZGRyZXNzX2Jvb2tfaWQiOjY0MDE4OCwibGFuZyI6ImVuIn0="*/}
                    {/*    method="post"*/}
                    {/*    className={styles.input}*/}
                    {/*  >*/}
                    {/*    <input*/}
                    {/*      type={"email"}*/}
                    {/*      onChange={(e) => setEmail(e.target.value)}*/}
                    {/*      value={email}*/}
                    {/*      placeholder={"your@address.com"}*/}
                    {/*      name={"email"}*/}
                    {/*    />*/}
                    {/*    <button type={"submit"}>{"SUBSCRIBE"}</button>*/}
                    {/*  </form>*/}
                    {/*)}*/}

                    <div className={styles.input}>
                        <div
                            id="sp-form-233816"
                            sp-id="233816"
                            sp-hash="8427eedaad3c7738551cc5875c973334a38d74d9b40b6a580aa532a30db5543b"
                            sp-lang="en"
                            className="sp-form sp-form-regular sp-form-embed"
                            sp-show-options="%7B%22satellite%22%3Afalse%2C%22maDomain%22%3A%22login.sendpulse.com%22%2C%22formsDomain%22%3A%22forms.sendpulse.com%22%2C%22condition%22%3A%22onEnter%22%2C%22scrollTo%22%3A25%2C%22delay%22%3A10%2C%22repeat%22%3A3%2C%22background%22%3A%22rgba(0%2C%200%2C%200%2C%200.5)%22%2C%22position%22%3A%22bottom-right%22%2C%22animation%22%3A%22%22%2C%22hideOnMobile%22%3Afalse%2C%22submitRedirectUrl%22%3A%22%22%2C%22urlFilter%22%3Afalse%2C%22urlFilterConditions%22%3A%5B%7B%22force%22%3A%22hide%22%2C%22clause%22%3A%22contains%22%2C%22token%22%3A%22%22%7D%5D%2C%22analytics%22%3A%7B%22ga%22%3A%7B%22eventLabel%22%3Anull%2C%22send%22%3Afalse%7D%7D%2C%22utmEnable%22%3Afalse%7D"
                        >
                            <div className="sp-form-fields-wrapper">
                                <div className="sp-message">
                                    <div></div>
                                </div>
                                <form
                                    noValidate
                                    className="sp-element-container "
                                >
                                    <div
                                        sp-id="sp-09e2698c-5a96-4257-8060-b301df1d4bca"
                                        className="sp-element-container-div "
                                    >
                                        <input
                                            type="email"
                                            sp-type="email"
                                            name="sform[email]"
                                            className="sp-form-control "
                                            placeholder="username@gmail.com"
                                            sp-tips="%7B%22required%22%3A%22Required%20field%22%2C%22wrong%22%3A%22Wrong%20email%22%7D"
                                            autoComplete="on"
                                            required
                                        />
                                    </div>
                                    <div sp-id="sp-b2173e20-344e-4c06-8afd-98f9a6b6285c">
                                        {!isMobile && (
                                            <button
                                                id="sp-b2173e20-344e-4c06-8afd-98f9a6b6285c"
                                                className="sp-button"
                                            >
                                                Subscribe
                                            </button>
                                        )}
                                        {isMobile && (
                                            <button
                                                id="sp-b2173e20-344e-4c06-8afd-98f9a6b6285c"
                                                className="sp-button"
                                            >
                                                JOIN CLUB
                                            </button>
                                        )}
                                    </div>
                                </form>
                                <div className="sp-link-wrapper sp-brandname__left "></div>
                            </div>
                        </div>
                    </div>

                    {!isMobile && <SocialIcons small />}
                </div>
                {loaded && (
                    <Image
                        src={'/assets/mainPage/subscribeForm4.jpg'}
                        alt={'subscribe art'}
                        width={687}
                        height={325}
                    />
                )}
            </div>
        </ContentContainer>
    )
}
