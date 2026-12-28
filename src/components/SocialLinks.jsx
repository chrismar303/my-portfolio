import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa';
import { personalData } from '../data';

const SocialLinks = () => {
    return (
        <div className="inline-flex flex-wrap gap-3">
            <Social
                icon={<FaGithub />}
                color="text-gray-900"
                href={personalData.github}
                label="GitHub"
            />

            <Social
                icon={<FaLinkedinIn />}
                color="text-[#0077B5]"
                href={personalData.linkedin}
                label="LinkedIn"
            />

            <Social
                icon={<FaEnvelope />}
                color="text-red-600"
                href={`mailto:${personalData.email}`}
                label="Email"
            />
        </div>
    )
}

function Social({ icon, color, href, label }) {
    return (
        <a
            href={href}
            className={`${color} flex h-11 w-11 items-center justify-center
                rounded-lg border border-gray-100 bg-gray-50 text-lg
                shadow-sm transition-all duration-200
                hover:-translate-y-1 hover:shadow-md
                focus-visible:outline-2 focus-visible:outline-red-600`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
        >
            {icon}
        </a>
    )
}

export default SocialLinks;