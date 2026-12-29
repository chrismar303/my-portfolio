const statusStyles = {
    'Working MVP': 'border-green-200 bg-green-50 text-green-700',
    'In Development': 'border-blue-200 bg-blue-50 text-blue-700',
    'Completed': 'border-gray-200 bg-gray-50 text-gray-600'
};

const ProjectStatus = ({ status }) => {
    if (!status) return null;

    const style = statusStyles[status] ?? statusStyles.Completed;

    return (
        <span className={`inline-flex rounded-full border
            px-3 py-1 text-xs font-medium ${style}`}>
            {status}
        </span>
    )
}

export default ProjectStatus;
