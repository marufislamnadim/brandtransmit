import { useRef } from "react";
import "./HeroSection.css";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import photo1 from "../../../assets/featured_post/BBC-News.png";
import photo2 from "../../../assets/featured_post/billi.png";
import photo3 from "../../../assets/featured_post/cnn.png";
import photo4 from "../../../assets/featured_post/abc_news.png";
const HeroSection = () => {
    const progressCircle = useRef(null);
    const progressContent = useRef(null);
    const onAutoplayTimeLeft = (s, time, progress) => {
        progressCircle.current.style.setProperty("--progress", 1 - progress);
        progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
    };
    return (
        <div className="w-full flex justify-center items-center min-h-screen font-MyFont">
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
                    <div className="hero min-h-screen bg-white ">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto text-left">
                            <img
                                src={photo4}
                                className="max-w-lg rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    guaranteed publicity on!
                                </h1>
                                <h1 className=" text-2xl md:text-4xl lg:text-5xl text-white font-bold uppercase transition-all delay-150 bg-gradient-to-r from-green-400 to-blue-500  max-w-fit p-2 my-4 rounded-md">
                                    400+ News Sites
                                </h1>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    Build Trust & Credibility With Ease
                                </h1>
                                <p className="py-3 lg:py-6 pr-3 lg:pr-6 text-xl lg:text-2xl text-slate-600">
                                    Publish your story on influential news sites
                                    that your competitors can't reach. With
                                    millions of readers every month, get a
                                    massive boost in exposure, interest, and
                                    credibility.
                                </p>
                                <button className="btn btn-info">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="hero min-h-screen bg-white ">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto text-left">
                            <img
                                src={photo1}
                                className="max-w-lg rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    Get Featured On!
                                </h1>
                                <h1 className=" text-2xl md:text-4xl lg:text-5xl text-white font-bold uppercase transition-all delay-150 bg-gradient-to-r from-green-400 to-blue-500  max-w-fit p-2 my-4 rounded-md">
                                    FOX, Google News
                                </h1>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    400+ News Sites
                                </h1>
                                <p className="py-3 lg:py-6 pr-3 lg:pr-6 text-xl lg:text-2xl text-slate-600">
                                    Just imagine this: Featuring your business
                                    on 400+ top-tier news outlets, including
                                    major players like FOX, Google News, CBC,
                                    Benginga, Digital Journal, and more. With a
                                    combined readership of a staggering 50
                                    million, you can’t even imagine the
                                    potential this unlocks!
                                </p>
                                <button className="btn btn-info">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="hero min-h-screen bg-white ">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto text-left">
                            <img
                                src={photo2}
                                className="max-w-lg rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    guaranteed seen on!
                                </h1>
                                <h1 className=" text-2xl md:text-4xl lg:text-5xl text-white font-bold uppercase transition-all delay-150 bg-gradient-to-r from-green-400 to-blue-500  max-w-fit p-2 my-4 rounded-md">
                                    400+ News Sites
                                </h1>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    Build Trust & Credibility With Ease
                                </h1>
                                <p className="py-3 lg:py-6 pr-3 lg:pr-6 text-xl lg:text-2xl text-slate-600">
                                    Publish your story on influential news sites
                                    that your competitors can't reach. With
                                    millions of readers every month, get a
                                    massive boost in exposure, interest, and
                                    credibility.
                                </p>
                                <button className="btn btn-info">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="hero min-h-screen bg-white ">
                        <div className="hero-content flex-col lg:flex-row-reverse w-10/12 mx-auto text-left">
                            <img
                                src={photo3}
                                className="max-w-lg rounded-lg shadow-2xl"
                            />
                            <div>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    Get Featured On!
                                </h1>
                                <h1 className=" text-2xl md:text-4xl lg:text-5xl text-white font-bold uppercase transition-all delay-150 bg-gradient-to-r from-green-400 to-blue-500  max-w-fit p-2 my-4 rounded-md">
                                    Fox, Google News
                                </h1>
                                <h1 className=" text-xl md:text-2xl lg:text-3xl font-bold capitalize text-slate-500">
                                    400+ News Sites
                                </h1>
                                <p className="py-3 lg:py-6 pr-3 lg:pr-6 text-xl lg:text-2xl text-slate-600">
                                    Just imagine this: Featuring your business
                                    on 400+ top-tier news outlets, including
                                    major players like FOX, Google News, CBC,
                                    Benginga, Digital Journal, and more. With a
                                    combined readership of a staggering 50
                                    million, you can’t even imagine the
                                    potential this unlocks!
                                </p>
                                <button className="btn btn-info">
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
