import ProjectTags from './ProjectTags';
import ProjectStatus from './ProjectStatus';

const FeaturedProject = ({ project, reverse }) => {
    return (
        <article
            id={project.slug}
            className="overflow-hidden rounded-2xl border
                border-gray-200 bg-white shadow-sm
                lg:grid lg:grid-cols-2"
        >
            {/* Project preview */}
            <div
                className={`flex items-center justify-center
                    bg-linear-to-br from-gray-100 via-white to-red-50
                    p-4 sm:p-6 lg:p-8
                    ${reverse ? 'lg:order-2' : ''}`}
            >
                <div className="w-full overflow-hidden rounded-lg
                    border border-gray-200 bg-white shadow-md">

                    <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                    />
                </div>
            </div>

            {/* Project content */}
            <div className="flex flex-col justify-center
                p-4 sm:p-6 lg:p-8">

                <div className="mb-4 self-start">
                    <ProjectStatus status={project.status} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 lg:text-3xl">
                    {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed
                    text-gray-600 sm:text-base">
                    {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5">
                    <ProjectTags tags={project.tags} />
                </div>

                {/* Project links */}
                <div className="mt-6 flex flex-wrap gap-3">
                    {project.resource && (
                        <a
                            href={project.resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-red-600
                                px-5 py-2.5 text-sm font-semibold
                                text-white transition-colors
                                hover:bg-red-700"
                        >
                            {project.resource.label}
                        </a>
                    )}

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`rounded-md px-5 py-2.5 text-sm
                                font-semibold transition-colors
                                ${project.resource
                                    ? 'border border-gray-300 text-gray-800 hover:bg-gray-100'
                                    : 'bg-red-600 text-white hover:bg-red-700'
                                }`}
                        >
                            View GitHub
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

export default FeaturedProject;
