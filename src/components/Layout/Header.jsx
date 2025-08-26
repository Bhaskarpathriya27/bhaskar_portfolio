"use client";
import React, { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

export default function Header() {
  const headerRef = useRef(null);

  useGSAP(() => {
    const el = headerRef.current;

    // 1) Initial entrance (loader ke baad)
    gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, delay: 1.8, ease: "power2.out" }
    );

    // 2) Quick setters for buttery transitions
    const toY = gsap.quickTo(el, "y", { duration: 0.35, ease: "power2.out" });
    const toOpacity = gsap.quickTo(el, "opacity", {
      duration: 0.35,
      ease: "power2.out",
    });

    // 3) Hide on any scroll > 0; show only at top (scroll === 0)
    ScrollTrigger.create({
      start: 0,
      end: 999999, // whole page
      onUpdate: (self) => {
        const sc = self.scroll();
        if (sc <= 1) {
          // At very top -> show
          toY(0);
          toOpacity(1);
          el.style.pointerEvents = "auto";
        } else {
          // Scrolled down -> hide
          toY(-40); // slide up a bit
          toOpacity(0); // fade out
          el.style.pointerEvents = "none";
        }
      },
    });
  }, []);

  return (
    <div
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 h-20 flex justify-between items-center px-8
                  text-text"
      style={{ opacity: 0 }} // (initial gsap anim will bring to 1)
    >
      <div>
        <h1 className="text-xl font-medium">Web Developer & Designer</h1>
      </div>
      <div className="flex gap-7">
        <NavLink>Services</NavLink>
        <NavLink>Works</NavLink>
        <NavLink>About</NavLink>
        <NavLink>Contact</NavLink>
      </div>
    </div>
  );
}

function NavLink({ children }) {
  return (
    <span className="group relative inline-block font-medium cursor-pointer overflow-hidden h-6">
      <span className="block transition-transform duration-300 group-hover:-translate-y-full">
        {children}
      </span>
      <span
        className="block absolute left-0 top-0 w-full transition-transform duration-300
        translate-y-full group-hover:translate-y-0 text-primary"
      >
        {children}
      </span>
    </span>
  );
}
