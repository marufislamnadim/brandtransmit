// import { Helmet } from "react-helmet-async";
import error_anim from "../../assets/error_anim.gif";
import { Link } from "react-router-dom";

const ErrorPage = () => {
    return (
        <div className="mx-auto text-center">
            {/* <Helmet>
                <title>Brandtransmit | 404</title>
            </Helmet> */}
            <img src={error_anim} alt="" className="mx-auto w-4/12" />
            <p>Page Not Found Or Invalid Page</p>
            <br />
            <Link to="/" className="btn btn-outline btn-info">
                Back to Home
            </Link>
        </div>
    );
};

export default ErrorPage;
