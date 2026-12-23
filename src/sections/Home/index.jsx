import HomeMain from './HomeMain';
import HomeBanner from './HomeBanner';
const Home = () => {
    return (
        <section id="home" className="px-6 border-b-2 border-gray-200 min-h-screen">
            <div className="flex flex-col items-center min-h-screen  py-20 lg:py-32 lg:flex-row">
                {/* left / top */}
                <HomeMain />
                {/* right / bottom */}
                <HomeBanner />  
            </div>
        </section>
    )
}

export default Home;