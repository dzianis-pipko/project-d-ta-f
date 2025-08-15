import styles from '@/styles/Home.module.css'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { getCuratorsSelectionTokens, Token } from '@/api/drops'
import { getNews, News } from '@/api/news'
import { NewsSection } from '@/components/MainPageComponents/NewsSection/NewsSection'
import { Footer } from '@/components/Footer/Footer'
import {
    CitySlide,
    getCitySlides,
    getHeroSlides,
    getPartners,
    HeroSlide,
    Partner,
} from '@/api/main'
import { HeroSlider } from '@/components/MainPageComponents/HeroSlider'
import { CuratorsSelection } from '@/components/MainPageComponents/CuratorsSelection/CuratorsSelection'
import { AdvantagesSection } from '@/components/MainPageComponents/AdvantagesSection/AdvantagesSection'
import { HowItWorksSection } from '@/components/MainPageComponents/HowItWorksSection/HowItWorksSection'
import { CollectorsClubSection } from '@/components/MainPageComponents/CollectorsClubSection/CollectorsClubSection'
import { PartnersSection } from '@/components/MainPageComponents/PartnersSection/PartnersSection'
import { SubscribeSection } from '@/components/MainPageComponents/SubscribeSection/SubscribeSection'

interface IProps {
    curatorsSelectionTokens: {
        tokens: {
            data: Token[]
            meta: any
        }
        interactive: Token | null
    }
    citySlides: CitySlide[]
    heroSlides: HeroSlide[]
    news: News[]
    partners: Partner[]
}

export default function Home({
    curatorsSelectionTokens,
    citySlides,
    heroSlides,
    news,
    partners,
}: IProps) {
    return (
        <>
            <HeaderNavigation mode={'light'} />

            <main className={styles.main}>
                <HeroSlider slides={heroSlides} />

                <CuratorsSelection
                    tokens={curatorsSelectionTokens.tokens.data}
                    interactiveWork={curatorsSelectionTokens.interactive}
                />

                <AdvantagesSection />

                <HowItWorksSection />

                <CollectorsClubSection citySlides={citySlides} />

                <NewsSection news={news} />

                <PartnersSection partners={partners} />

                <SubscribeSection />

                <Footer mode={'light'} />
            </main>
        </>
    )
}

export async function getServerSideProps() {
    const [
        curatorsSelectionTokens,
        citySlides,
        news = [],
        heroSlides,
        partners,
    ] = await Promise.all([
        getCuratorsSelectionTokens(),
        getCitySlides(),
        getNews(),
        getHeroSlides(),
        getPartners(),
    ])

    let sortedNews = news
    if (news.length > 0) {
        const mainArticle = news.find((article) => article.is_main_article)
        const otherNews = news.filter((article) => !article.is_main_article)

        sortedNews = mainArticle ? [mainArticle, ...otherNews] : news
    }

    return {
        props: {
            curatorsSelectionTokens: {
                tokens: curatorsSelectionTokens.tokens,
                interactive: curatorsSelectionTokens.interactive || null,
            },
            citySlides,
            news: sortedNews,
            heroSlides,
            partners,
        },
    }
}
