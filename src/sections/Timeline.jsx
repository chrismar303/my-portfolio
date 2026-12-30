import { Link } from "react-scroll";
import { timelineData } from '../data';

const Timeline = () => {
    return (
        <section id="timeline" className="bg-gray-50 px-6 py-12">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl font-semibold text-center text-gray-900 mb-8 lg:mb-4">
                    My Journey
                </h2>

                <ol className="flex flex-col lg:grid lg:grid-cols-4">
                    {timelineData.map((milestone, index) => (
                        <TimelineItem
                            key={milestone.id}
                            milestone={milestone}
                            alternate={index % 2 !== 0}
                        />
                    ))}
                </ol>
            </div>
        </section>
    )
}

function TimelineItem({ milestone, alternate }) {
    return (
        <li className="group relative flex items-start gap-5 pb-10 last:pb-0
            lg:grid lg:grid-cols-1 lg:grid-rows-[9rem_4rem_9rem]
            lg:gap-0 lg:items-center lg:justify-items-center lg:pb-0">

            {/* Connecting line */}
            <span
                className="absolute left-3 top-3 -translate-x-1/2 w-0.5 h-full bg-gray-200 group-last:hidden
                    lg:left-1/2 lg:top-44 lg:translate-x-0 lg:-translate-y-1/2 lg:w-full lg:h-0.5"
                aria-hidden="true"
            />

            {/* Desktop milestone connector */}
            <span
                className={`hidden lg:block absolute left-1/2 -translate-x-1/2 w-0.5 h-8 bg-red-500
                    ${alternate ? 'top-44' : 'top-36'}`}
                aria-hidden="true"
            />

            {/* Marker */}
            <span
                className={`relative z-10 w-6 h-6 rounded-full border-4 border-red-500 shrink-0
                    lg:row-start-2 lg:col-start-1
                    ${milestone.current
                        ? 'bg-red-500 ring-4 ring-red-100'
                        : 'bg-white'}`}
                aria-hidden="true"
            />

            {/* Milestone content */}
            <div className={`min-w-0 lg:text-center lg:px-3 lg:col-start-1
                ${alternate
                    ? 'lg:row-start-3 lg:self-start lg:pt-2'
                    : 'lg:row-start-1 lg:self-end lg:pb-2'}`}>

                <p className="font-semibold text-red-600">
                    {milestone.date}
                </p>

                <h3 className="mt-2 font-semibold text-gray-800">
                    {milestone.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {milestone.scrollTo ? (
                    <Link
                        href={`#${milestone.scrollTo}`}
                        to={milestone.scrollTo}
                        smooth={true}
                        offset={-80}
                        duration={1250}
                        className="cursor-pointer underline underline-offset-4
                            hover:text-red-500 transition-colors"
                    >
                        {milestone.subtitle}
                    </Link>
                  ) : (
                      milestone.subtitle
                  )}
              </p>
            </div>

        </li>
    )
}

export default Timeline;