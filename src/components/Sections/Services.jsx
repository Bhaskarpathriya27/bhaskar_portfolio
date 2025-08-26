"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import SERVICES_ITEMS from "../../app/utils/services.data";

export default function Services() {
  const sectionRef = useRef(null);
  const stackWrapRef = useRef(null);

  return (
    <section id="services" ref={sectionRef} className="bg-black text-[#e7e8e2]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 pt-16 pb-10">
        {/* Top header row — EXACT layout */}
        <div className="flex gap-16 flex-col">
          {/* Left: HUGE title */}
          <h1
            className="
              font-medium leading-[0.9] tracking-tight whitespace-nowrap
              text-[clamp(3.5rem,2.2rem+8vw,7.5rem)]
            "
            style={{ color: "#dcded4" }}
          >
            WHAT I DO<span className="pl-3">/</span>
          </h1>

          <div className="grid grid-cols-2 grid-flow-col gap-14 py-6">
            {/* Middle: tiny label, vertically aligned to mid of row */}
            <div className="hidden lg:flex justify-end">
              <div className="self-start text-[12px] uppercase tracking-[0.2em] opacity-60">
                (services)
              </div>
            </div>

            {/* Right: paragraph */}
            <div className="col-span-12 lg:col-span-1">
              <p className="text-[#c2bfb9] text-[clamp(1rem,0.85rem+0.8vw,1.4rem)] leading-[1.8]">
                I specialize in building full‑stack web applications that are
                fast, reliable, and user‑friendly. With a solid foundation in
                both frontend and backend technologies, I help bring ideas to
                life whether it’s for a business, a startup, or a product team.
              </p>
            </div>
          </div>
        </div>

        {/* Divider like the screenshot */}
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 pb-20">
        {SERVICES_ITEMS.map((item) => (
          <div key={item.idx} className="list">
            <div className="border-t border-white/10 pb-6" />
            <article className="grid grid-cols-12 gap-x-10 gap-y-8">
              {/* LEFT: big (idx) */}
              <div className="col-span-12 lg:col-span-4">
                <div
                  className="text-[clamp(1.5rem,1.4rem+6vw,3rem)] font-semibold leading-none tracking-tight"
                  style={{ color: "#dcded4" }}
                >
                  ({item.idx})
                </div>
              </div>

              {/* RIGHT */}
              <div className="col-span-12 lg:col-span-8">
                <h2
                  className="text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] font-semibold tracking-tight leading-[1.05]"
                  style={{ color: "#dcded4" }}
                >
                  {item.title}
                </h2>

                <p className="mt-6 text-[#c2bfb9] leading-[1.8] text-[clamp(1rem,0.9rem+0.6vw,1.35rem)] max-w-3xl">
                  {item.desc}
                </p>

                {/* bullets */}
                <div className="mt-10">
                  {item.bullets.map((b, i) => (
                    <div
                      key={b.n + b.text}
                      className={`flex items-center gap-6 py-5 border-t border-white/10 ${
                        i === item.bullets.length - 1
                          ? "border-b border-white/10"
                          : ""
                      }`}
                    >
                      <div className="text-sm opacity-70">{b.n}</div>
                      <div className="text-[clamp(1.25rem,1rem+1vw,2.25rem)] font-semibold">
                        {b.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
