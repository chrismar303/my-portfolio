import { FaExternalLinkAlt } from 'react-icons/fa';

const ArchivedProject = ({ project }) => {
    return (
        <article
            id={project.slug}
            className="flex items-start gap-3 rounded-lg
                border border-gray-200 bg-white p-3 sm:gap-4"
        >
            {/* Thumbnail */}
            <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 shrink-0 rounded-md
                    object-cover sm:h-24 sm:w-28"
            />

            {/* Project information */}
            <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900">
                    {project.title}
                </h3>

                {project.date && (
                    <p className="mt-1 text-xs text-gray-500">
                        {project.date}
                    </p>
                )}

                {/* Project links */}
                <div className="mt-3 flex flex-wrap gap-4
                    text-xs font-medium text-red-600">

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1
                                hover:text-red-700"
                        >
                            GitHub
                            <FaExternalLinkAlt aria-hidden="true" />
                        </a>
                    )}

                    {project.resource && (
                        <a
                            href={project.resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1
                                hover:text-red-700"
                        >
                            {project.resource.label}
                            <FaExternalLinkAlt aria-hidden="true" />
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

export default ArchivedProject;