"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin, GSDevTools);

export default function SvgFilter() {
  useGSAP(() => {
    gsap.set(".demoWrapper", { opacity: 1 });
    const circles = gsap.utils.toArray(".circles ellipse");
    const tl = gsap.timeline({ repeat: -1 });
    // gsap.set(".tunnels", { opacity: 0 });

    circles.forEach((circle, i) => {
      let start = i / circles.length;
      let circ = circle as SVGCircleElement;
      tl.to(
        circ,
        {
          motionPath: {
            path: ".path",
            align: ".path",
            alignOrigin: [0.5, 0.5],
            start: start,
            end: start + 1,
          },
          ease: "none",
          duration: 3,
        },
        0
      );
    });
  });
  return (
    <div className="motionPath">
      <div className="demoWrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 600">
          <defs>
            <radialGradient
              gradientUnits="userSpaceOnUse"
              cx="133.403"
              cy="100.506"
              r="15.309"
              id="gradient-0"
              gradientTransform="matrix(1.215374, -0.005956, 0.006293, 1.283954, -18.308973, -24.916912)"
            >
              <stop offset="0" stopColor="rgb(226, 112, 112)"></stop>
              <stop offset="1" stopColor="rgb(166, 21, 21)"></stop>
            </radialGradient>

            <filter
              id="drop-shadow-filter-0"
              colorInterpolationFilters="sRGB"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="8"></feGaussianBlur>
              <feOffset dx="6" dy="2"></feOffset>
              <feComponentTransfer result="offsetblur">
                <feFuncA type="linear" slope="1.42"></feFuncA>
              </feComponentTransfer>
              <feFlood floodColor="#0606064d"></feFlood>
              <feComposite in2="offsetblur" operator="in"></feComposite>
              <feMerge>
                <feMergeNode></feMergeNode>
                <feMergeNode in="SourceGraphic"></feMergeNode>
              </feMerge>
            </filter>

            <radialGradient
              gradientUnits="userSpaceOnUse"
              cx="131.538"
              cy="98.379"
              r="15.309"
              id="gradient-1"
              gradientTransform="matrix(1.215374, -0.005956, 0.006293, 1.283954, 56.889261, -25.530315)"
            >
              <stop offset="0" stopColor="rgb(150, 226, 112)"></stop>
              <stop offset="1" stopColor="rgb(7, 92, 9)"></stop>
            </radialGradient>

            <filter
              id="filter-1"
              colorInterpolationFilters="sRGB"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="8"></feGaussianBlur>
              <feOffset dx="6" dy="2"></feOffset>
              <feComponentTransfer result="offsetblur">
                <feFuncA type="linear" slope="1.42"></feFuncA>
              </feComponentTransfer>
              <feFlood floodColor="#0606064d"></feFlood>
              <feComposite in2="offsetblur" operator="in"></feComposite>
              <feMerge>
                <feMergeNode></feMergeNode>
                <feMergeNode in="SourceGraphic"></feMergeNode>
              </feMerge>
            </filter>

            <radialGradient
              gradientUnits="userSpaceOnUse"
              cx="128.356"
              cy="101.906"
              r="15.309"
              id="gradient-2"
              gradientTransform="matrix(1.215374, -0.005956, 0.006293, 1.283954, 125.50193, -17.226482)"
            >
              <stop offset="0" stopColor="rgb(112, 137, 226)"></stop>
              <stop offset="1" stopColor="rgb(21, 27, 166)"></stop>
            </radialGradient>

            <filter
              id="filter-2"
              colorInterpolationFilters="sRGB"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="8"></feGaussianBlur>
              <feOffset dx="6" dy="2"></feOffset>
              <feComponentTransfer result="offsetblur">
                <feFuncA type="linear" slope="1.42"></feFuncA>
              </feComponentTransfer>
              <feFlood floodColor="#0606064d"></feFlood>
              <feComposite in2="offsetblur" operator="in"></feComposite>
              <feMerge>
                <feMergeNode></feMergeNode>
                <feMergeNode in="SourceGraphic"></feMergeNode>
              </feMerge>
            </filter>

            <radialGradient
              gradientUnits="userSpaceOnUse"
              cx="129.346"
              cy="95.484"
              r="15.309"
              id="gradient-3"
              gradientTransform="matrix(1.215374, -0.005956, 0.006293, 1.283954, 202.60154, -29.888226)"
            >
              <stop offset="0" stopColor="rgb(112, 226, 210)"></stop>
              <stop offset="1" stopColor="rgb(10, 130, 114)"></stop>
            </radialGradient>

            <filter
              id="filter-3"
              colorInterpolationFilters="sRGB"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="8"></feGaussianBlur>
              <feOffset dx="6" dy="2"></feOffset>
              <feComponentTransfer result="offsetblur">
                <feFuncA type="linear" slope="1.42"></feFuncA>
              </feComponentTransfer>
              <feFlood floodColor="#0606064d"></feFlood>
              <feComposite in2="offsetblur" operator="in"></feComposite>
              <feMerge>
                <feMergeNode></feMergeNode>
                <feMergeNode in="SourceGraphic"></feMergeNode>
              </feMerge>
            </filter>

            <filter
              id="drop-shadow-filter-1"
              colorInterpolationFilters="sRGB"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="7"></feGaussianBlur>
              <feOffset dx="6" dy="-1"></feOffset>
              <feComponentTransfer result="offsetblur">
                <feFuncA type="linear" slope="1.4"></feFuncA>
              </feComponentTransfer>
              <feFlood floodColor="rgba(0,0,0,0.3)"></feFlood>
              <feComposite in2="offsetblur" operator="in"></feComposite>
              <feMerge>
                <feMergeNode></feMergeNode>
                <feMergeNode in="SourceGraphic"></feMergeNode>
              </feMerge>
            </filter>

            <filter
              id="filter-4"
              colorInterpolationFilters="sRGB"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="7"></feGaussianBlur>
              <feOffset dx="6" dy="-1"></feOffset>
              <feComponentTransfer result="offsetblur">
                <feFuncA type="linear" slope="1.4"></feFuncA>
              </feComponentTransfer>
              <feFlood floodColor="rgba(0,0,0,0.3)"></feFlood>
              <feComposite in2="offsetblur" operator="in"></feComposite>
              <feMerge>
                <feMergeNode></feMergeNode>
                <feMergeNode in="SourceGraphic"></feMergeNode>
              </feMerge>
            </filter>

            <linearGradient
              gradientUnits="userSpaceOnUse"
              x1="358.695"
              y1="300"
              x2="358.695"
              y2="387.069"
              id="gradient-4"
            >
              <stop offset="0" stopColor="rgb(0% 0% 0%)"></stop>
              <stop offset="1" stopColor="rgb(0% 0% 0%)"></stop>
            </linearGradient>
          </defs>

          <path
            fill="none"
            strokeWidth="4px"
            stroke="rgb(144, 144, 144)"
            d="M 179.483 340.208 C 179.483 340.208 258.071 440.571 348.48 340.541 C 438.889 240.511 538.18 347.609 538.18 347.609"
            className="pathShadow"
          ></path>

          <path
            fill="none"
            strokeWidth="5px"
            stroke="rgb(223, 223, 223)"
            d="M 179.346 342.364 C 179.346 342.364 257.934 442.727 348.343 342.697 C 438.752 242.667 538.043 349.765 538.043 349.765"
            className="path"
          ></path>

          <g className="circles" transform="matrix(1, 0, 0, 1, 152.508545, 111.679077)">
            <ellipse
              fill="url(#gradient-0)"
              filter="url(#drop-shadow-filter-0)"
              cx="144.458"
              cy="103.333"
              rx="19.656"
              ry="19.656"
            ></ellipse>
            <ellipse
              fill="url(#gradient-1)"
              filter="url(#filter-1)"
              cx="219.656"
              cy="102.72"
              rx="19.656"
              ry="19.656"
            ></ellipse>
            <ellipse
              fill="url(#gradient-2)"
              filter="url(#filter-2)"
              cx="288.269"
              cy="111.024"
              rx="19.656"
              ry="19.656"
            ></ellipse>
            <ellipse
              fill="url(#gradient-3)"
              filter="url(#filter-3)"
              cx="365.369"
              cy="98.362"
              rx="19.656"
              ry="19.656"
            ></ellipse>
          </g>

          <path
            className="tunnels"
            fill="rgb(255, 255, 255)"
            filter="url(#drop-shadow-filter-1)"
            style={{
              transformBox: "fill-box",
              transformOrigin: "50% 50%",
            }}
            d="M 122.706 240.22 L 237.885 291.201 C 212.652 282.65 163.546 384.252 184.052 391.201 L 65.857 340.097 L 122.706 240.22 Z"
            transform="matrix(0.963295, 0.268444, -0.268444, 0.963295, -0.000004, -0.000005)"
          ></path>

          <path
            className="tunnels"
            fill="rgb(255, 255, 255)"
            filter="url(#filter-4)"
            style={{
              transformBox: "fill-box",
              transformOrigin: "50% 50%",
            }}
            d="M 534.68 454.24 L 649.859 403.259 C 624.626 411.81 575.52 310.208 596.026 303.259 L 477.831 354.363 L 534.68 454.24 Z"
            transform="matrix(-0.432836, -0.901473, 0.901473, -0.432836, 0.000014, 0.000006)"
          ></path>
        </svg>
      </div>
    </div>
  );
}
