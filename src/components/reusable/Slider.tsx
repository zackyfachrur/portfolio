import { Navigation, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

type SliderProps = {
    Item?: Array<string>;
    className: string;
};

const Slider = ({ Item, className }: SliderProps) => {
    return (
        <div className={className}>
            <Swiper
                modules={[Navigation, A11y, Autoplay]}
                spaceBetween={0}
                slidesPerView={2}
                loop={true}
                speed={5000}
                breakpoints={{
                    480: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    1024: { slidesPerView: 5 },
                }}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
            >
                {Item?.map((item, index) => (
                    <SwiperSlide
                        key={index}
                        className="flex items-center gap-2 rounded-2xl font-medium text-white drop-shadow-xl"
                    >
                        <i className="ri-circle-fill pr-6 text-xs sm:pr-12 sm:text-sm lg:pr-24" />
                        {item}
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Slider;