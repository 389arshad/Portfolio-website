import { useRef } from "react";
import FifthSection from "./FifthSection";
import FooterSection from "./FooterSection";
import HeroSection from "./HeroSection";
import HomeSecondSection from "./HomeSecondSection";
import HomeThirdSection from "./HomeThirdSection";
import SeventhSection from "./SeventhSection";
import SixthSection from "./SixthSection";

const Home = function () {
  const aboutRef = useRef({});

  return (
    <>
      <HeroSection aboutRefAtr={aboutRef} />
      <HomeSecondSection />
      <HomeThirdSection />
      <FifthSection aboutRefAtr={aboutRef} />
      <SixthSection />
      <SeventhSection />
      <FooterSection />
    </>
  );
};

export default Home;
