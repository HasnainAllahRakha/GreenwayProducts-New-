import React from "react";

//Common  Components
import TopContent from "../../Component/User/Common/TopContent";
import LeftContent from "../../Component/User/Common/LeftContent.common";
import RightContent from "../../Component/User/Common/RightContent.common";

//Exclusive Components 
import AboutCard from "../../Component/User/About/AboutCard";
import AboutCustomers from "../../Component/User/About/AboutCustomers";

//Text
import { aboutUs } from "../../staticText";

//Images
import machine from "/User/About/machine.png";
import factory1 from "/User/About/factory1.JPG";
import Hero2 from "/User/Common/Hero2.png";

const AboutUs = () => {
	return (
		<>
			<TopContent
				backgroundImage={machine}
				headingText="ABOUT US"
				breadcrumbText="/AboutUs"
			/>
			<RightContent items={aboutUs} image1={factory1} />
			<LeftContent items={aboutUs} image2={Hero2} />
			<AboutCard />
			<AboutCustomers />
		</>
	);
};

export default AboutUs;
