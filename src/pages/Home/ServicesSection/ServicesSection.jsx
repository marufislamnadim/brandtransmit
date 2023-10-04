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
                    title={"Get Qualified Buyers"}
                    details={
                        "Drive qualified buyers to your website by publishing on high-traffic news sites. Each publication acts as a landing page to warm up buyers to your brand and offer before clicking through to your site."
                    }
                    picId={6}
                ></InfoCardRev>
                <InfoCardFwd
                    title={"Rank Higher on Google"}
                    details={
                        "Our news stories often rank on the first page of Google for your keywords, driving more traffic to your site. Search engines consider links from these news sites as high authority recommendations, helping to push your search position higher."
                    }
                    picId={7}
                ></InfoCardFwd>
                <InfoCardRev
                    title={"Increase Sales"}
                    details={
                        "Generate more sales by installing our customizable 'As Seen On' trust badge on your website. This badge improves conversion rates by up to 48% by building trust and legitimacy with your visitors."
                    }
                    picId={8}
                ></InfoCardRev>
                <InfoCardFwd
                    title={"Get Social"}
                    details={
                        "Brandtransmit is the only agency that guarantees inclusion on 400+ news. We understand that internet audiences these days throng popular social media websites. This is why we walk that extra mile to ensure your news stories are shared across 15 most popular social media channels, such as Twitter, Facebook, StumbleUpon, Delicious, Tumblr, and more. "
                    }
                    picId={2}
                ></InfoCardFwd>
                <InfoCardRev
                    title={"Get SEEN"}
                    details={
                        "We take adequate care to ensure that the news Releases are included in a wide cross-section of media websites, like leading national news websites, eminent regional news sites, popular local news websites, websites of leading radio stations and TV channels, trade and industry specific news sites, international news websites, online news blogs, and others"
                    }
                    picId={1}
                ></InfoCardRev>
                <InfoCardFwd
                    title={"Get Attention"}
                    details={
                        "Today, the Internet has become an invaluable tool to help every business grab their share of hype. We do not limit ourselves to the Internet. We use every available resource to help our clients reach every corner of their target market through media like Print, Radio, even TV. And we do all this at costs that would be hard to beat!"
                    }
                    picId={3}
                ></InfoCardFwd>
                <InfoCardRev
                    title={"Maximize ROI"}
                    details={
                        "Maximum value for every Public relations (PR) dollar you spend by sending out regular Press Releases through brandtransmit as your partner. Very economical, yet powerful tool accelerates your Brand visibility and discoverability- or in other words more revenues and profits."
                    }
                    picId={4}
                ></InfoCardRev>
            </div>
        </div>
    );
};

export default ServicesSection;
