import React, { useState, useEffect } from "react";
import Catalog from "../components/ReuseableComponents/Catalog";
import Hero from "../components/Home/Hero";
import Category from "../components/ReuseableComponents/Category";
import Showcase from "../components/Home/Showcase";
import PremiumCollection from "../components/ReuseableComponents/PremiumCollection";
import ContactForm from "../components/ReuseableComponents/ContactForm";
import absImage from "../assets/abs.jfif";
import cdeImage from "../assets/cde.jpeg";
import splashwhite from "../assets/Splash/splashwhite.png";

const items = [
    { img: absImage, alt: "Mops", title: "Mops" },
    { img: cdeImage, alt: "Wingers Mop Buckets", title: "Wingers Mop Buckets" },
    { img: cdeImage, alt: "Brooms", title: "Brooms" },
    { img: absImage, alt: "Cleaning Cloths", title: "Cleaning Cloths" },
    { img: absImage, alt: "Detergents", title: "Detergents" },
];

const Home = () => {
    const [showSplash, setShowSplash] = useState(true);
    const [splashClass, setSplashClass] = useState('splash-visible');

    useEffect(() => {
        // Start slide-up animation
        const slideTimer = setTimeout(() => {
            setSplashClass('splash-hidden');
        }, 1000);

        // Remove splash screen completely
        const removeTimer = setTimeout(() => {
            setShowSplash(false);
        }, 1800); // 2000ms + 800ms animation duration

        return () => {
            clearTimeout(slideTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    return (
        <div className="main-container">
            {/* Main content */}
            <div className="home-content">
                <Hero />
                <Category />
                <Catalog items={items} />
                <Showcase />
                <PremiumCollection />
                <ContactForm />
            </div>

            {/* Splash screen */}
            {showSplash && (
                <div className={`splash-container ${splashClass}`}>
                    <img src={splashwhite} alt="Splash Screen" className="splash-image" />
                </div>
            )}
        </div>
    );
};

export default Home;