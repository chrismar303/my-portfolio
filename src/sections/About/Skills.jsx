import {
    FaDesktop,
    FaServer,
    FaDatabase,
    FaBrain
} from 'react-icons/fa';

import { aboutData } from '../../data';

const categoryIcons = {
    frontend: FaDesktop,
    backend: FaServer,
    infrastructure: FaDatabase,
    'ai-ml': FaBrain
};

const Skills = () => {
    return (
        <ul className="grid grid-cols-1 gap-3
            min-[360px]:grid-cols-2
            sm:gap-4 lg:grid-cols-4">

            {aboutData.skills.map(category => (
                <SkillCategory
                    key={category.id}
                    category={category}
                />
            ))}

        </ul>
    )
}

function SkillCategory({ category }) {
    const { id, title, technologies } = category;
    const Icon = categoryIcons[id];

    return (
        <li className="rounded-xl border border-gray-200
            bg-gray-50 p-3 sm:p-4 lg:p-5">

            {/* Category icon */}
            {Icon && (
                <Icon
                    className="text-2xl text-red-600
                        sm:text-3xl"
                    aria-hidden="true"
                />
            )}

            {/* Category title */}
            <h4 className="mt-3 font-semibold
                text-gray-900 lg:min-h-12 xl:min-h-0">
                {title}
            </h4>

            {/* Technologies */}
            <ul className="mt-3 flex flex-wrap gap-2">

                {technologies.map(technology => (
                    <li
                        key={technology}
                        className="rounded-md border
                            border-gray-200 bg-white
                            px-2 py-1 text-xs
                            text-gray-700"
                    >
                        {technology}
                    </li>
                ))}

            </ul>
        </li>
    )
}

export default Skills;