const Section = ({ title, subtitle, children }) => {
    return (
        <div className="flex flex-col justify-center items-center container mx-auto min-h-screen py-24 lg:py-32 lg:px-12">
            <Header title={title} subtitle={subtitle} />
            {children}
        </div>
    )
}

function Header({ title, subtitle }) {
    return (
        <div className="text-center mb-4 px-4">
            <h2 className="text-lg font-semibold">{title}</h2>
            {subtitle && (
                <p className="mt-1 text-xs text-gray-600 mx-auto leading-relaxed lg:w-2/3">
                    {subtitle}
                </p>
            )}
        </div>
    )
}

export default Section;