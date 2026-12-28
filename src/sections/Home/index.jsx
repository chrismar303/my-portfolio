import HomeMain from './HomeMain';
import HomeBanner from './HomeBanner';
import HeroBackground from './HeroBackground';
import HeroTransition from './HeroTransition';

const Home = () => {
    return (
        <section
            id="home"
            className="relative isolate overflow-hidden bg-white"
        >
            <HeroBackground />

            <div className="relative z-10 mx-auto grid max-w-7xl
                items-center gap-12 px-6 pt-28 pb-16
                lg:grid-cols-2 lg:gap-16 lg:px-12
                lg:pt-36 lg:pb-16">

                <HomeMain />
                <HomeBanner />

            </div>

            <HeroTransition />
        </section>
    )
}

export default Home;