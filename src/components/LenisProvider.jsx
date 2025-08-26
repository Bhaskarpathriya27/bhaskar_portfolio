"use client";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "@/lib/gsap";

export default function LenisProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      // wheelMultiplier: 1,
      // smoothTouch: false,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);
    const id = setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      clearTimeout(id);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
