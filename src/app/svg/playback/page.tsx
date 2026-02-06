"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import MorphSVGPlugin from "gsap/MorphSVGPlugin";
import Image from "next/image";
import { useRef } from "react";
import { circ } from "../../../../public/assets";

gsap.registerPlugin(MorphSVGPlugin, GSDevTools);

export default function Playback() {
  const circRef = useRef<HTMLDivElement>(null);
  const mainShaft = useRef<SVGPathElement>(null);
  const topShaft = useRef<SVGPathElement>(null);
  const bottomShaft = useRef<SVGPathElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    const mainLength = mainShaft.current?.getTotalLength();
    const topLength = topShaft.current?.getTotalLength();

    // IMPORTANT: Set initial state to hide ALL strokes
    gsap.set(mainShaft.current, {
      strokeDasharray: mainLength,
      strokeDashoffset: mainLength, // Hide main shaft
    });

    gsap.set([topShaft.current, bottomShaft.current], {
      strokeDasharray: topLength,
      strokeDashoffset: topLength, // Hide both arms
    });

    const textboxes = gsap.utils.toArray(".fades");
    textboxes.forEach((box) => {
      const textbox = box as HTMLElement;
      gsap.to(textbox, {
        opacity: 0.05,
        transformOrigin: "top center",
        ease: "none",
        duration: 2,
        scrollTrigger: {
          trigger: textbox,
          start: "top 35%",
          end: "top 25%",
          scrub: true,
        },
      });
    });

    // Animate main shaft: draws from right to left
    tl.fromTo(
      mainShaft.current,
      {
        strokeDasharray: mainLength,
        strokeDashoffset: mainLength!,
      },
      {
        strokeDashoffset: 0,
        duration: 0.7,
        ease: "circ.inOut",
      },
      0
    );

    tl.fromTo(
      [topShaft.current, bottomShaft.current],
      {
        strokeDasharray: topLength,
        strokeDashoffset: topLength!,
      },
      {
        strokeDashoffset: 0,
        duration: 0.25,
        ease: "none",
      },
      0.5
    );

    GSDevTools.create({ animation: tl });
  });
  return (
    <div className="playback" ref={circRef}>
      <span className="svgspan">
        <svg
          style={{ zIndex: 999 }}
          id="orangeArrow"
          width={24}
          height={24}
          viewBox="0 0 41 28.5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main shaft - REVERSED: now draws from LEFT to RIGHT */}
          <path ref={mainShaft} fill="none" stroke="#ea5b0c" strokeWidth="3" d="M0 14.9H41" />

          {/* Top shaft - starts from tip, add strokeLinecap to prevent visible edge */}
          <path
            ref={topShaft}
            fill="none"
            stroke="#ea5b0c"
            strokeWidth="3"
            d="M41 14.9c-10.8 0-18.6-9.7-18.6-14.9"
          />

          <path
            ref={bottomShaft}
            fill="none"
            stroke="#ea5b0c"
            strokeWidth="3"
            d="M41 14.8c-10 0-18.7 9-18.7 13.7"
          />
        </svg>
      </span>
    </div>
  );
}
