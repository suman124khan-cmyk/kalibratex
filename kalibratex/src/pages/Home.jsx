import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar          from "../components/Navbar/Navbar";
import Hero            from "../components/Hero/Hero";
import Services         from"../components/Services/Services";
import PortfolioPreview from "../components/PortfolioPreview/PortfolioPreview";
import AboutSection    from "../components/AboutSection/AboutSection";
import CTA             from "../components/CTA/CTA";
import Footer          from "../components/Footer/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  /* Smooth section reveal for .gradient-text & .chip globally */
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <PortfolioPreview />
      <AboutSection />
      <CTA />
      <Footer />
    </>
  );
}
