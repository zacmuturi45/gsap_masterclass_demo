"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

import { Draggable } from "gsap/Draggable";
import { GSDevTools } from "gsap/GSDevTools";
import Image from "next/image";
import { greenlantern } from "../../../../public/assets";
gsap.registerPlugin(DrawSVGPlugin, Draggable);

export default function SvgFilter() {
  useGSAP(() => {
    Draggable.create(".drag");
  });
  return (
    <div className="goo__parent">
      <svg viewBox="0 0 0 0" width={0} height={0}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation={8} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0 0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="goo"
            />
          </filter>
        </defs>
      </svg>
      <div className="goo__main">
        <div className="draggables">
          <div className="drag square"></div>
          <div className="drag circle"></div>
        </div>
        <div className="box"></div>
      </div>
    </div>
  );
}
