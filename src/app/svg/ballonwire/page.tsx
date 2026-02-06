"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { GSDevTools } from "gsap/GSDevTools";
gsap.registerPlugin(DrawSVGPlugin, GSDevTools);

export default function Svgs() {
  useGSAP(() => {
    const gs = gsap.timeline({ defaults: { ease: "none" } });
    gs.to("ellipse", {
      y: 200,
      duration: 1,
    }).to(
      "path",
      {
        attr: {
          d: "M 100 200 C 100 200 133 300 200 300 C 266 300 300 200 300 200",
        },
      },
      0.5
    );

    const master = gsap.timeline();
    master.add(gs.tweenTo(1, { ease: "power2.inOut", duration: 1, repeat: 1, yoyo: true })).to(
      "svg path",
      {
        attr: {
          d: "M 100 200 C 100 200 133 191.04 200 191.04 C 266 191.04 300 200 300 200",
        },
        repeat: 1,
        duration: 0.1,
        yoyo: true,
      },
      1.5
    );

    GSDevTools.create({ animation: master });
  });
  return (
    <div className="svg_bounce">
      <div className="svg_bounce_container">
        <svg className="bounce" width={800} height={800} viewBox="0 0 400 300">
          <path d="M 100 200 C 100 200 133 200 200 200 C 266 200 300 200 300 200"></path>
          <ellipse cx="200" cy="75" rx="25" ry="25"></ellipse>
        </svg>
      </div>
    </div>
  );
}
