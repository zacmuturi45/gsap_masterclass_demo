"use client";

import React from "react";
import { sky } from "../../../../public/assets";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
gsap.registerPlugin(GSDevTools);

export default function Spotlight() {
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.fromTo("#spotlightMask", { x: -500 }, { x: 500, duration: 3, repeat: -1, yoyo: true });
    GSDevTools.create({ animation: tl });
  });

  return (
    <div className="spotlight__main">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1900 900">
        <rect width="1900" height="900" style={{ stroke: "rgb(0, 0, 0)" }} />
        <text
          style={{
            fill: "rgb(35, 35, 35)",
            fontFamily: '"Abril Fatface"',
            fontSize: "132px",
            whiteSpace: "pre",
          }}
          x="571.802"
          y="500.74"
        >
          SPOTLIGHT
        </text>
        <defs>
          <style>
            {`@import url(https://fonts.googleapis.com/css2?family=Abril+Fatface:ital,wght@0,400&display=swap);`}
          </style>
          <radialGradient
            gradientUnits="userSpaceOnUse"
            cx="965.796"
            cy="434.204"
            r="134.204"
            id="gradient-1"
            gradientTransform="matrix(1, 0, 0, 1, -15.796036, 1015.796005)"
          >
            <stop offset="0" style={{ stopColor: "rgb(255, 255, 255)" }} />
            <stop offset="0.536" style={{ stopColor: "rgb(255, 255, 255)" }} />
            <stop offset="1" />
          </radialGradient>
          <filter
            id="drop-shadow-filter-0"
            colorInterpolationFilters="sRGB"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
            <feOffset dx="10" dy="10" />
            <feComponentTransfer result="offsetblur">
              <feFuncA id="spread-ctrl" type="linear" slope="0.66" />
            </feComponentTransfer>
            <feFlood floodColor="rgba(0,0,0,0.3)" />
            <feComposite in2="offsetblur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <mask id="mask-0">
            <ellipse
              style={{ stroke: "rgb(0, 0, 0)", fill: "url(#gradient-1)" }}
              cx="950"
              cy="1450"
              rx="134.204"
              ry="134.204"
              id="spotlightMask"
            />
          </mask>
        </defs>
        <g transform="matrix(1, 0, 0, 1, 0, -1000)" style={{ mask: "url(#mask-0)" }}>
          <rect
            width="1900"
            height="900"
            style={{
              stroke: "rgb(0, 0, 0)",
              strokeWidth: 1,
              fill: "rgb(140, 140, 140)",
            }}
            y="1000"
          />
          <text
            style={{
              fill: "rgb(255, 255, 255)",
              fontFamily: '"Abril Fatface"',
              fontSize: "132px",
              whiteSpace: "pre",
              strokeWidth: 1,
              filter: "url(#drop-shadow-filter-0)",
            }}
            x="571.806"
            y="1500.74"
          >
            SPOTLIGHT
          </text>
        </g>
      </svg>
    </div>
  );
}
