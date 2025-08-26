"use client";
import { useEffect, useState } from "react";
import PageLoader from "@/components/PageLoader";
import Hero from "@/components/Sections/Hero";
import Services from "@/components/Sections/Services";
// import Works from "@/components/Sections/Works";
// import About from "@/components/Sections/About";
// import Contact from "@/components/Sections/Contact";

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    document.body.style.overflow = showLoader ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLoader]);

  return (
    <>
      {showLoader && <PageLoader onComplete={() => setShowLoader(false)} />}

      <main
        className={`${
          showLoader ? "opacity-0" : "opacity-100"
        } transition-opacity duration-700`}
      >
        <Hero />
        {/* <Services /> */}
        {/* <Works /> */}
        {/* <About /> */}
        {/* <Contact /> */}
      </main>
    </>
  );
}
