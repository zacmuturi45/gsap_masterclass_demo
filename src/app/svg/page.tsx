"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { GSDevTools } from "gsap/GSDevTools";
gsap.registerPlugin(DrawSVGPlugin, GSDevTools);

export default function Svgs() {
  // useGSAP(() => {
  //   const gs = gsap.timeline();
  //   gsap.set("svg path", { opacity: gsap.utils.distribute({ base: 0.2, amount: 0.8 }) });
  //   gs.fromTo(
  //     "svg path",
  //     {
  //       drawSVG: "100% 100%",
  //     },
  //     {
  //       drawSVG: "151% 50%",
  //       duration: 2,
  //       stagger: {
  //         each: 0.05,
  //         from: "center",
  //       },
  //       repeat: 1,
  //       yoyo: true,
  //     }
  //   ).set(
  //     "svg path",
  //     {
  //       rotation: 180,
  //       transformOrigin: "50% 50%",
  //     },
  //     "<50%"
  //   );

  //   GSDevTools.create({ animation: gs });
  // });

  useGSAP(() => {
    const dots = gsap.utils.toArray("svg ellipse");
    const line = document.querySelector(".demo line") as SVGLineElement | null;

    dots.forEach((dott, index) => {
      const dot = dott as SVGEllipseElement;
      dot.addEventListener("click", (e) => {
        let endX = dot.getAttribute("cx");
        if (!line || !endX) return;
        const gs = gsap.timeline();
        gs.to(line, { attr: { x2: endX }, duration: 0.2, ease: "sine" }).to(
          line,
          { attr: { x1: endX }, ease: "elastic" },
          "-=0.1"
        );
      });
    });
  });
  return (
    <div className="svg_page">
      <div className="svg_page_container">
        {/* <svg viewBox="0 0 500 500">
          <path
            d="M 251.758 400 L 100 400 L 100 200 L 100 200 L 400 200 L 400 400 L 251.758 400"
            style={{ stroke: "orange", fill: "none" }}
          ></path>
          <path
            d="M 249.43 396 L 104 396 L 104 204 L 104 204 L 396 204 L 396 396 L 249.43 396"
            style={{ stroke: "orange", fill: "none" }}
          ></path>
          <path
            d="M 248.336 392 L 108 392 L 108 208 L 108 208 L 392 208 L 392 392 L 248.336 392"
            style={{ stroke: "orange", fill: "none" }}
          ></path>
          <path
            d="M 248.922 388 L 112 388 L 112 212 L 112 212 L 388 212 L 388 388 L 248.922 388"
            style={{ stroke: "orange", fill: "none" }}
          ></path>
          <path
            d="M 247.906 384 L 116 384 L 116 216 L 116 216 L 384 216 L 384 384 L 247.906 384"
            style={{ stroke: "orange", fill: "none" }}
          ></path>
        </svg> */}

        <svg className="demo" width={800} height={600} viewBox="0 0 400 300">
          <line x1="20" y1="20" x2="340" y2="20"></line>
          <ellipse cx="20" cy="20" rx="10" ry="10"></ellipse>
          <ellipse cx="340" cy="20" rx="10" ry="10"></ellipse>
          <ellipse cx="100" cy="20" rx="10" ry="10"></ellipse>
          <ellipse cx="180" cy="20" rx="10" ry="10"></ellipse>
          <ellipse cx="260" cy="20" rx="10" ry="10"></ellipse>
        </svg>
      </div>
    </div>
  );
}
