import photo1 from "../../assets/featured_post/seen.png";
import photo2 from "../../assets/featured_post/social.png";
import photo3 from "../../assets/featured_post/success.jpeg";
import photo4 from "../../assets/roi-1.png";
const InfoCardRev = ({ title, subTitle, details, picId }) => {
    let photoUrl =
        picId == 1 ? photo1 : picId == 2 ? photo2 : picId == 3 ? photo3 : picId == 4 ? photo4 : "";
    return (
        <div className="my-5">
            <div className="hero min-h-fit">
                <div className="hero-content flex-col lg:flex-row-reverse lg:gap-x-16">
                    <img
                        src={photoUrl}
                        className="w-[340px] md:w-96 lg:w-2/5 rounded-lg shadow-2xl"
                    />
                    <div>
                        <h1 className="text-2xl lg:text-4xl font-semibold">
                            {title || "Box Office News !"}
                        </h1>
                        <p className="py-6 text-base lg:text-lg">
                            {details || (
                                <span>
                                    Provident cupiditate voluptatem et in.
                                    Quaerat fugiat ut assumenda excepturi
                                    exercitationem quasi. In deleniti eaque aut
                                    repudiandae et a id nisi.
                                </span>
                            )}
                        </p>
                        <a href="#pricing" className="btn btn-info text-white">
                            Get Started
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InfoCardRev;
