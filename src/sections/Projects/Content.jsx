const Content = ({ project }) => {
    return (
        <div className="px-3 mt-2 h-full xl:flex xl:flex-col xl:gap-4">
            {/* metadata */}
            <Metadata date={project.date} />
            {/* header */}
            <Header title={project.title} description={project.description} />
            {/* links */}
            <ProjectLinks project={project} />
        </div>
    )
}

function Metadata({ date }) {
    return (
        <div className="flex justify-between text-xs uppercase text-gray-400">
            <span>Date: </span>
            <span>{date}</span>
        </div>
    )
}

function Header({ title, description }) {
    return (
        <>
            <h3 className="text-xl font-bold mt-2">{title}</h3>
            <p className="text-sm text-gray-700 leading-snug">
                {description}
            </p>
        </>
    )
}

function ProjectLinks({ project }) {
    return (
        <div className="flex items-center gap-3 my-4 text-center">
            {project.github &&
                <a
                    href={project.github}
                    className="flex-1 font-semibold text-green-500 border-green-500 border rounded-sm px-4 py-2 hover:bg-green-500 hover:text-white transition ease-in"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    GitHub
                </a>
            }
            {project.resource &&
                <a
                    href={project.resource.url}
                    className="flex-1 font-semibold text-red-500 border-red-500 border rounded-sm px-4 py-2 hover:bg-red-500 hover:text-white transition ease-in"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {project.resource.label}
                </a>
            }
        </div>
    )
}

export default Content;