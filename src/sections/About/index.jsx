import Content from './Content';
import ImageBanner from './ImageBanner';
import Education from './Education';
import Skills from './Skills';

const About = () => {
    return (
        <section
            id="about"
            className="bg-white px-3 py-12
                sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        >
            <div className="mx-auto max-w-6xl">

                {/* Section heading */}
                <div className="mb-10 text-center">
                    <h2 className="text-2xl font-bold
                        text-gray-900 sm:text-3xl">
                        About Me
                    </h2>

                    <div
                        className="mx-auto mt-3 h-0.5 w-10
                            rounded-full bg-red-600"
                        aria-hidden="true"
                    />
                </div>

                {/* Personal introduction */}
                <div className="grid items-center gap-8
                    lg:grid-cols-[1.2fr_1fr] lg:gap-12">

                    <Content />
                    <ImageBanner />

                </div>

                {/* Education */}
                <div className="mt-8">
                    <Education />
                </div>

                {/* Technical skills */}
                <div className="mt-12">
                    <h3 className="mb-6 text-xl font-semibold
                        text-gray-900 sm:text-2xl">
                        Technical Skills
                    </h3>

                    <Skills />
                </div>

            </div>
        </section>
    )
}

export default About;