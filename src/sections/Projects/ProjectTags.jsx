const ProjectTags = ({ tags }) => {
    return (
        <ul className="flex flex-wrap gap-2">
            {tags.map(tag => (
                <li
                    key={tag}
                    className="rounded-md border
                        border-gray-200 bg-gray-50
                        px-3 py-1 text-xs text-gray-700"
                >
                    {tag}
                </li>
            ))}
        </ul>
    )
}

export default ProjectTags;