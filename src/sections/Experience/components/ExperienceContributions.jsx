import {
    FaDesktop,
    FaServer,
    FaDatabase,
    FaShieldAlt,
    FaUsers
} from 'react-icons/fa';

const contributions = [
    {
        title: 'Frontend Engineering',
        icon: FaDesktop,
        description: 'Developed and maintained production frontend features, pages, and interactive data visualizations.'
    },
    {
        title: 'Backend & Data',
        icon: FaServer,
        description: 'Designed and implemented backend services, REST APIs, relational database schemas, and migration scripts supporting core application functionality.'
    },
    {
        title: 'Infrastructure & Automation',
        icon: FaDatabase,
        description: 'Designed automated backup and disaster recovery workflows using Dockerized services, scheduled jobs, and Azure cloud storage, identifying and resolving failures in the existing implementation.'
    },
    {
        title: 'Software Quality',
        icon: FaShieldAlt,
        description: 'Developed JUnit and Jest test suites and participated in stress testing efforts to improve release readiness and application reliability.'
    }
];

const ExperienceContributions = () => {
    return (
        <div>
            <p className="text-base leading-relaxed text-gray-600">
                Contributed to a web-based medical simulation platform
                used by residents and surgeons.
            </p>

            <ul className="mt-8 grid gap-8 md:grid-cols-2">
                {contributions.map(contribution => (
                    <Contribution
                        key={contribution.title}
                        {...contribution}
                    />
                ))}
            </ul>

            <div className="mt-8 flex items-start gap-4
                rounded-lg bg-gray-50 p-4">

                <FaUsers
                    className="mt-1 shrink-0 text-xl text-red-600"
                    aria-hidden="true"
                />

                <div>
                    <h4 className="font-semibold text-gray-900">
                        Team Collaboration
                    </h4>

                    <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Collaborated on an Agile engineering
                        team on feature design, technical planning,
                        bug fixes, and production releases.
                    </p>
                </div>
            </div>
        </div>
    )
}

function Contribution({ title, icon: Icon, description }) {
    return (
        <li className="flex items-start gap-4">

            <div className="flex h-11 w-11 shrink-0
                items-center justify-center rounded-xl
                bg-red-50 text-xl text-red-600">

                <Icon aria-hidden="true" />
            </div>

            <div>
                <h4 className="font-semibold text-gray-900">
                    {title}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {description}
                </p>
            </div>

        </li>
    )
}

export default ExperienceContributions;
