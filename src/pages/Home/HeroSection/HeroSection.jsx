import { useRef } from "react";
import "./HeroSection.css";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import photo1 from "../../../assets/hero-1.jpg"
import photo2 from "../../../assets/hero-2.jpg"
import photo3 from "../../../assets/hero-3.jpg"
const HeroSection = () => {
    const progressCircle = useRef(null);
    const progressContent = useRef(null);
    const onAutoplayTimeLeft = (s, time, progress) => {
        progressCircle.current.style.setProperty("--progress", 1 - progress);
        progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
    };
    return (
        <div className="w-full flex justify-center items-center min-h-screen">
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 4900,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                onAutoplayTimeLeft={onAutoplayTimeLeft}
                className="mySwiper w-full min-h-screen"
            >
                <SwiperSlide>
                    <div className="hero min-h-screen bg-base-200 ">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto">
                            <img
                                src={photo1}
                                className="max-w-sm rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className="text-5xl font-bold roller">
                                    Box Office News!
                                </h1>
                                <p className="py-6">
                                    Provident cupiditate voluptatem et in.
                                    Quaerat fugiat ut assumenda excepturi
                                    exercitationem quasi. In deleniti eaque aut
                                    repudiandae et a id nisi.
                                </p>
                                <button className="btn btn-primary">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="hero min-h-screen bg-base-200">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto">
                            <img
                                src={photo2}
                                className="max-w-sm rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className="text-5xl font-bold">
                                    Box Office News!
                                </h1>
                                <p className="py-6">
                                    Provident cupiditate voluptatem et in.
                                    Quaerat fugiat ut assumenda excepturi
                                    exercitationem quasi. In deleniti eaque aut
                                    repudiandae et a id nisi.
                                </p>
                                <button className="btn btn-primary">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="hero min-h-screen bg-base-200">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto">
                            <img
                                src={photo3}
                                className="max-w-sm rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className="text-5xl font-bold">
                                    Box Office News!
                                </h1>
                                <p className="py-6">
                                    Provident cupiditate voluptatem et in.
                                    Quaerat fugiat ut assumenda excepturi
                                    exercitationem quasi. In deleniti eaque aut
                                    repudiandae et a id nisi.
                                </p>
                                <button className="btn btn-primary">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="hero min-h-screen bg-base-200">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto">
                            <img
                                src={photo1}
                                className="max-w-sm rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className="text-5xl font-bold">
                                    Box Office News!
                                </h1>
                                <p className="py-6">
                                    Provident cupiditate voluptatem et in.
                                    Quaerat fugiat ut assumenda excepturi
                                    exercitationem quasi. In deleniti eaque aut
                                    repudiandae et a id nisi.
                                </p>
                                <button className="btn btn-primary">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                <div className="autoplay-progress" slot="container-end">
                    <svg viewBox="0 0 48 48" ref={progressCircle}>
                        <circle cx="24" cy="24" r="20"></circle>
                    </svg>
                    <span ref={progressContent}></span>
                </div>
            </Swiper>
        </div>
    );
};

export default HeroSection;
