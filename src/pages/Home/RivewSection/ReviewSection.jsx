import "./ReviewSection.css";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";
import SectionTitle from "../../../components/Title/SectionTitle";

import user1 from "../../../assets/users/pexels-Joseph-Fernandes.jpg";
import user2 from "../../../assets/users/pexels-christina-morillo.jpg";
import user3 from "../../../assets/users/pexels-mikhail-nilov.jpg";
import user4 from "../../../assets/users/pexels-antoni-shkraba.jpg";
const ReviewSection = () => {
    return (
        <div className="w-full min-h-screen flex flex-col justify-center items-center font-MyFont">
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
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg ">
                                <div className="w-36 h-36 rounded-full bg-base-200 overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 rounded-full p-1 bg-slate-200"
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            The article writing and publishing
                                            service from Brandtransmit is
                                            top-notch. They consistently deliver
                                            high-quality, well-researched
                                            articles that have helped establish
                                            us as an authority in our industry.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Joseph Fernandes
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
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg ">
                                <div className="w-36 h-36 rounded-full bg-base-200 overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user2}
                                        alt=""
                                        className="w-32 h-32 rounded-full p-1 bg-slate-200"
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Working with Brandtransmit has been
                                            a breeze. Their team is responsive,
                                            professional, and truly understands
                                            our brand's needs. They've made
                                            managing our social media a
                                            stress-free experience.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Christina Morillo
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>Chief Operation Officer, </span>
                                        <span> Story Scroll Studios</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg ">
                                <div className="w-36 h-36 rounded-full bg-base-200 overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user3}
                                        alt=""
                                        className="w-32 h-32 rounded-full p-1 bg-slate-200"
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Brandtransmit's dedication to our
                                            success is evident in the results
                                            they've achieved. Their
                                            comprehensive approach and their
                                            exceptional writing skills, has had
                                            a positive impact on our brand's
                                            visibility and reputation.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Mikhail Schurle
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>Co Founder & Director, </span>
                                        <span> MetaFusion Marketing</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg ">
                                <div className="w-36 h-36 rounded-full bg-base-200 overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user4}
                                        alt=""
                                        className="w-32 h-32 rounded-full p-1 bg-slate-200"
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            Brandtransmit has been a
                                            game-changer for our social media
                                            presence. Their strategic approach
                                            and creative content have
                                            significantly boosted our online
                                            engagement. Highly recommended!
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Antoni Shkraba
                                        </span>
                                    </h2>
                                    <h2>
                                        <span>Editor, </span>
                                        <span> Netro News</span>
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-80 lg:w-[500px]  my-4 lg:mt-7 lg:mb-8 ">
                            <div className="w-full flex justify-center items-center flex-col p-2 bg-base-300 rounded-lg shadow-lg ">
                                <div className="w-36 h-36 rounded-full bg-base-200 overflow-hidden flex justify-center items-center">
                                    <img
                                        src={user1}
                                        alt=""
                                        className="w-32 h-32 rounded-full p-1 bg-slate-200"
                                    />
                                </div>
                                <h2>
                                    <span>
                                        <q>
                                            The article writing and publishing
                                            service from Brandtransmit is
                                            top-notch. They consistently deliver
                                            high-quality, well-researched
                                            articles that have helped establish
                                            us as an authority in our industry.
                                        </q>
                                    </span>
                                </h2>
                                <div className="flex flex-col justify-center items-center my-2">
                                    <h2>
                                        <span className="text-2xl font-semibold italic">
                                            {" "}
                                            Joseph Fernandes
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
