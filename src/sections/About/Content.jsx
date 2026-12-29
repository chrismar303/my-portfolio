import { aboutData } from '../../data';

const Content = () => {
    return (
        <div>
            <h3 className="text-2xl font-bold
                text-gray-900 sm:text-3xl">
                Hi, I'm Chrismar<span className="text-red-600">.</span>
            </h3>

            <div className="mt-5 space-y-4 leading-relaxed
                text-gray-600">
                {aboutData.body.map(paragraph => (
                    <p key={paragraph}>
                        {paragraph}
                    </p>
                ))}
            </div>
        </div>
    )
}

export default Content;