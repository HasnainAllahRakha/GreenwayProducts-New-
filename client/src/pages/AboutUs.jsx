import React from "react";
import AboutCard from "../components/AboutPage/AboutCard";
import AboutContent from "../components/AboutPage/AboutContent"
import AboutTop from "../components/AboutPage/AboutTop";
import AboutCustomers from "../components/AboutPage/AboutCustomers";

const AboutUs = () => {
	return (
		<>
		<AboutTop/>
		<AboutContent/>
		<AboutCard/>
		<AboutCustomers/>
		</>
	)
};

export default AboutUs;
