import React from "react";
import HeroSection from "./HeroSection";
import AboutExpo from "./AboutExpo";
import Exhibitors from "./Exhibitors";
import Visitors from "./Visitors";
import Schedule from "./Schedule";
import Venue from "./Venue";
import SolarGuide from "./SolarGuide";
import Contact from "./Contact";

function Home() {
  return (
    <div>
      <HeroSection />
      <AboutExpo />
      <Venue />
      <Exhibitors />
      <Visitors />
      {/* <Schedule /> */}
      <SolarGuide />
      <Contact />
    </div>
  );
}

export default Home;
