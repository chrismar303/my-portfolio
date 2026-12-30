import meImg from '../../assets/images/mee.jpg';
import './HomeBanner.css';

const HomeBanner = () => {
    return (
        <div className="relative flex items-center justify-center">
            <div className="relative isolate w-56 sm:w-72 lg:w-96 aspect-square">

                {/* Background glow */}
                <div
                    className="absolute -inset-6 rounded-full
                        bg-red-200/60 blur-2xl -z-10"
                    aria-hidden="true"
                />

                {/* Decorative dot pattern */}
                <div
                    className="portrait-dots pointer-events-none absolute
                        -top-4 -left-6 h-24 w-24
                        sm:-top-8 sm:-left-10 sm:h-32 sm:w-32"
                    aria-hidden="true"
                />

                {/* Circular orbit */}
                <div
                    className="pointer-events-none absolute -inset-5 sm:-inset-8
                        rounded-full border border-gray-200"
                    aria-hidden="true"
                >
                    <span
                        className="absolute top-[14.65%] right-[14.65%]
                            translate-x-1/2 -translate-y-1/2
                            h-2 w-2 rounded-full bg-red-600"
                    />

                    <span
                        className="absolute bottom-[14.65%] left-[14.65%]
                            -translate-x-1/2 translate-y-1/2
                            h-2 w-2 rounded-full bg-gray-400"
                    />
                </div>

                {/* Elliptical orbit */}
                <div
                    className="pointer-events-none absolute -inset-x-8 inset-y-8
                        sm:-inset-x-12 sm:inset-y-10
                        -rotate-35 rounded-[50%] border border-red-200/70"
                    aria-hidden="true"
                />

                {/* Portrait */}
                <img
                    src={meImg}
                    alt="Christian Martinez"
                    fetchpriority="high"
                    className="relative z-10 h-full w-full rounded-full
                        border-4 border-white object-cover shadow-xl"
                />

            </div>
        </div>
    )
}

export default HomeBanner;