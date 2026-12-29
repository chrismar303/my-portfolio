import ExperienceHeader from './components/ExperienceHeader';
import ExperienceContributions from './components/ExperienceContributions';
import Technology from './components/Technology';
import './Experience.css';

const Experience = () => {
    const technologies = ['Java', 'JavaScript', 'Python', 'Spring Boot', 'Vue.js', 'SQL', 'MongoDB', 'Docker', 'Azure', 'JUnit', 'Jest', 'Vuetify', 'HTML5', 'CSS3', 'SCSS']
    return (
        <section
            id="experience"
            className="experience-background relative isolate
                overflow-hidden px-3 py-12 sm:px-6 sm:py-16 lg:py-20"
        >
            <div className="relative z-10 mx-auto max-w-5xl">

                {/* Section heading */}
                <div className="mb-10 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Professional Experience
                    </h2>

                    <div
                        className="mx-auto mt-3 h-0.5 w-10 rounded-full bg-red-600"
                        aria-hidden="true"
                    />
                </div>

                {/* Card container */}
                <div className="relative isolate">

                    {/* Decorative layer */}
                    <div
                        className="absolute -inset-x-1 inset-y-0 -z-10
                            translate-y-2 sm:-rotate-1 rounded-2xl bg-red-100"
                        aria-hidden="true"
                    />

                    {/* Experience card */}
                    <article className="overflow-hidden rounded-2xl border
                        border-gray-200 bg-white shadow-xl shadow-red-950/5">

                        <ExperienceHeader />

                        <div className="p-4 sm:p-6 md:p-8">

                            <ExperienceContributions />

                            <div className="mt-8 border-t border-gray-200 pt-6">
                                <h4 className="mb-4 text-sm font-semibold text-gray-700">
                                    Technologies used at Applied Medical
                                </h4>

                                <ul className="flex flex-wrap gap-2">
                                    {technologies.map(name => (
                                        <li key={name}>
                                            <Technology name={name} />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Experience;