"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import MorphSVGPlugin from "gsap/MorphSVGPlugin";

gsap.registerPlugin(MorphSVGPlugin, GSDevTools);

export default function MorphPath() {
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: {
        duration: 1,
        ease: "back(4)",
      },
    });

    tl.to("#line0", { morphSVG: "#line1" })
      .to("#line0", { morphSVG: "#line2" })
      .to("#line0", { morphSVG: "#line3" })
      .to("#line0", { morphSVG: "#line0" });

    GSDevTools.create({ animation: tl });
  });
  return (
    <div className="morphPath">
      <div className="demoWrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 200">
          <defs>
            <radialGradient
              gradientUnits="userSpaceOnUse"
              cx="248.79"
              cy="174.63"
              r="203.25"
              id="gradient-0"
            >
              <stop offset="0" stopColor="rgb(251, 52, 238)"></stop>
              <stop offset="1" stopColor="rgb(53, 0, 122)"></stop>
            </radialGradient>
          </defs>

          <rect width="500" height="200" fill="rgb(4, 0, 4)"></rect>

          <path
            d="M 45.54 174.63 L 452.05 174.63"
            strokeWidth="4px"
            stroke="url(#gradient-0)"
            fill="none"
            id="line0"
          ></path>

          <g id="lines">
            <path
              strokeWidth="4px"
              fill="none"
              stroke="rgb(251, 211, 52)"
              d="M 44.85 173.87 C 45.28 106.59 150.53 99.77 258.42 100 C 357.05 100.21 451.2 117.91 451.36 174.55"
              id="line1"
            ></path>

            <path
              fill="none"
              stroke="rgb(254, 8, 8)"
              strokeWidth="5px"
              d="M 83.49 66.91 C 13.34 116.01 66.83 168.39 120.66 152.65 C 161.46 140.72 189.61 120.25 216.81 70.81 C 231.78 43.59 283.91 36.16 300 72.1 C 327.87 134.35 367.66 158.19 408.06 154.51 C 426.01 152.87 452.91 143.01 460.32 121.78"
              id="line2"
            ></path>

            <path
              d="M 44.59 173.12 L 141.23 24.32 L 200 124.21 L 238.73 24.96 L 246.89 133.74 L 276.29 100 L 290.57 128.72 L 325.18 58.49 L 348.47 140 L 380.09 57.2 L 413.68 153.4 L 431.34 90.3 L 452.2 175.57"
              fill="none"
              stroke="rgb(86, 255, 70)"
              strokeWidth="8px"
              strokeMiterlimit="5.64"
              id="line3"
            ></path>
          </g>
        </svg>
      </div>
    </div>
  );
}
