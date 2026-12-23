import Section from '../components/Section';
import SocialLinks from '../components/SocialLinks';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { personalData } from '../data';

const Contact = () => {
    return (
        <section id="contact" className="px-5">
            <Section
                title="Contact me"
                subtitle="Thank you for reaching out. I will respond to you as soon as possible."
            >
                <div className="container mx-auto">
                    <div className="lg:w-1/2 md:w-2/3 mx-auto">
                        <div className="flex flex-col flex-wrap -m-2">
                            <div className="p-2">
                                <Label title="Email" />
                                <Details
                                    text={personalData.email}
                                    linkPrefix="mailto"
                                    icon={<FaEnvelope />}
                                />
                            </div>

                            <div className="p-2">
                                <Label title="Phone" />
                                <Details
                                    text={personalData.phone}
                                    linkPrefix="tel"
                                    icon={<FaPhoneAlt />}
                                />
                            </div>

                            <div className="p-2">
                                <Label title="Location" />
                                <Details
                                    text={personalData.location}
                                    icon={<FaMapMarkerAlt />}
                                />
                            </div>

                            <div className="p-2">
                                <Label title="Social Media Links" />
                                <div className="pb-3">
                                    <SocialLinks />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </section>
    )
}

function Label({ title }) {
    return (
        <h3 className="pb-2 text-lg font-bold text-red-500">
            {title}
        </h3>
    )
}

function Details({ text, icon, linkPrefix }) {
    return (
        <div className="pb-3 font-light">
            <div className="flex items-center text-red-700 italic">
                <span className="px-4">{icon}</span>
                {linkPrefix ? (
                    <a
                        href={`${linkPrefix}:${text}`}
                        className="hover:text-gray-600 transition duration-300"
                    >
                        {text}
                    </a>
                ) : (
                    <span>{text}</span>
                )}
            </div>
        </div>
    )
}

export default Contact;