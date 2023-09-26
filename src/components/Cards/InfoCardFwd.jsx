import photo1 from "../../assets/announce.jpg";
import photo2 from "../../assets/announce-2.jpg";
import photo3 from "../../assets/announce-3.jpg";
import photo4 from "../../assets/roi-1.png";
const InfoCardFwd = ({ title, details, picId }) => {
    let photoUrl = picId == 1 ? photo1 : picId == 2 ? photo2 :  picId == 3 ? photo3 :  picId == 4 ? photo4 : "";
    return (
        <div className="my-5">
            <div className="hero min-h-fit">
                <div className="hero-content flex-col lg:flex-row lg:gap-x-16">
                    <img
                        src={photoUrl}
                        className="w-[340px] md:w-96 lg:w-2/5 rounded-lg shadow-2xl"
                    />
                    <div>
                        <h1 className="text-2xl lg:text-5xl font-bold">
                            {title || "Box Office News !"}
                        </h1>
                        <h1 className="text-lg lg:text-2xl font-bold mt-4">
                            {title || "Box Office News !"}
                        </h1>
                        <p className="py-6">
                            {details || (
                                <span>
                                    Provident cupiditate voluptatem et in.
                                    Quaerat fugiat ut assumenda excepturi
                                    exercitationem quasi. In deleniti eaque aut
                                    repudiandae et a id nisi.
                                </span>
                            )}
                        </p>
                        <button className="btn btn-info text-white">
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InfoCardFwd;
