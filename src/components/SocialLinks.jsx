import { FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";

const SocialLinks = () => {
    return (
        <span className="inline-flex flex-wrap gap-4 justify-start">
            <Social icon={<FaGithub />} color="text-green-500" href="https://github.com/chrismar303?tab=repositories" label="GitHub" />
            <Social icon={<FaEnvelope />} color="text-red-500" href="mailto:chrismar303.dev@email.com" label="Email" />
            <Social icon={<FaLinkedinIn />} color="text-blue-500" href="https://www.linkedin.com/in/christian-martinez303/" label="LinkedIn" />
        </span>
    )
}

function Social({ icon, color, href, label }) {
    return (
        <a href={href} className={`${color} bg-gray-50 p-3 rounded-lg shadow flex items-center duration-300 hover:scale-125`} target="_blank" rel="noopener noreferrer" aria-label={label}>
            {icon}
        </a>
    )
}

export default SocialLinks;