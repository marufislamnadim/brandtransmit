import logoBrand from "../../assets/logo_custome_for_nav-removebg.png";
import { BsPaypal } from "react-icons/bs";
import { RiVisaFill } from "react-icons/ri";
import { SiJcb } from "react-icons/si";
import {
    FaStripe,
    FaCcAmex,
    FaCcDiscover,
    FaCcMastercard,
    FaGooglePay,
    FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
    return (
        <div>
            <footer className="footer p-10 bg-base-200 text-base-content">
                <aside>
                    <img
                        src={logoBrand}
                        alt="BrandTransmit Logo"
                        className="w-56"
                    />
                    <p className=" max-w-[280px]">
                        Brandtransmit Ltd providing reliable marketing support
                        since 2017.
                    </p>
                    <header className="footer-title">Follow Us</header>
                    <div className="grid grid-flow-col gap-4">
                        <a>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                className="fill-current hover:text-[#00acee]"
                            >
                                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                            </svg>
                        </a>
                        <a>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                className="fill-current hover:text-[#CD201F]"
                            >
                                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                            </svg>
                        </a>

                        <a>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                className="fill-current hover:text-[#1877F2]"
                            >
                                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
                            </svg>
                        </a>
                        <a>
                            <FaLinkedinIn className="fill-current hover:text-[#0072b1] w-6 h-6"></FaLinkedinIn>
                        </a>
                    </div>
                </aside>
                <nav>
                    <header className="footer-title">Services</header>
                    <a className="link link-hover">Branding</a>
                    <a className="link link-hover">Design</a>
                    <a className="link link-hover">Marketing</a>
                    <a className="link link-hover">Advertisement</a>
                </nav>
                <nav>
                    <header className="footer-title">Information</header>
                    <a className="link link-hover">About us</a>
                    <a className="link link-hover">Contact</a>
                    <a className="link link-hover">Jobs</a>
                    <a className="link link-hover">Press kit</a>
                </nav>
                <nav>
                    <header className="footer-title">Policies</header>
                    <a className="link link-hover">Terms of use</a>
                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Cookie policy</a>
                </nav>
                <nav>
                    <header className="footer-title">Newsletter</header>
                    <form>
                        <fieldset className="form-control w-72 md:w-80">
                            {/* <label className="label">
                                <span className="label-text">
                                    Enter your email address
                                </span>
                            </label> */}
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="username@site.com"
                                    className="input input-bordered w-11/12 md:w-full pr-4 md:pr-16"
                                    required
                                />
                                <button className="btn btn-info absolute top-0 right-1 md:right-0 rounded-l-none text-white">
                                    Subscribe
                                </button>
                            </div>
                        </fieldset>
                    </form>
                    <header className="footer-title mt-2">We Accept</header>
                    <div className="grid grid-flow-col gap-4">
                        <BsPaypal className="text-2xl md:text-4xl text-sky-600"></BsPaypal>
                        <RiVisaFill className="text-2xl md:text-4xl text-blue-700"></RiVisaFill>
                        <SiJcb className="text-2xl md:text-4xl "></SiJcb>
                        <FaStripe className="text-2xl md:text-4xl text-[#6B71E3]"></FaStripe>
                        <FaCcAmex className="text-2xl md:text-4xl text-[#016FD0]"></FaCcAmex>
                        <FaCcDiscover className="text-2xl md:text-4xl"></FaCcDiscover>
                        <FaGooglePay className="text-2xl md:text-4xl"></FaGooglePay>
                        <FaCcMastercard className="text-2xl md:text-4xl"></FaCcMastercard>
                    </div>
                </nav>
            </footer>
            <footer className="footer footer-center p-4 bg-base-300 text-base-content">
                <aside className="flex justify-around items-center gap-x-2">
                    <p>
                        Copyright © 2023 - All right reserved by Brandtransmit
                        Ltd.
                    </p>
                    <p>
                        Powered By{" "}
                        <span className=" italic">CodeCraft Studio</span>
                    </p>
                </aside>
            </footer>
        </div>
    );
};

export default Footer;
