import { aboutData }  from '../../data';
import Education from './Education';

// {/* TODO consider component rename now that education is here */}
const ImageBanner = () => {
    return (
    <div>
        <div className="flex-1 flex justify-center overflow-hidden lg:rounded-sm">
            <img className="max-h-96 object-cover" src={aboutData.image} alt={aboutData.imageAlt} />
        </div>
        <div className='px-2 lg:px-0'>
            <h3 className="mt-4 text-lg font-semibold text-red-500 lg:mt-2">Education</h3>
            <Education /> 
        </div>
    </div>
    )
}

export default ImageBanner;