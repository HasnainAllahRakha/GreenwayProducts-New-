import React from "react";

import TopContent from "../../Component/User/Common/TopContent";


// import AboutCard from "../components/AboutPage/AboutCard";

// import AboutCustomers from "../components/AboutPage/AboutCustomers";
// import Content from "../../components/ReuseableComponents/Content";
// import { aboutUs } from "../../staticText";

//Images
// import machine from "../assets/machine.png";
// import factory1 from "../assets/factory1.JPG";
// import factory2 from "../assets/factory2.png";
// import Hero2 from "../assets/Hero2.png";

const AboutUs = () => {
	return (
		<>
			<TopContent
				backgroundImage={machine}
				headingText="ABOUT US"
				breadcrumbText="/AboutUs"
			/>
			{/* <Content items={aboutUs} image1={factory1} image2={Hero2} />
			<AboutCard />
			<AboutCustomers /> */}
		</>
	);
};

export default AboutUs;
