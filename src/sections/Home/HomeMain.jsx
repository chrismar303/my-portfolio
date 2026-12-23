import { Link } from "react-scroll";
import SocialLinks from '../../components/SocialLinks';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { personalData } from "../../data";

const HomeMain = () => {
    return (
        <div className="flex flex-1 w-full items-center justify-center">
            <div>
                {/* Hero  */}
                <Hero />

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
            <p className="text-sm font-semibold text-red-500">
                Imagine. Design. Develop.
            </p>
            <h1 className="text-2xl font-semibold text-gray-800 mt-4 md:text-3xl lg:text-4xl">
                Chrismar
            </h1>
            <p className="font-bold text-red-600">
                Software Engineer | M.S. Computer Science
            </p>
            <p className="mt-2 text-sm text-gray-500 md:text-base">
                Helping startups and businesses build, improve, and scale their software products.
            </p>
            <div className="flex items-center gap-2 mt-3">
                <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                <p className="text-xs text-gray-500 md:text-sm">
                    Available for remote full-time and contract opportunities
                </p>
            </div>
        </div>      
    )
}

function Details() {
    const Detail = ({ text, icon, linkPrefix }) => {
        return (
            <div className="flex gap-2 items-center text-sm">
                <span className="text-red-600">{icon}</span>
                {linkPrefix?
                    <a href={`${linkPrefix}:${text}`} className="text-gray-500 hover:text-red-600 transition duration-300">{text}</a>
                    :
                    <span className="text-gray-500">{text}</span>
                }
            </div>
        )
    }
    
    return (
        <div className="py-4 flex flex-col gap-2">
            <Detail icon={<FaPhoneAlt />} text={personalData.phone} linkPrefix="tel" />            
            <Detail icon={<FaEnvelope />} text={personalData.email} linkPrefix="mailto" />            
            <Detail icon={<FaMapMarkerAlt />} text={personalData.location} />            
        </div>
    )
}



function Socials() {
    return (
        <div className="text-xs mt-4" >
            <SocialLinks />
        </div>
    )
}

function Buttons() {
    return (
        <div className="flex mt-6">
            <a href={personalData.resume} target="_blank" rel="noreferrer" className="block px-6 py-2 text-xs font-semibold text-white bg-red-500 rounded-md hover:bg-red-400 lg:transform lg:hover:scale-110 lg:duration-500">
                Resume
            </a>
            <Link to={"projects"} spy={true} smooth={true} offset={0} duration={1250} className="block px-6 py-2 mx-4 text-xs font-semibold text-red-600  border border-red-600 rounded-md hover:bg-red-500 hover:text-white cursor-pointer lg:transform lg:hover:scale-110 lg:duration-500">
                Projects
            </Link>
        </div>
    )
}

export default HomeMain;