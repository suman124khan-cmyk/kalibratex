import Navbar           from "../components/Navbar/Navbar";
import Hero             from "../components/Hero/Hero";
import Services         from "../components/Services/Services";
import PortfolioPreview from "../components/PortfolioPreview/PortfolioPreview";
import Pricing          from "../components/Pricing/Pricing";
import AboutSection     from "../components/AboutSection/AboutSection";
import CTA              from "../components/CTA/CTA";
import Footer           from "../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <PortfolioPreview />
      <Pricing />
      <AboutSection />
      <CTA />
      <Footer />
    </>
  );
}
