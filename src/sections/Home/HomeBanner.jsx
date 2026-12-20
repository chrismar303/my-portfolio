import meImg from '../../assets/images/mee.jpg';

const HomeBanner = () => {
    return (
        <div className="flex flex-col items-center py-8 md:py-4 flex-1 h-full justify-center relative w-full">
            <div className="relative rounded-3xl overflow-hidden">
                <div className="relative rounded-full overflow-hidden bg-gray-200">
                    <img
                        className="w-40 h-40 md:w-64 md:h-64 lg:w-96 lg:h-96 object-cover"
                        src={meImg}
                        alt="Chris Mar"
                    />
                </div>
            </div>
        </div>
    )
}

export default HomeBanner;