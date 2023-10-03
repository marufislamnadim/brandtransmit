import InfoCardFwd from "../../../components/Cards/InfoCardFwd";
import InfoCardRev from "../../../components/Cards/InfoCardRev";
import SectionTitle from "../../../components/Title/SectionTitle";

const ServicesSection = () => {
    return (
        <div className="w-full min-h-screen  flex flex-col justify-center items-center font-MyFont">
            <SectionTitle title={"What You Can Expect ?"}></SectionTitle>
            <div className="w-full lg:w-10/12 flex flex-col gap-12 lg:pt-14 lg:pb-10">
                <InfoCardFwd
                    title={"Get featured on news sites in just 7 days!"}
                    details={
                        "Need more exposure? We've got you covered. Our team of experienced writers can craft the perfect news story to generate interest in your brand. We then publish the story on over 200 news sites to bring you massive exposure and even sales! Start today and be published in just 7 days."
                    }
                    picId={5}
                ></InfoCardFwd>
                <InfoCardRev
                    title={"Get SEEN"}
                    details={
                        "We take adequate care to ensure that the news Releases are included in a wide cross-section of media websites, like leading national news websites, eminent regional news sites, popular local news websites, websites of leading radio stations and TV channels, trade and industry specific news sites, international news websites, online news blogs, and others"
                    }
                    picId={1}
                ></InfoCardRev>
                <InfoCardFwd
                    title={"Get Social"}
                    details={
                        "Brandtransmit Media is the only online Press Release distribution service that guarantees inclusion on 500+ news. We understand that internet audience these days throng popular social media websites. This is why we walk that extra mile to ensure your news stories are shared across 15 most popular social media channels, such as Twitter, Facebook, StumbleUpon, Delicious, Tumblr, and more. "
                    }
                    picId={2}
                ></InfoCardFwd>
                <InfoCardRev
                    title={"Get Attention"}
                    details={
                        "Today, the Internet has become an invaluable tool to help every business grab their share of hype. We do not limit ourselves to the Internet. We use every available resource to help our clients reach every corner of their target market through media like Print, Radio, even TV. And we do all this at costs that would be hard to beat!"
                    }
                    picId={3}
                ></InfoCardRev>
                <InfoCardFwd
                    title={"Maximize ROI"}
                    details={
                        "Maximum value for every Public relations (PR) dollar you spend by sending out regular Press Releases through elheadline.com as your partner. Very economical, yet powerful tool accelerates your Brand visibility and discoverability- or in other words more revenues and profits."
                    }
                    picId={4}
                ></InfoCardFwd>
            </div>
        </div>
    );
};

export default ServicesSection;
