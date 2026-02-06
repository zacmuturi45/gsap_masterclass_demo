"use client";

import React from "react";
import { sky } from "../../../../public/assets";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function ClipPath() {
  useGSAP(() => {
    gsap.set("svg", { opacity: 1 });
    const tl = gsap.timeline();

    tl.from("#textMask", {
      xPercent: -100,
      duration: 1,
    }).from(
      "text",
      {
        x: 80,
        duration: 1,
      },
      "<"
    );
  });
  //   useGSAP(() => {
  //     gsap.set("svg", { opacity: 1 });
  //     const tl = gsap.timeline();
  //     tl.from("svg rect", {
  //       scaleX: 0,
  //       transformOrigin: "0% 50%",
  //       duration: 1,
  //       stagger: {
  //         each: 0.2,
  //         from: "end",
  //       },
  //       ease: "circ.inOut",
  //     }).to("svg rect", {
  //       scaleX: 0,
  //       transformOrigin: "100% 50%",
  //       duration: 0.8,
  //       delay: 1.2,
  //       stagger: {
  //         each: 0.05,
  //         from: "start",
  //       },
  //       ease: "circ.inOut",
  //     });
  //   });
  return (
    <div className="clip__main">
      {/* <svg width={1000} height={600} viewBox="0 0 1000 600">
        <defs>
          <clipPath id="clip-0">
            <rect
              y="0"
              width="1000"
              height="100"
              style={{ fill: "rgba(0, 0, 0, 1)", stroke: "rgb(0, 0, 0)" }}
              x="0"
            ></rect>
            <rect
              y="100"
              width="1000"
              height="100"
              style={{ fill: "rgba(0, 0, 0, 1)", stroke: "rgb(0, 0, 0)", strokeWidth: 1 }}
              x="0"
            ></rect>
            <rect
              y="200"
              width="1000"
              height="100"
              style={{ fill: "rgba(0, 0, 0, 1)", stroke: "rgb(0, 0, 0)", strokeWidth: 1 }}
              x="0"
            ></rect>
            <rect
              y="300"
              width="1000"
              height="100"
              style={{ fill: "rgba(0, 0, 0, 1)", stroke: "rgb(0, 0, 0)", strokeWidth: 1 }}
              x="0"
            ></rect>
            <rect
              y="400"
              width="1000"
              height="100"
              style={{ fill: "rgba(0, 0, 0, 1)", stroke: "rgb(0, 0, 0)", strokeWidth: 1 }}
              x="0"
            ></rect>
            <rect
              width="1000"
              height="100"
              style={{ fill: "rgba(0, 0, 0, 1)", stroke: "rgb(0, 0, 0)", strokeWidth: 1 }}
              x="0"
              y="500"
            ></rect>
          </clipPath>
        </defs>
        <image
          style={{ clipPath: "url(#clip-0)" }}
          href="/editorial2.jpg"
          width={1000}
          height={700}
          x={0}
          y={0}
          preserveAspectRatio="xMidYMid slice"
        ></image>
      </svg> */}

      <svg width={500} height={500} viewBox="0 0 500 500">
        <defs>
          {/* Import font via CSS or link in HTML head instead */}
          <linearGradient
            gradientUnits="userSpaceOnUse"
            x1="233.549"
            y1="270.697"
            x2="233.549"
            y2="357.465"
            id="gradient-0"
            gradientTransform="matrix(0.013284, 0.591824, -0.611777, 0.004542, 538.166244, 28.017792)"
          >
            <stop offset="0" />
            <stop offset="1" stopColor="rgb(255, 255, 255)" />
          </linearGradient>
          <mask id="mask-0">
            <rect
              id="textMask"
              x="77.782"
              y="140.389"
              width="298.364"
              height="51.36"
              fill="url(#gradient-0)"
            />
          </mask>
        </defs>
        <rect
          x="27.779"
          y="100"
          width="453.816"
          height="135.951"
          stroke="rgb(0, 0, 0)"
          fill="rgb(144, 33, 73)"
        />
        <text
          fill="rgb(255, 255, 255)"
          style={{
            fontFamily: "'monospace', sans-serif",
            fontSize: "28px",
            whiteSpace: "pre",
          }}
          x="100"
          y="175.779"
          transform="matrix(1.374106, 0, 0, 1.68941, -54.015293, -112.773598)"
          mask="url(#mask-0)"
        >
          MASK REVEAL
        </text>
      </svg>
    </div>
  );
}
