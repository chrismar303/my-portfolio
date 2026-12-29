import {
    FaEnvelope,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaLinkedinIn,
    FaGithub,
    FaFileAlt,
    FaExternalLinkAlt
} from 'react-icons/fa';
import './Contact.css';

import { personalData } from '../data';

const Contact = () => {
    return (
        <section
            id="contact"
            className="bg-white pt-12 sm:pt-16 lg:pt-20"
        >
            <div className="px-3 pb-8 sm:px-6
                sm:pb-10 lg:px-8 lg:pb-12">

                <div className="mx-auto max-w-6xl">

                    {/* Section heading */}
                    <div className="mb-10 text-center">
                        <h2 className="text-2xl font-bold
                            text-gray-900 sm:text-3xl">
                            Contact
                        </h2>

                        <div
                            className="mx-auto mt-3 h-0.5 w-10
                                rounded-full bg-red-600"
                            aria-hidden="true"
                        />
                    </div>

                    {/* Contact panel */}
                    <div className="contact-panel relative isolate grid items-center
                        gap-8 overflow-hidden rounded-2xl
                        bg-linear-to-br from-red-800
                        to-red-600 p-6 text-white shadow-lg
                        sm:p-8 lg:grid-cols-[1.3fr_1fr]
                        lg:gap-12 lg:p-12">

                        {/* Invitation */}
                        <div>
                            <h3 className="text-3xl font-bold
                                leading-tight sm:text-4xl lg:text-5xl">
                                Let's work<br />
                                together.
                            </h3>

                            <p className="mt-4 max-w-md
                                leading-relaxed text-white">
                                Have an opportunity or a project in mind?
                                I'd love to hear from you.
                            </p>

                            <a
                                href={`mailto:${personalData.email}`}
                                className="mt-6 inline-flex items-center
                                    gap-3 rounded-lg bg-white
                                    px-5 py-3 font-semibold
                                    text-red-700 transition-colors
                                    hover:bg-red-50"
                            >
                                <FaEnvelope aria-hidden="true" />
                                Get in touch
                                <FaExternalLinkAlt aria-hidden="true" />
                            </a>

                            <p className="mt-3 break-all
                                text-sm text-white">
                                {personalData.email}
                            </p>
                        </div>

                        {/* Contact details */}
                        <ul className="divide-y divide-white/20
                            border-t border-white/30 pt-4
                            lg:border-t-0 lg:border-l
                            lg:pt-0 lg:pl-8">

                            <ContactDetail
                                icon={FaMapMarkerAlt}
                                label={personalData.location}
                            />

                            {personalData.phone && (
                                <ContactDetail
                                    icon={FaPhoneAlt}
                                    label={personalData.phone}
                                    href={`tel:${personalData.phone.replace(/[^\d+]/g, '')}`}
                                />
                            )}

                            <ContactDetail
                                icon={FaLinkedinIn}
                                label="LinkedIn"
                                href={personalData.linkedin}
                                external
                            />

                            <ContactDetail
                                icon={FaGithub}
                                label="GitHub"
                                href={personalData.github}
                                external
                            />

                            <ContactDetail
                                icon={FaFileAlt}
                                label="View Resume"
                                href={personalData.resume}
                                external
                            />

                        </ul>
                    </div>
                </div>
            </div>
            {/* Transition into footer */}
            <div
                className="contact-transition bg-gray-50"
                aria-hidden="true"
            />
        </section>
    )
}

function ContactDetail({ icon: Icon, label, href, external }) {
    return (
        <li>
            {href ? (
                <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3
                        rounded-md py-4 text-sm font-medium
                        transition-colors hover:bg-white/10 sm:px-3"
                >
                    <Icon className="shrink-0" aria-hidden="true" />

                    <span className="min-w-0 flex-1">
                        {label}
                    </span>

                    {external && (
                        <FaExternalLinkAlt aria-hidden="true" />
                    )}
                </a>
            ) : (
                <div className="flex items-center gap-3
                    py-4 text-sm font-medium sm:px-3">
                    <Icon className="shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                </div>
            )}
        </li>
    )
}

export default Contact;
