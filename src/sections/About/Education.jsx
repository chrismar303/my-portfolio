import { aboutData }  from '../../data';

const Education = () => {
    return (
        <ul>
            {aboutData.education?.map((item, index) => (
                <li key={index}><EducationItem title={item.title} subtitle={item.subtitle} date={item.date} icon={item.icon} /></li>
            ))}
        </ul>
    )
}

function EducationItem({ title, subtitle, date, icon }) {
    return (
        <div className="flex bg-gray-50 shadow p-4 mt-2">
            {/* left: main info */}
            <div className="flex flex-1 flex-col">
                <h4 className="font-semibold">{title}</h4>
                <p className="font-light text-gray-600">{subtitle}</p>
                {date && (
                    <p className="text-xs text-gray-500 mt-1">{date}</p>
                )}
            </div>
            {/* right: extra data */}
            <div className="flex items-center justify-center w-16">
                <span className="text-lg text-red-500">{icon}</span>
            </div>
        </div>
    )

} 

export default Education;