import React, { useState, useEffect } from "react";

import Hero from "../../Component/User/Home/Hero"
import Category from "../../Component/User/Common/Category"
// import Showcase from "../../Component/User/Home/Showcase";
;
// import PremiumCollection from "../../components/Common/User/PremiumCollection";
// import ContactForm from "../../components/Common/User/ContactForm";
// import Catalog from "../../components/Common/User/Catalog";

const Home = () => {
  const [showSplash, setShowSplash] = useState(false);
  const [splashClass, setSplashClass] = useState("splash-hidden");

  useEffect(() => {
    // Check if the splash screen has been shown
    const splashShown = sessionStorage.getItem("splashShown");

    if (!splashShown) {
      setShowSplash(true);
      setSplashClass("splash-visible");

      // Start slide-up animation
      const slideTimer = setTimeout(() => {
        setSplashClass("splash-hidden");
      }, 1000);

      // Remove splash screen completely and store session state
      const removeTimer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem("splashShown", "true");
      }, 1800);

      return () => {
        clearTimeout(slideTimer);
        clearTimeout(removeTimer);
      };
    }
  }, []);

  return (
    <div className="main-container">
      {/* Main content */}
      <div className="home-content">
        <Hero/>
        <Category />
        {/* <Showcase /> */}
        {/* <PremiumCollection />
        <ContactForm />
        <Catalog /> */}
      </div>

      {/* Splash screen */}
      {showSplash && (
        <div className={`splash-container ${splashClass}`}>
          <img
            src="./Home/SplashMobile.svg"
            alt="Mobile Splash Screen"
            className="splash-image block lg:hidden" // Show on small screens
          />
          <img
            src="./Home/splashwhite.png"
            alt="Desktop Splash Screen"
            className="splash-image hidden lg:block" // Show on large screens
          />
        </div>
      )}
    </div>
  );
};

export default Home;
