import { FaGraduationCap } from 'react-icons/fa';
import { aboutData } from '../../data';

const Education = () => {
    return (
        <div>
            <h3 className="sr-only">Education</h3>

            <ul className="grid overflow-hidden rounded-xl
                border border-red-100
                md:grid-cols-[1.1fr_1fr]">

                {aboutData.education.map(degree => (
                    <EducationItem
                        key={degree.id}
                        degree={degree}
                    />
                ))}

            </ul>
        </div>
    )
}

function EducationItem({ degree }) {
    const { title, field, university, date, featured } = degree;

    return (
        <li
            className={`flex items-center gap-4
                p-4 sm:p-6
                ${featured
                    ? 'bg-linear-to-r from-red-800 to-red-600 text-white'
                    : 'bg-red-50 text-gray-900'}`}
        >
            {/* Degree icon */}
            <FaGraduationCap
                className={`shrink-0 text-3xl
                    ${featured
                        ? 'text-white'
                        : 'text-red-600'}`}
                aria-hidden="true"
            />

            {/* Degree information */}
            <div className="min-w-0">

                <h4 className={`font-bold
                    ${featured
                        ? 'text-xl sm:text-2xl'
                        : 'text-lg sm:text-xl'}`}>
                    {title}
                </h4>

                <p className={`mt-1 text-sm sm:text-base
                    ${featured
                        ? 'text-white'
                        : 'text-gray-600'}`}>
                    {field} · {university}
                </p>

                {date && (
                    <p className={`mt-2 text-xs
                        ${featured
                            ? 'text-white'
                            : 'text-gray-500'}`}>
                        {date}
                    </p>
                )}

            </div>
        </li>
    )
}

export default Education;