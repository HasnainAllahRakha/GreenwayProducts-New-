import React from "react";

//Common  Components
import TopContent from "../../Component/User/Common/TopContent";
import RightContent from "../../Component/User/Contact_Us/RightContent.common";
import ContactForm from "../../Component/User/Common/ContactForm";

//Exclusive Components 
import ContactLocation from "../../Component/User/Contact_Us/ContactLocation";

//Text
import { contactUs } from "../../staticText";

//Images
import MobilePhone from "/User/Contact_Us/MobilePhone.png";
import factory3 from "/User/Contact_Us/factory3.JPG";

const ContactUs = () => {
  return (
    <>
      <TopContent
        backgroundImage={MobilePhone}
        headingText="CONTACT US"
        breadcrumbText="/ContactUs"
      />
      <RightContent items={contactUs} image1={factory3} />
      <ContactForm />
      <ContactLocation />
    </>
  );
};
export default ContactUs;
