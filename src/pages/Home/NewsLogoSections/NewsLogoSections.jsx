import bbc from "../../../assets/news_logo/bbc.png";
import fox from "../../../assets/news_logo/foxnews.png";
import nbc from "../../../assets/news_logo/nbc.png";
import usatoday from "../../../assets/news_logo/usatoday.png";
import economist from "../../../assets/news_logo/economist.png";
import forbes from "../../../assets/news_logo/Forbes.png";
import reuture from "../../../assets/news_logo/reuters.png";
import guardian from "../../../assets/news_logo/The-Guardian.png";
import wallstreet from "../../../assets/news_logo/the-wall-street.png";
import dailymail from "../../../assets/news_logo/daily_mail.jpeg";
import cnn from "../../../assets/news_logo/cnn.jpg";
import msn from "../../../assets/news_logo/msn.jpg";
import Marquee from "react-fast-marquee";
// import "./NewsLogoSections.css"
const NewsLogoSections = () => {
    return (
        <div className="w-full bg-base-100 py-5">
            <Marquee pauseOnHover="true" gradient gradientWidth={"150px"}>
                <img src={bbc} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img
                    src={fox}
                    alt="foxnews"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img src={nbc} alt="nbc" className="w-32 h-32 news-logo mx-5" />
                <img
                    src={usatoday}
                    alt="usatoday"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img
                    src={economist}
                    alt="economist"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img
                    src={forbes}
                    alt="forbes"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img
                    src={reuture}
                    alt="reuture"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img
                    src={guardian}
                    alt="guardian"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img
                    src={wallstreet}
                    alt="wallstreet"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img src={cnn} alt="cnn" className="w-32 h-32 news-logo mx-5" />
                <img
                    src={dailymail}
                    alt="dailymail"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img src={msn} alt="msn" className="w-32 h-32 news-logo mx-5" />
            </Marquee>
        </div>
    );
};

export default NewsLogoSections;
