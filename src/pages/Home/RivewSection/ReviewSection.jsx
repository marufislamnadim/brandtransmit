import "./ReviewSection.css";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";
import SectionTitle from "../../../components/Title/SectionTitle";

import user1 from "../../../assets/news_logo/user-1.png";
const ReviewSection = () => {
    return (
        <div className="w-full min-h-screen flex flex-col justify-center items-center">
            <SectionTitle title={"Happy Clients"}></SectionTitle>
            <div className="w-full mt-16">
                <Swiper
                    slidesPerView={1}
                    spaceBetween={10}
                    pagination={{
                        clickable: true,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 40,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 50,
                        },
                    }}
                    modules={[Pagination]}
                    className="mySwiper"
                >
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg">
                                <div className="w-36 h-36 rounded-full bg-base-200 p-[2px] overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 "
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Lorem ipsum dolor sit amet
                                            consectetur adipisicing elit.
                                            Mollitia aliquam neque fuga impedit,
                                            quibusdam, quisquam corporis
                                            inventore iusto nam voluptatum
                                            repellendus animi.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Jhon Doe
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>CEO, </span>
                                        <span> Tesmo JTX</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg">
                                <div className="w-36 h-36 rounded-full bg-base-200 p-[2px] overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 "
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Lorem ipsum dolor sit amet
                                            consectetur adipisicing elit.
                                            Mollitia aliquam neque fuga impedit,
                                            quibusdam, quisquam corporis
                                            inventore iusto nam voluptatum
                                            repellendus animi.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Jhon Doe
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>CEO, </span>
                                        <span> Tesmo JTX</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg">
                                <div className="w-36 h-36 rounded-full bg-base-200 p-[2px] overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 "
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Lorem ipsum dolor sit amet
                                            consectetur adipisicing elit.
                                            Mollitia aliquam neque fuga impedit,
                                            quibusdam, quisquam corporis
                                            inventore iusto nam voluptatum
                                            repellendus animi.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Jhon Doe
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>CEO, </span>
                                        <span> Tesmo JTX</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg">
                                <div className="w-36 h-36 rounded-full bg-base-200 p-[2px] overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 "
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Lorem ipsum dolor sit amet
                                            consectetur adipisicing elit.
                                            Mollitia aliquam neque fuga impedit,
                                            quibusdam, quisquam corporis
                                            inventore iusto nam voluptatum
                                            repellendus animi.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Jhon Doe
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>CEO, </span>
                                        <span> Tesmo JTX</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg">
                                <div className="w-36 h-36 rounded-full bg-base-200 p-[2px] overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 "
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Lorem ipsum dolor sit amet
                                            consectetur adipisicing elit.
                                            Mollitia aliquam neque fuga impedit,
                                            quibusdam, quisquam corporis
                                            inventore iusto nam voluptatum
                                            repellendus animi.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Jhon Doe
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>CEO, </span>
                                        <span> Tesmo JTX</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg">
                                <div className="w-36 h-36 rounded-full bg-base-200 p-[2px] overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 "
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Lorem ipsum dolor sit amet
                                            consectetur adipisicing elit.
                                            Mollitia aliquam neque fuga impedit,
                                            quibusdam, quisquam corporis
                                            inventore iusto nam voluptatum
                                            repellendus animi.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Jhon Doe
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>CEO, </span>
                                        <span> Tesmo JTX</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    );
};

export default ReviewSection;
