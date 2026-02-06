"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin, GSDevTools);

export default function SvgFilter() {
  useGSAP(() => {
    const animation = gsap.to(".arrow", {
      duration: 2,
      ease: "none",
      motionPath: {
        path: ".path",
        align: ".path",
        alignOrigin: [0.5, 0.5],
        autoRotate: true,
      },
    });

    GSDevTools.create({ animation: animation });
  });
  return (
    <div className="motionPath">
      <svg viewBox="0 0 700 600">
        <defs>
          <linearGradient id="a">
            <stop stopColor="#f9cc84" offset="0"></stop>
            <stop stopColor="#fed27f" offset="1"></stop>
          </linearGradient>
          <linearGradient
            id="c"
            x1="32"
            x2="27.857"
            y1="16.238"
            y2="47.922"
            gradientTransform="matrix(0,1,1,0,0,0)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#f3ac39" stopOpacity="0.62876" offset="0"></stop>
            <stop stopColor="#fcba94" stopOpacity="0.78261" offset="1"></stop>
          </linearGradient>
          <linearGradient
            id="e"
            x1="36.312"
            x2="30.302"
            y1="47.962"
            y2="16.238"
            gradientTransform="matrix(0 1 1 0 .038 .0077)"
            gradientUnits="userSpaceOnUse"
            href="#a"
          ></linearGradient>
          <linearGradient
            id="d"
            x1="32"
            x2="27.857"
            y1="16.238"
            y2="47.922"
            gradientTransform="matrix(0 1 1 0 0 -.02652)"
            gradientUnits="userSpaceOnUse"
            href="#a"
          ></linearGradient>
          <radialGradient
            id="b"
            cx="-18.3"
            cy="0.4053"
            r="17.1"
            gradientTransform="matrix(-.1316 1.117 -1.0576 -.12462 33.357 39.585)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#f0d81f" offset="0"></stop>
            <stop stopColor="#f07d0a" offset="1"></stop>
          </radialGradient>
        </defs>

        <rect
          width="100"
          height="100"
          stroke="rgb(0, 0, 0)"
          fill="rgb(137, 199, 136)"
          className="box"
        ></rect>

        <rect
          x="100"
          y="400"
          width="100"
          height="100"
          fill="rgb(216, 216, 216)"
          stroke="rgb(0, 0, 0)"
        ></rect>

        <g className="arrow">
          <g transform="matrix(1, 0, 0, 1, 0.000008, -100)">
            <rect
              x="100"
              y="200"
              width="149.466"
              height="100"
              fill="rgb(216, 216, 216)"
              stroke="rgb(0, 0, 0)"
            ></rect>

            <g transform="matrix(4.05639, 0, 0, 2.883879, 43.408489, 157.03006)">
              <path
                d="m14,22c0-1 1-1 1-1h17c.0488-1 0-5 0-5 .00913-.44725.10907-.84641.523-1.01605s.88906-.0774 1.20945.2348l16,16c.4218.43543.4218,1.12707 0,1.5625l-16,16c-.32038.3122-.79552.40444-1.20945.2348s-.51387-.5688-.523-1.01605v-5h-17.0488c0,0-1,0-1-1 0-6 .0488-14 .0488-20z"
                fill="#a54005"
              ></path>

              <path
                transform="matrix(0,1,1,0,0,0)"
                d="m41.781 15.156c-5.903 0.00132-13.643 0.06118-19.562 0.0625v16.781c0.00101 0.64949-0.50761 1.1856-1.1562 1.2188-1.094 0.05339-4.0576 0.00784-4.625 0l15.562 15.562 15.531-15.562h-4.5312c-0.67317 1.7e-4 -1.2189-0.54558-1.2188-1.2188v-16.844z"
                fill="url(#b)"
              ></path>

              <path
                d="m17 41c-1.0312-0.90625-1-17 0-18s14.11 0.12155 15 0.09375c3-0.09375 1-4.0938 3-3.0938 3 2 12 11 12 12s-9 10-12 12c-2 1 0-3-3-3.0938-0.93544-0.02923-14.031 1.1875-15 0.09375z"
                fill="url(#c)"
              ></path>

              <path
                d="m35 19.973c3 2 12 11 12 12s-5.4591 7.0265-8.5022 9.0265c0-0.97347 3.5022-4 3.5022-9 0-4-9-9-7-12.027z"
                fill="url(#d)"
              ></path>

              <path
                d="m16.276 32.035c0.00391-4.2617 0.25-8.5312 0.75-9.0312 0.69815-0.69815 6.176-0.3999 10.188-0.15625 2.7863 0.15267 2.7863 0.15267-0.21374 1.1527-10.479 3.4928-8.3158 16.082-7.9425 17.41-1.0077-0.06258-1.8266-0.17517-2.0312-0.40625-0.51563-0.45313-0.75391-4.707-0.75-8.9688z"
                fill="url(#e)"
              ></path>
            </g>
          </g>

          <ellipse
            stroke="rgb(0, 0, 0)"
            fill="rgb(230, 0, 0)"
            cx="196.037"
            cy="149.474"
            rx="3.963"
            ry="3.963"
          ></ellipse>
        </g>

        <path
          className="path"
          fill="none"
          stroke="rgb(0, 0, 0)"
          d="M 100.055 397.679 C 100.055 397.679 240.57 178.885 400 400 C 559.43 621.115 600 400 600 400"
        ></path>
      </svg>
    </div>
  );
}
