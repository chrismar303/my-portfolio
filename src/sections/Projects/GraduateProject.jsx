import ProjectTags from './ProjectTags';
import ProjectStatus from './ProjectStatus';
import { FaExternalLinkAlt } from 'react-icons/fa';

const GraduateProject = ({ project }) => {
    return (
        <article
            id={project.slug}
            className="flex h-full flex-col overflow-hidden
                rounded-xl border border-gray-200 bg-white
                shadow-sm"
        >
            {/* Project preview */}
            <div className="bg-gray-100 p-3">
                <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-16/10 w-full
                        rounded-md object-contain"
                />
            </div>

            {/* Project content */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">

                {/* Metadata */}
                <div className="flex flex-wrap items-center
                    justify-between gap-2 text-xs">

                    <ProjectStatus status={project.status} />

                    <span className="text-gray-500">
                        {project.date}
                    </span>
                </div>

                <h4 className="mt-4 text-lg font-bold
                    text-gray-900">
                    {project.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed
                    text-gray-600">
                    {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5">
                    <ProjectTags tags={project.tags} />
                </div>

                {/* Project resource */}
                <div className="mt-auto pt-5">
                    {project.resource && (
                        <a
                            href={project.resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2
                                border-t border-gray-200 pt-4
                                text-sm font-semibold text-red-600
                                hover:text-red-700"
                        >
                            {project.resource.label}
                            <FaExternalLinkAlt
                                aria-hidden="true"
                            />
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

export default GraduateProject;
