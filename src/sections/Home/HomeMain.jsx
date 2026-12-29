import { Link } from "react-scroll";
import SocialLinks from '../../components/SocialLinks';
import {
    FaMapMarkerAlt,
    FaBriefcase,
    FaArrowRight,
    FaFileAlt
} from 'react-icons/fa';
import { personalData } from "../../data";

const HomeMain = () => {
    return (
        <div className="min-w-0">
            <div>
                {/* Hero  */}
                <Hero />

                {/* Open to opportunities indicator */}
                <div className="mt-4 flex items-start gap-2 text-sm text-gray-600">
                    <span
                        className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-green-500"
                        aria-hidden="true"
                    />
                    <span>
                        Open to remote full-time and contract opportunities
                    </span>
                </div>

                {/* Details */}
                <Details />

                {/* Socials */}
                <Socials />
                
                {/* Button links */}
                <Buttons />
            </div>
        </div>
    )
}

function Hero() {
    return (
        <div>
            <div className="flex items-center gap-3">
                <p className="text-sm font-semibold tracking-wide text-red-600">
                    Imagine. Design. Develop.
                </p>

                <span
                    className="h-0.5 w-10 bg-red-600"
                    aria-hidden="true"
                />
            </div>

            <h1 className="mt-4 text-5xl font-bold tracking-tight
                text-gray-900 sm:text-6xl lg:text-7xl">
                Chrismar
            </h1>

            <p className="mt-3 text-2xl font-semibold text-red-600 md:text-3xl">
                Software Engineer
            </p>

            <p className="mt-2 text-lg font-semibold text-gray-700 md:text-xl">
                M.S. Computer Science · UC Irvine
            </p>

            <p className="mt-5 max-w-lg text-base leading-relaxed
                text-gray-600 lg:text-lg">
                I build full-stack software and explore the intersection
                of AI, distributed systems, and real-world problem solving.
            </p>
        </div>
    )
}

function Details() {
    return (
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <Detail
                icon={<FaMapMarkerAlt />}
                text={personalData.location}
            />

            <Detail
                icon={<FaBriefcase />}
                text="Previously at Applied Medical"
            />
        </div>
    )
}

function Detail({ icon, text }) {
    return (
        <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="text-red-600" aria-hidden="true">
                {icon}
            </span>
            <span>{text}</span>
        </div>
    )
}



function Socials() {
    return (
        <div className="mt-6">
            <SocialLinks />
        </div>
    )
}

function Buttons() {
    return (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
            <Link
                to="projects"
                smooth={true}
                offset={-80}
                duration={1250}
                href="#projects"
                className="inline-flex items-center justify-center gap-4
                    rounded-md bg-red-600 px-6 py-3 text-sm font-semibold
                    text-white cursor-pointer transition-colors
                    hover:bg-red-700
                    focus-visible:outline-2 focus-visible:outline-red-600
                    focus-visible:outline-offset-2"
            >
                View My Work
                <FaArrowRight aria-hidden="true" />
            </Link>

            <a
                href={personalData.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-4
                    rounded-md border border-red-600 px-6 py-3
                    text-sm font-semibold text-red-600 transition-colors
                    hover:bg-red-50
                    focus-visible:outline-2 focus-visible:outline-red-600
                    focus-visible:outline-offset-2"
            >
                View Resume
                <FaFileAlt aria-hidden="true" />
            </a>
        </div>
    )
}

export default HomeMain;