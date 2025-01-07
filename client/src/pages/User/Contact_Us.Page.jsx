import React from "react";
import ContactLocation from "../components/ContactUsPage/ContactLocation";
import ContactForm from "../components/ReuseableComponents/ContactForm";
import TopContent from "../../components/ReuseableComponents/TopContent";
import MobilePhone from "../assets/MobilePhone.png";
import Content from "../../components/ReuseableComponents/Content";
import factory3 from "../assets/factory3.JPG";
import { contactUs } from "../../staticText";

const ContactUs = () => {
  return (
    <>
      <TopContent
        backgroundImage={MobilePhone}
        headingText="CONTACT US"
        breadcrumbText="/ContactUs"
      />
      <Content items={contactUs} image1={factory3} />
      <ContactForm />
      <ContactLocation />
    </>
  );
};
export default ContactUs;
