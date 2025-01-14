import React from "react";
import TopContent from "../../Component/User/Common/TopContent";
import Exhibitionbg from "/User/Blog/BlogBG.png";
import TextSection from "../../Component/User/Exhibition/TextSection";
import EventsSection from "../../Component/User/Exhibition/EventsSection";

const Exhibition = () => {
  return (
    <>
      <TopContent
        headingText={"EXHIBITION"}
        breadcrumbText={"/Exhibition"}
        backgroundImage={Exhibitionbg}
      />
      <TextSection />
      <EventsSection />
    </>
  );
};

export default Exhibition;
