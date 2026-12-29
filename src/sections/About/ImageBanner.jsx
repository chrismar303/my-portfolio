import { aboutData } from '../../data';

const ImageBanner = () => {
    return (
        <div className="relative isolate p-3 sm:p-5">

            {/* Decorative background */}
            <div
                className="absolute inset-0 -z-10
                    rounded-[40%_1rem_40%_1rem]
                    bg-linear-to-br from-red-100
                    via-red-50 to-white"
                aria-hidden="true"
            />

            {/* Photograph */}
            <img
                src={aboutData.image}
                alt={aboutData.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl border-4
                    border-white object-cover shadow-lg"
            />

        </div>
    )
}

export default ImageBanner;