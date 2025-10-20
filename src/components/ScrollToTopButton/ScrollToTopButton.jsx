import React from "react";
import "./ScrollToTopButton.css"; // فایل CSS رو ایمپورت کن

export default function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // حرکت نرم
    });
  };

  return (
    <button className="scroll-to-top" onClick={scrollToTop}>
      ↑
    </button>
  );
}
