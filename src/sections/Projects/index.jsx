import FeaturedProject from './FeaturedProject';
import GraduateProject from './GraduateProject';
import ArchivedProject from './ArchivedProject';
import { FaArchive, FaChevronDown } from 'react-icons/fa';
import { projectsData } from '../../data';

const Projects = () => {
    const featuredProjects = projectsData.filter(
        project => project.tier === 'featured'
    );

    const graduateProjects = projectsData.filter(
        project => project.tier === 'graduate'
    );

    const archivedProjects = projectsData.filter(
        project => project.tier === 'archived'
    );

    return (
        <section
            id="projects"
            className="bg-gray-50 px-3 py-12
                sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        >
            <div className="mx-auto max-w-6xl">

                {/* Section heading */}
                <div className="mb-10 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Featured Projects
                    </h2>

                    <div
                        className="mx-auto mt-3 h-0.5 w-10
                            rounded-full bg-red-600"
                        aria-hidden="true"
                    />
                </div>

                {/* Featured projects */}
                <div className="grid gap-6 lg:gap-8">
                    {featuredProjects.map((project, index) => (
                        <FeaturedProject
                            key={project.id}
                            project={project}
                            reverse={index % 2 !== 0}
                        />
                    ))}
                </div>

                {/* Graduate projects */}
                <div className="mt-16">
                    <h3 className="mb-6 text-xl font-semibold
                        text-gray-900 sm:text-2xl">
                        Graduate Projects
                    </h3>

                    <div className="grid gap-5 md:grid-cols-4 lg:grid-cols-3">
                        {graduateProjects.map((project, index) => (
                            <div
                                key={project.id}
                                className={`md:col-span-2 lg:col-span-1
                                    ${index === graduateProjects.length - 1
                                        && graduateProjects.length % 2 !== 0
                                        ? 'md:col-start-2 lg:col-start-auto'
                                        : ''}`}
                            >
                                <GraduateProject project={project} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Archived projects */}
                <details className="group mt-10 overflow-hidden rounded-xl
                    border border-gray-200 bg-white">

                    <summary className="flex cursor-pointer list-none
                        items-center gap-3 p-4 transition-colors
                        hover:bg-gray-50 sm:p-5
                        [&::-webkit-details-marker]:hidden">

                        <FaArchive
                            className="shrink-0 text-gray-500"
                            aria-hidden="true"
                        />

                        <div className="flex-1">
                            <p className="font-semibold text-gray-800">
                                <span className="group-open:hidden">
                                    Show archived projects
                                </span>

                                <span className="hidden group-open:inline">
                                    Hide archived projects
                                </span>

                                {' '}({archivedProjects.length})
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                                Earlier development projects
                            </p>
                        </div>

                        <FaChevronDown
                            className="shrink-0 text-gray-500
                                transition-transform group-open:rotate-180
                                motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </summary>

                    <div className="grid gap-3 border-t border-gray-200
                        bg-gray-50 p-3 sm:p-4 md:grid-cols-2">

                        {archivedProjects.map(project => (
                            <ArchivedProject
                                key={project.id}
                                project={project}
                            />
                        ))}
                    </div>
                </details>
            </div>
        </section>
    )
}

export default Projects;