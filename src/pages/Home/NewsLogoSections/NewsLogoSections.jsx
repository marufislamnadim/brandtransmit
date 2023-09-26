import bbc from "../../../assets/news_logo/bbc.png";
import fox from "../../../assets/news_logo/foxnews.png";
import nbc from "../../../assets/news_logo/nbc.png";
import usatoday from "../../../assets/news_logo/usatoday.png";
import Marquee from "react-fast-marquee";
// import "./NewsLogoSections.css"
const NewsLogoSections = () => {
    return (
        <div className="w-full bg-base-100 py-5">
            <Marquee pauseOnHover="true" gradient gradientWidth={"150px"}>
                <img src={bbc} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img src={fox} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img src={nbc} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img
                    src={usatoday}
                    alt="bbc"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img src={bbc} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img src={fox} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img src={nbc} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img
                    src={usatoday}
                    alt="bbc"
                    className="w-32 h-32 news-logo mx-5"
                />
                <img src={bbc} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img src={fox} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img src={nbc} alt="bbc" className="w-32 h-32 news-logo mx-5" />
                <img
                    src={usatoday}
                    alt="bbc"
                    className="w-32 h-32 news-logo mx-5"
                />
            </Marquee>
        </div>
    );
};

export default NewsLogoSections;
