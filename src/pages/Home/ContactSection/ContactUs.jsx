import { FaWhatsappSquare } from "react-icons/fa";
// import { FaPhoneSquareAlt } from "react-icons/fa";
import { GrMapLocation } from "react-icons/gr";
import { MdEmail } from "react-icons/md";
import SectionTitle from "../../../components/Title/SectionTitle";
import { Link } from "react-router-dom";

const ContactUs = () => {
    return (
        <div id="contact" className="mx-auto font-MyFont">
            <SectionTitle title={"Get Connected"}></SectionTitle>
            <div className="flex justify-evenly items-center flex-wrap-reverse mt-5 mb-10 gap-10">
                {/* Address */}
                <div className="flex flex-col items-start justify-center ">
                    <h2 className="font-bold ml-14 my-5 tracking-widest text-2xl underline underline-offset-8 text-center">
                        Find Us
                    </h2>
                    <div className="flex justify-center items-center gap-2 my-2">
                        <MdEmail className="text-xl"></MdEmail>
                        <p>info@brandtransmit.com</p>
                    </div>
                    {/* <div className="flex justify-center items-center gap-2 my-2">
                            <FaPhoneSquareAlt className="text-xl"></FaPhoneSquareAlt>
                            <p>+8801581606075</p>
                        </div> */}
                    {/* <div className="flex justify-center items-center gap-2 my-2 ">
                        <FaWhatsappSquare className="text-xl"></FaWhatsappSquare>
                        <p>+123 456 789</p>
                    </div> */}
                    <div className="flex justify-center items-center gap-2 my-2 ">
                        <GrMapLocation className="text-xl"></GrMapLocation>
                        <div className="">
                            <p>Floor-51, Block A-6, 30 Hudson Yards</p>
                            <p>NY 10001, USA</p>
                            {/* <p>Bangladesh</p> */}
                        </div>
                    </div>
                    <p className="my-4 btn btn-info btn-outline capitalize">
                        Make a Call
                    </p>
                </div>

                {/* Write Us */}
                <div className="">
                    <div className="flex flex-col items-center justify-center gap-y-5">
                        <h2 className="font-bold my-5 tracking-widest text-2xl underline underline-offset-8">
                            Write Us
                        </h2>
                        <form className="w-80 md:w-96 lg:w-[400px] h-80 lg:h-[400px] rounded-md shadow-lg m-0 bg-base-100 flex flex-col justify-center items-start">
                            <div className="px-8 w-full lg:mb-2">
                                <label className="">Name</label>
                                <br />
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    name="name"
                                    id=""
                                    className="border-2 border-gray-400 h-10 w-full rounded-md my-2 bg-gray-100 pl-4"
                                />
                            </div>
                            <div className="px-8 w-full lg:mb-2">
                                <label className="">Email</label>
                                <br />
                                <input
                                    type="email"
                                    placeholder="xyz@mail.com"
                                    name="email"
                                    id=""
                                    className="border-2 border-gray-400 h-10 w-full rounded-md my-2 bg-gray-100 pl-4"
                                />
                            </div>
                            <div className="px-8 w-full lg:mb-4">
                                <label className="">Message</label>
                                <br />
                                <input
                                    type="text"
                                    placeholder="Write Here ..."
                                    name="message"
                                    id=""
                                    className="border-2 border-gray-400 h-10 lg:h-16 w-full rounded-md my-2 bg-gray-100 pl-4"
                                />
                            </div>
                            <div className="px-8 w-full mt-2 lg:mt-2">
                                <button className="btn btn-outline btn-info hover:bg-[#1da1f2] w-full">
                                    Send
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* office hours */}
                <div className="">
                    <h2 className="font-bold my-5 tracking-widest text-2xl underline underline-offset-8 text-center">
                        Office Hours
                    </h2>
                    <p>Monday : 09:00 am - 05:00 pm</p>
                    <p>Tuesday : 09:00 am - 05:00 pm</p>
                    <p>Wednesday : 09:00 am - 05:00 pm</p>
                    <p>Thursday : 09:00 am - 05:00 pm</p>
                    <p>Friday : 09:00 am - 05:00 pm</p>
                    <p>Saturday : 09:00 am - 01:00 pm</p>
                    <Link  to={"https://calendly.com/appointment-brandtransmit/30min"} target="_blank"  className="my-4 btn btn-info btn-outline capitalize">
                        Book An Appointment
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
