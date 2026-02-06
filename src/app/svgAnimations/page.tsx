"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { GSDevTools } from "gsap/GSDevTools";
import { transform } from "next/dist/build/swc/generated-native";

gsap.registerPlugin(GSDevTools);

export default function SvgAnimations() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.to("#myPath", {
        attr: {
          startOffset: 650,
        },
        duration: 2,
      });
      GSDevTools.create({ animation: tl });
    },
    { scope: container }
  );
  return (
    <div className="svg_main" ref={container}>
      <div className="svg_container">
        {/* <svg width="300" height="300" viewBox="0 0 300 300">
          <line x1="0" y1="0" x2="0" y2="250" stroke="white" />
          <line x1="50" y1="0" x2="50" y2="250" stroke="white" />
          <line x1="100" y1="0" x2="100" y2="250" stroke="white" />
          <line x1="150" y1="0" x2="150" y2="250" stroke="white" />
          <line x1="200" y1="0" x2="200" y2="250" stroke="white" />
          <line x1="250" y1="0" x2="250" y2="250" stroke="white" />

          <line x1="0" y1="0" x2="250" y2="0" stroke="white" />
          <line x1="0" y1="50" x2="250" y2="50" stroke="white" />
          <line x1="0" y1="100" x2="250" y2="100" stroke="white" />
          <line x1="0" y1="150" x2="250" y2="150" stroke="white" />
          <line x1="0" y1="200" x2="250" y2="200" stroke="white" />
          <line x1="0" y1="250" x2="250" y2="250" stroke="white" />

          <rect className="animateMe" x={100} y={50} width={50} height={50} fill="white" />
          <circle cx={125} cy={175} r={5} fill="red"></circle>
        </svg> */}

        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500px" height="500px">
          <text
            style={{
              fill: "rgb(255, 255, 255)",
              fontSize: "64px",
              fontWeight: 700,
              whiteSpace: "pre",
            }}
          >
            <textPath id="myPath" href="#text-path-0" startOffset="-450">
              Some cool stuff
            </textPath>
          </text>
          <path
            id="text-path-0"
            d="M -50 250 C 45.837 130.695 212.693 115.9 280.199 150 C 329.976 175.144 502.296 237.345 550 250"
          ></path>
        </svg>
      </div>
    </div>
  );
}
