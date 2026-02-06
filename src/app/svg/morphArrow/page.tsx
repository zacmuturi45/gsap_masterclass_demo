"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import MorphSVGPlugin from "gsap/MorphSVGPlugin";

gsap.registerPlugin(MorphSVGPlugin, GSDevTools);

export default function MorphPath() {
  useGSAP(() => {
    MorphSVGPlugin.convertToPath("#square");
    const morph = gsap.to("#square", {
      morphSVG: "#arrow",
      duration: 3,
    });

    GSDevTools.create({ animation: morph });
  });
  return (
    <div className="morphArrow">
      <div className="demoWrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 350">
          <defs>
            <linearGradient id="gradient-2">
              <stop offset="0" stopColor="rgb(71, 222, 255)"></stop>
              <stop offset="1" stopColor="rgb(128, 64, 209)"></stop>
            </linearGradient>

            <radialGradient
              gradientUnits="userSpaceOnUse"
              cx="636.44"
              cy="336.46"
              r="115.81"
              id="gradient-2-0"
              href="#gradient-2"
              gradientTransform="matrix(1.25111604, 1.26359725, -1.19596219, 1.18414879, 254.80234932, -861.27318123)"
            ></radialGradient>
          </defs>

          <rect
            x="56.86"
            y="84.68"
            width="184.8"
            height="184.8"
            fill="url(#gradient-2)"
            stroke="rgb(101, 139, 231)"
            strokeWidth="2px"
            id="square"
          ></rect>

          <path
            d="M 247.88 174.52 L 247.88 120.86 L 286.26 120.86 L 286.26 83.89 L 445.21 176.25 L 286.26 268.61 L 286.26 231.65 L 247.88 231.65 L 247.88 174.52"
            fill="rgb(216, 216, 216)"
            stroke="rgb(0, 0, 0)"
            id="arrow"
          ></path>
        </svg>
      </div>
    </div>
  );
}
