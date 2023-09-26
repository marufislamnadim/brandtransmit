import ContactUs from "./ContactSection/ContactUs";
import HeroSection from "./HeroSection/HeroSection";
import PricingSection from "./PricingSection/PricingSection";
import ServicesSection from "./ServicesSection/ServicesSection";

const Home = () => {
    return (
        <div className="w-full flex flex-col justify-center items-center gap-y-10 lg:gap-y-16">
            <HeroSection></HeroSection>
            <ServicesSection></ServicesSection>
            <PricingSection></PricingSection>
            <ContactUs></ContactUs>
        </div>
    );
};

export default Home;
