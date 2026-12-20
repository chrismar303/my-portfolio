import { aboutData }  from '../../data';
import Education from './Education';

const ImageBanner = () => {
    return (
    <div>
        <div className="flex-1 flex justify-center overflow-hidden lg:rounded-sm">
            <img className="max-h-96 object-cover" src={aboutData.image} alt={aboutData.imageAlt} />
        </div>
        <div>
            <h3 className="mt-4 text-lg font-semibold text-red-500 lg:mt-2">Education</h3>
            <Education />
        </div>
    </div>
    )
}

export default ImageBanner;