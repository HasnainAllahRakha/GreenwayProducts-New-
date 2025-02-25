import React, { useState, useEffect } from "react";
import { ArrowUpCircleIcon, ArrowDownCircleIcon } from "lucide-react";

const NavigateToTop = () => {
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const checkScrollPosition = () => {
      const scrollTop = window.pageYOffset; // Current scroll position
      const windowHeight = window.innerHeight; // Height of the viewport
      const documentHeight = document.documentElement.scrollHeight; // Full height of the document

      // Check if the user is at the top
      setIsAtTop(scrollTop === 0);

      // Check if the user is at the bottom
      setIsAtBottom(scrollTop + windowHeight >= documentHeight - 10);
    };

    window.addEventListener("scroll", checkScrollPosition);
    return () => window.removeEventListener("scroll", checkScrollPosition);
  }, []);

  const handleScroll = () => {
    if (isAtTop) {
      // Scroll to bottom
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } else {
      // Scroll to top
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="fixed bottom-20 right-8 z-50">
      <button
        onClick={handleScroll}
        className="bg-gray-800 text-white p-3 rounded-full shadow-xl hover:bg-gray-700 transition"
        aria-label={isAtTop ? <ArrowDownCircleIcon /> : <ArrowUpCircleIcon />}
      >
        {isAtTop ? (
          <ArrowDownCircleIcon />
        ) : isAtBottom ? (
          <ArrowUpCircleIcon />
        ) : (
          <ArrowUpCircleIcon />
        )}
      </button>
    </div>
  );
};

export default NavigateToTop;
