import React, { useState, useEffect } from "react";
import Catalog from "../components/ReuseableComponents/Catalog";
import Hero from "../components/Home/Hero";
import Category from "../components/ReuseableComponents/Category";
import Showcase from "../components/Home/Showcase";
import PremiumCollection from "../components/ReuseableComponents/PremiumCollection";
import ContactForm from "../components/ReuseableComponents/ContactForm";
import absImage from "../assets/abs.jfif";
import cdeImage from "../assets/cde.jpeg";
import splashwhite from "../assets/Splash/Splash.svg";
import mobileSplashWhite from "../assets/Splash/SplashMobile.svg";

const items = [
  { img: absImage, alt: "Mops", title: "Mops" },
  { img: cdeImage, alt: "Wingers Mop Buckets", title: "Wingers Mop Buckets" },
  { img: cdeImage, alt: "Brooms", title: "Brooms" },
  { img: absImage, alt: "Cleaning Cloths", title: "Cleaning Cloths" },
  { img: absImage, alt: "Detergents", title: "Detergents" },
];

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
        <Hero />
        <Category />
        <Showcase />
        <PremiumCollection />
        <ContactForm />
        <Catalog items={items} />
      </div>

      {/* Splash screen */}
      {showSplash && (
        <div className={`splash-container ${splashClass}`}>
          <img
            src={mobileSplashWhite}
            alt="Mobile Splash Screen"
            className="splash-image block lg:hidden" // Show on small screens
          />
          <img
            src={splashwhite}
            alt="Desktop Splash Screen"
            className="splash-image hidden lg:block" // Show on large screens
          />
        </div>
      )}
    </div>
  );
};

export default Home;
