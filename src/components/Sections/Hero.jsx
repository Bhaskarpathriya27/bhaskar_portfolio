"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, useGSAP, SplitText, ScrollTrigger } from "@/lib/gsap";
import { GiSpottedArrowhead } from "react-icons/gi";
import Services from "./Services";

export default function Hero() {
  const sectionRef = useRef(null);
  const titleTextRef = useRef(null);
  const imgMaskRef = useRef(null);
  const para = useRef(null);
  const contact = useRef(null);
  const available = useRef(null);

  useGSAP(
    () => {
      const ready = document.fonts?.ready ?? Promise.resolve();
      ready.then(() => {
        const split = new SplitText(titleTextRef.current, {
          type: "words",
          wordsClass: "word-mask inline-block align-bottom overflow-hidden",
        });

        gsap.set(split.words, { yPercent: 110 });
        gsap.set(imgMaskRef.current, {
          clipPath: "inset(100% 0% 0% 0%)",
          willChange: "clip-path",
        });
        gsap.set(para.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          willChange: "clip-path",
        });
        gsap.set(contact.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          willChange: "clip-path",
        });
        gsap.set(available.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          willChange: "clip-path",
        });

        // 👇 delay added here
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 1.2, delay: 1.2 },
        });

        tl.to(split.words, { yPercent: 0, stagger: 0.12 }, 0)
          .to(imgMaskRef.current, { clipPath: "inset(0% 0% 0% 0%)" }, 0.25)
          .to(para.current, { clipPath: "inset(0% 0% 0% 0%)" }, 0.4)
          .to(contact.current, { clipPath: "inset(0% 0% 0% 0%)" }, 0.4)
          .to(available.current, { clipPath: "inset(0% 0% 0% 0%)" }, 0.45);

        return () => {
          tl.kill();
          split.revert();
        };
      });
    },
    { scope: sectionRef }
  );

  //For Next Section Reveal
  useEffect(() => {
    const cards = gsap.utils.toArray(".cardGroup");

    const triggers = [];

    cards.forEach((card, index) => {
      const isLastCard = index === cards.length - 1;

      triggers.push(
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          end: isLastCard ? "+=100vh" : "top top",
          endTrigger: isLastCard ? null : cards[cards.length - 1],
          scrub: true,
          pin: true,
          pinSpacing: isLastCard,
          //   anticipatePin: 1,
          invalidateOnRefresh: true,
        })
      );
    });

    // ✅ Force full refresh after layout settles
    requestAnimationFrame(() => {
      setTimeout(() => ScrollTrigger.refresh(), 50);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  //For Fadeout Previous Section
  useGSAP(
    () => {
      const hero = sectionRef.current;

      // jinko fade karna hai (title + left para + button + right "Available" + image)
      const fadeTargets = [
        titleTextRef.current,
        para.current,
        contact.current,
        available.current,
        imgMaskRef.current,
      ];

      // scale origin center rakho taaki uniformly shrink ho
      gsap.set(hero, { transformOrigin: "50% 50%" });

      // 1) scale down with scroll
      gsap.to(hero, {
        scale: 0.8, // kitna shrink (tweak: 0.9–0.98)
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=90%", // fade/scale kitne scroll me ho; tweak if needed
          scrub: true, // scroll-synced
          // pin mat lagao yaha; pin tum already .cardGroup me de rahe ho
          anticipatePin: 1,
        },
      });

      // 2) fade out all hero content
      gsap.to(fadeTargets, {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=90%",
          scrub: true,
          anticipatePin: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="w-full min-h-screen relative overflow-hidden">
      <div
        ref={sectionRef}
        id="hero"
        className="cardGroup h-screen relative bg-[#e7e8e2] text-[#262522]"
      >
        {/* Title wrapper (no clipPath needed) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-24 pointer-events-none select-none">
          <div
            ref={titleTextRef}
            className="font-semibold text-center leading-[0.95] whitespace-nowrap
                     text-[16vw] sm:text-[14vw] md:text-[12vw] lg:text-[9.3vw] tracking-[0.015em]"
            style={{ color: "#0f0f0f" }}
          >
            BHASKAR PATHRIYA
          </div>
        </div>

        {/* Foreground content grid (unchanged design) */}
        <div className="relative z-10 mx-auto px-10 pt-36 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-end">
            {/* Left */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="text-5xl" aria-hidden>
                <span className="inline-block text-text">
                  <GiSpottedArrowhead />
                </span>
              </div>

              <p
                className="text-[1.5em] tracking-wide text-text max-w-md"
                ref={para}
                style={{ willChange: "clip-path" }}
              >
                Open to job opportunities worldwide. Passionate about building
                polished, intuitive, and thoughtful digital experiences that
                leave a mark.
              </p>

              <div>
                <a
                  href="#contact"
                  ref={contact}
                  style={{ willChange: "clip-path" }}
                  className="
                  group relative inline-flex items-center gap-2 rounded-full px-8 py-6 text-xl font-semibold
                  bg-[#383531] text-[#e7e8e2] overflow-hidden isolate
                  shadow-[0_1px_0_rgba(0,0,0,.3)_inset]
                  before:content-[''] before:absolute before:inset-0 before:bg-[#8c8c73]
                  before:rounded-full before:origin-bottom before:scale-y-0
                  before:transition-transform before:duration-500 before:ease-out
                  hover:before:scale-y-100
                "
                >
                  <span className="relative z-10 inline-block font-medium overflow-hidden">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      CONTACT ↗
                    </span>
                    <span className="block absolute left-0 top-0 w-full translate-y-full transition-transform duration-200 group-hover:translate-y-0">
                      CONTACT ↗
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Middle (image wipe) */}
            <div className="lg:col-span-4">
              <div
                ref={imgMaskRef}
                className="mx-auto w-[min(480px,80vw)] aspect-[4/5] rounded-2xl overflow-hidden flex items-end justify-center"
                style={{ willChange: "clip-path" }}
              >
                <Image
                  src="/1.webp"
                  alt="Workspace"
                  width={330}
                  height={330}
                  className="grayscale rounded-lg"
                  priority
                />
              </div>
            </div>

            {/* Right */}
            <div
              className="lg:col-span-4 flex lg:items-end lg:justify-end items-end"
              ref={available}
              style={{ willChange: "clip-path" }}
            >
              <div className="text-right">
                <div className="uppercase tracking-widest text-xs opacity-60 mb-2">
                  Available for work
                </div>
                <div className="font-semibold leading-none tracking-[-0.02em] text-[20vw] sm:text-[16vw] md:text-[12vw] lg:text-[6.5vw]">
                  JUN&apos;25
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cardGroup bg-black">
        <Services />
      </div>
    </section>
  );
}
