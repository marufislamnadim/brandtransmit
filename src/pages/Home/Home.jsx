import ContactUs from "./ContactSection/ContactUs";
import HeroSection from "./HeroSection/HeroSection";
import NewsLogoSections from "./NewsLogoSections/NewsLogoSections";
import PricingSection from "./PricingSection/PricingSection";
import ReviewSection from "./RivewSection/ReviewSection";
import ServicesSection from "./ServicesSection/ServicesSection";

const Home = () => {
    return (
        <div className="w-full flex flex-col justify-center items-center gap-y-10 lg:gap-y-16">
            <HeroSection></HeroSection>
            <NewsLogoSections></NewsLogoSections>
            <ServicesSection></ServicesSection>
            <PricingSection></PricingSection>
            <ReviewSection></ReviewSection>
            <ContactUs></ContactUs>
        </div>
    );
};

export default Home;
