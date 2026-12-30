import { FaTerminal } from 'react-icons/fa';
import { Link } from "react-scroll";

import SocialLinks from './SocialLinks';

const Footer = () => {
    return (
        <footer className="text-gray-600 bg-gray-50">
            <div className="container px-5 py-8 mx-auto flex gap-6 items-center sm:flex-row flex-col lg:w-10/12 ">
                
                <Link
                    href="#home"
                    to="home"
                    spy={true}
                    smooth={true}
                    offset={0}
                    duration={1250}
                    className="flex font-medium items-center md:justify-start justify-center text-gray-900"
                >
                    <span className="p-3  text-white rounded-full shadow bg-red-500">
                        { <FaTerminal />}
                    </span>
                    <span className="ml-3 text-xl">Chrismar</span>
                </Link>

                <p className="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-1">
                    <span className="text-gray-600 ml-1">
                        © {new Date().getFullYear()} Chrismar
                    </span>
                </p>
                <div className="text-lg lg:mt-0 lg:ml-auto">
                    <SocialLinks />
                </div>
            </div>
        </footer>
    )
}

export default Footer;