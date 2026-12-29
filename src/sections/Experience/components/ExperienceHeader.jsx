import appliedMedicalLogo from '../../../assets/images/applied-medical.svg';

const ExperienceHeader = () => {
    return (
        <header className="relative isolate overflow-hidden
            bg-linear-to-r from-red-800 via-red-700 to-red-600
            p-4 text-white sm:p-6 md:p-8">

            {/* Decorative orbital lines */}
            <div
                className="pointer-events-none absolute
                    -top-32 -right-16 -z-10 h-80 w-80
                    rounded-full border border-white/20
                    ring-20 ring-white/5"
                aria-hidden="true"
            />

            <div
                className="pointer-events-none absolute
                    -top-24 -right-8 -z-10 h-72 w-72
                    rounded-full border border-white/10"
                aria-hidden="true"
            />

            {/* Decorative dot pattern */}
            <div
                className="experience-header-dots pointer-events-none
                    absolute right-4 bottom-4 -z-10 h-20 w-24
                    md:h-24 md:w-32"
                aria-hidden="true"
            />

            {/* Header content */}
            <div className="flex flex-col gap-4
                sm:flex-row sm:items-center">

                <div className="flex h-16 w-24 shrink-0 items-center
                    justify-center rounded-xl bg-white p-3 shadow-sm">

                    <img
                        src={appliedMedicalLogo}
                        alt=""
                        className="h-full w-full object-contain"
                    />
                </div>

                {/* Employment information */}
                <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">
                        Applied Medical
                    </p>

                    <h3 className="mt-1 text-xl font-bold sm:text-2xl md:text-3xl">
                        Software Engineer
                    </h3>

                    <p className="mt-2 text-sm">
                        March 2022 – June 2023
                    </p>

                    <p className="mt-1 text-sm">
                        Rancho Santa Margarita, CA
                    </p>
                </div>

                {/* Employment type */}
                <span className="absolute top-4 right-4 sm:static
                    sm:self-start rounded-full border border-white/40
                    bg-white/10 px-3 py-1 text-xs font-medium">
                    Full-time
                </span>

            </div>
        </header>
    )
}

export default ExperienceHeader;