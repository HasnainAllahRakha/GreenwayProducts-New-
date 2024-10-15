import React from "react";
import AboutCard from "../components/AboutPage/AboutCard";
import TopContent from "../components/ReuseableComponents/TopContent";
import machine from "../assets/machine.png";
import AboutCustomers from "../components/AboutPage/AboutCustomers";
import Content from "../components/ReuseableComponents/Content";
import { aboutUs } from "../staticText";
import factory1 from "../assets/factory1.png";
import factory2 from "../assets/factory2.png";

const AboutUs = () => {
  return (
    <>
      <TopContent
        backgroundImage={machine}
        headingText="ABOUT US"
        breadcrumbText="Home/About Us"
      />
      <Content items={aboutUs} image1={factory1} image2={factory2} />
      <AboutCard />
      <AboutCustomers />
    </>
  );
};

export default AboutUs;
