"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { GSDevTools } from "gsap/GSDevTools";
gsap.registerPlugin(DrawSVGPlugin, GSDevTools);

export default function Svgs() {
  useGSAP(() => {
    const points: { start: number; end: number } = {
      start: 0,
      end: 0,
    };

    const drawLine = () => {
      gsap.set("svg path", {
        drawSVG: `${points.start}% ${points.end}%`,
      });
    };

    const gs = gsap.timeline({ onUpdate: drawLine, defaults: { duration: 2 } });
    gs.to(points, { end: 100 }).to(points, { start: 100 }, 0.5);

    GSDevTools.create({ animation: gs });
  });
  return (
    <div className="svg_arc">
      <div className="svg_arc_container">
        <svg width={800} height={800} viewBox="0 0 500 600">
          <path d="M 99.536 299.927 C 99.664 125.939 400.14 109.817 400 300"></path>
        </svg>
      </div>
    </div>
  );
}
