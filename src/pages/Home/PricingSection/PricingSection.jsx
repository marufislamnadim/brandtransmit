import SectionTitle from "../../../components/Title/SectionTitle";
import { HiBadgeCheck } from "react-icons/hi";
import { BsFire } from "react-icons/bs";

const PricingSection = () => {
    return (
        <div id="pricing" className="w-full min-h-screen font-MyFont">
            <SectionTitle title={"Pricing & Packages"}></SectionTitle>
            <div className="my-3 lg:mt-24 lg:mb-16 w-full flex justify-center items-start flex-wrap gap-5 lg:gap-8">
                {/* Elite Pro */}
                <div className="my-5 min-h-[384px] w-80 rounded-md shadow-xl flex flex-col justify-start items-center p-4 transition-all delay-150 border-2 hover:bg-slate-800 hover:text-white hover:transform hover:-translate-y-5 hover:scale-105">
                    <div className="w-full">
                        <h2 className="text-center text-xl lg:text-3xl font-bold">
                            Elite Pro
                        </h2>
                        <h4 className="text-center mt-2">
                            For SEO experts and skilled writers
                        </h4>
                    </div>
                    <div className="divider"></div>
                    <h2 className="flex justify-center items-end gap-2">
                        <span className="text-xl font-semibold text-slate-500">
                            $
                        </span>{" "}
                        <span className="text-4xl font-semibold">499</span>
                        <span className="text-xl font-semibold text-slate-500 capitalize">
                            / full coverage
                        </span>
                    </h2>
                    <div className="divider"></div>
                    <div className="w-full">
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>We will only publish your article</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Publish on FOX, Google, NCN</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Full report with live links</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>As seen on website trust badge</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>400+ publications guaranteed</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>600 words article included</p>
                        </div>
                        <div className="flex justify-start items-center gap-2 min-h-[46px]">
                            {/* <HiBadgeCheck className="text-info"></HiBadgeCheck> */}
                            <p></p>
                        </div>
                        <div className="w-full mt-4">
                            <button className="btn btn-info capitalize w-full text-white">
                                get started
                            </button>
                        </div>
                    </div>
                </div>
                {/* Premium */}
                <div className="my-5 min-h-[384px] w-80 rounded-md shadow-xl flex flex-col justify-start items-center p-4 relative border-2 bg-slate-700 text-white transform scale-110 transition-all delay-150 hover:border-2 hover:bg-slate-800 hover:text-white">
                    <div className="w-3/4 absolute -top-5 left-10 bg-emerald-400 rounded-md text-white font-semibold py-1 ">
                        <h2 className="text-center">Most Popular</h2>
                    </div>
                    <div className="w-full">
                        <h2 className="text-center text-xl lg:text-3xl font-bold flex justify-center items-center">
                            <span>
                                <BsFire className="text-rose-400" />
                            </span>
                            <span className="mx-2">Premium</span>
                            <span>
                                <BsFire className="text-rose-400" />
                            </span>
                        </h2>
                        <h4 className="text-center mt-2">
                            For Influencers, Artists and Creators
                        </h4>
                    </div>
                    <div className="divider"></div>
                    <h2 className="flex justify-center items-end gap-2">
                        <span className="text-xl font-semibold text-slate-500">
                            $
                        </span>{" "}
                        <span className="text-4xl font-semibold">799</span>
                        <span className="text-xl font-semibold text-slate-300 capitalize">
                            / full coverage
                        </span>
                    </h2>
                    <div className="divider"></div>
                    <div className="w-full">
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>We will write & publish your article</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Publish on FOX, Google, NCN</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Full report with live links</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>As seen on website trust badge</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>400+ publications guaranteed</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>800 words article included</p>
                        </div>
                        <div className="w-full mt-4">
                            <button className="btn btn-info capitalize w-full text-white">
                                get started
                            </button>
                        </div>
                    </div>
                </div>
                {/* Platinum Plus */}
                <div className="my-5 min-h-[384px] w-80 rounded-md shadow-xl flex flex-col justify-start items-center p-4 transition-all delay-150 border-2 hover:bg-slate-800 hover:text-white hover:transform hover:-translate-y-5 hover:scale-105">
                    <div className="w-full">
                        <h2 className="text-center text-xl lg:text-3xl font-bold">
                            Platinum Plus
                        </h2>
                        <h4 className="text-center mt-2">
                            For Businesses and eCommerce
                        </h4>
                    </div>
                    <div className="divider"></div>
                    <h2 className="flex justify-center items-end gap-2">
                        <span className="text-xl font-semibold text-slate-500">
                            $
                        </span>{" "}
                        <span className="text-4xl font-semibold">3000</span>
                        <span className="text-xl font-semibold text-slate-500 capitalize">
                            / per month
                        </span>
                    </h2>
                    <div className="divider"></div>
                    <div className="w-full">
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Full PR coverage for one month</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Advance SEO improvements</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Maximum media outlets coverage</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Full report with live links & statistics</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>Google and Bing indexing</p>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <HiBadgeCheck className="text-info"></HiBadgeCheck>
                            <p>500+ publications guaranteed</p>
                        </div>
                        <div className="w-full mt-4">
                            <button className="btn btn-info capitalize w-full text-white">
                                get started
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingSection;
