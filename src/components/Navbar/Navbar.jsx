import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import logoNav from "../../assets/logo_custome_for_nav-removebg.png";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="bg-transparent backdrop-blur-md text-slate-700 p-4 sticky top-0 shadow-lg rounded-ee-md z-50">
            <div className="flex justify-between items-center">
                <div className="flex items-center">
                    {/* Brand Logo */}
                    <img
                        src={logoNav}
                        alt="BrandTransmit"
                        className="w-44 mr-2"
                    />
                    {/* <span className="text-lg font-semibold">BrandTransmit</span> */}
                </div>

                {/* Large Device Menu */}
                <div className="hidden md:flex space-x-4">
                    {/* Menu Items */}
                    <ul className="flex items-center space-x-4 font-semibold ">
                        <li>
                            <Link to="home" spy={true} smooth={true}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="home" spy={true} smooth={true}>
                                Portfolio
                            </Link>
                        </li>
                        <li>
                            <Link to="home" spy={true} smooth={true}>
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link to="home" spy={true} smooth={true}>
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="home" spy={true} smooth={true}>
                                Contact
                            </Link>
                        </li>
                        {/* Add more menu items */}
                    </ul>

                    {/* Get Appointment Button */}
                    <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
                        Get Appointment
                    </button>
                </div>

                {/* Hamburger Menu Icon */}
                <div className="md:hidden">
                    <button onClick={toggleMenu}>
                        {isMenuOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16m-7 6h7"
                                />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Responsive Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-2 md:hidden"
                    >
                        {/* Menu Items */}
                        <ul>
                            <li>
                                <Link
                                    to="home"
                                    spy={true}
                                    smooth={true}
                                    onClick={toggleMenu}
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="home"
                                    spy={true}
                                    smooth={true}
                                    onClick={toggleMenu}
                                >
                                    Portfolio
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="home"
                                    spy={true}
                                    smooth={true}
                                    onClick={toggleMenu}
                                >
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="home"
                                    spy={true}
                                    smooth={true}
                                    onClick={toggleMenu}
                                >
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="home"
                                    spy={true}
                                    smooth={true}
                                    onClick={toggleMenu}
                                >
                                    Contact
                                </Link>
                            </li>
                            {/* Add more menu items */}
                        </ul>

                        {/* Get Appointment Button */}
                        <div className="mt-4">
                            <Link className="btn btn-outline btn-info">
                                Get Appointment
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
