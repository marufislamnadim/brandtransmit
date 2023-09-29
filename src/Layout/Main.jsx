import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { Helmet } from "react-helmet-async";

const Main = () => {
    return (
        <div className="w-full bg-white">
            <Helmet>
                <title>Brandtransmit | Home</title>
            </Helmet>
            <Navbar></Navbar>
            <div className=" overflow-hidden ">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Main;
