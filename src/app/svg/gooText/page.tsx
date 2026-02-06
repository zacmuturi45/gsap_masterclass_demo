"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { ChangeEvent, useState } from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

import { Draggable } from "gsap/Draggable";
import { GSDevTools } from "gsap/GSDevTools";
import Image from "next/image";
import { greenlantern } from "../../../../public/assets";
gsap.registerPlugin(DrawSVGPlugin, Draggable);
interface ValueObj {
  blur: number;
  alpha4: number;
  alpha5: number;
}

export default function SvgFilter() {
  const [valueObj, setValueObj] = useState<ValueObj>({ blur: 0, alpha4: 0, alpha5: 0 });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const id = e.target.id;
    setValueObj((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  useGSAP(() => {
    gsap.set("g rect, g ellipse, path", { fill: "#ff0095" });

    // Filters
    const blurFilter = document.querySelector("#blurFilter");
    const colorMatrix = document.querySelector("#colorMatrix");

    // Sliders
    const inputBlur = document.querySelector("#blur");
    const inputAlpha4 = document.querySelector("#alpha4");
    const inputAlpha5 = document.querySelector("#alpha5");

    // Matrix Values
    const baseMatrix = "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0";
    let alpha4 = 11;
    let alpha5 = -6;

    // Create  new matrix based on values of sliders
    function updateMatrix() {
      let newMatrix = `${baseMatrix} ${alpha4} ${alpha5}`;
      colorMatrix?.setAttribute("values", newMatrix);
    }

    inputBlur?.addEventListener("input", (e) => {
      const target = e.target as HTMLInputElement;
      blurFilter?.setAttribute("stdDeviation", target.value);
    });

    inputAlpha4?.addEventListener("input", (e) => {
      const target = e.target as HTMLInputElement;
      const int = parseInt(target.value);
      alpha4 = int;
      updateMatrix();
    });

    inputAlpha5?.addEventListener("input", (e) => {
      const target = e.target as HTMLInputElement;
      const int = parseInt(target.value);
      alpha5 = int;
      updateMatrix();
    });

    updateMatrix();
  });
  return (
    <div className="gooText">
      <svg viewBox="0 0 0 0" width={0} height={0}>
        <defs>
          <filter id="goo">
            <feGaussianBlur id="blurFilter" in="SourceGraphic" stdDeviation={3} result="blur" />

            <feColorMatrix
              id="colorMatrix"
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -20"
              result="cm"
            />
          </filter>
        </defs>
      </svg>
      <div className="rangeInput">
        <div className="flute">
          <label htmlFor="range-slider">Blur: {valueObj.blur}</label>
          <input
            type="range"
            id="blur"
            min="0"
            max="20"
            step="1"
            value={valueObj.blur}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </div>
        <div className="flute">
          <label htmlFor="range-slider">Alpha4: {valueObj.alpha4}</label>
          <input
            type="range"
            id="alpha4"
            min="11"
            max="40"
            step="1"
            value={valueObj.alpha4}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </div>
        <div className="flute">
          <label htmlFor="range-slider">Alpha5: {valueObj.alpha5}</label>
          <input
            type="range"
            id="alpha5"
            min="-10"
            max="1"
            step="1"
            value={valueObj.alpha5}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </div>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
        <g transform="matrix(0.605236, 0, 0, 0.594772, 92.340538, 94.752861)" filter="url(#goo)">
          <path
            d="M 97.279 138.741 Q 106.123 138.741 111.818 142.325 Q 117.513 145.91 117.647 152.945 L 117.647 153.749 L 103.778 153.749 L 103.778 153.481 Q 103.778 151.471 102.304 150.131 Q 100.83 148.791 97.815 148.791 Q 94.867 148.791 93.293 149.662 Q 91.718 150.533 91.718 151.806 Q 91.718 153.615 93.862 154.486 Q 96.006 155.357 100.763 156.295 Q 106.324 157.434 109.909 158.673 Q 113.493 159.913 116.173 162.727 Q 118.853 165.541 118.92 170.365 Q 118.92 178.539 113.393 182.492 Q 107.865 186.445 98.619 186.445 Q 87.832 186.445 81.836 182.827 Q 75.839 179.209 75.839 170.03 L 89.842 170.03 Q 89.842 173.514 91.651 174.686 Q 93.46 175.859 97.279 175.859 Q 100.093 175.859 101.936 175.256 Q 103.778 174.653 103.778 172.777 Q 103.778 171.102 101.735 170.264 Q 99.691 169.427 95.068 168.489 Q 89.44 167.283 85.755 165.976 Q 82.07 164.67 79.323 161.655 Q 76.576 158.64 76.576 153.481 Q 76.576 145.91 82.439 142.325 Q 88.301 138.741 97.279 138.741 Z M 138.506 185.641 L 122.158 139.545 L 137.97 139.545 L 147.216 170.365 L 147.484 170.365 L 156.797 139.545 L 171.939 139.545 L 155.658 185.641 Z M 198.695 138.741 Q 205.328 138.741 210.621 140.751 Q 215.914 142.761 219.03 146.68 Q 222.145 150.6 222.145 156.228 L 208.008 156.228 Q 208.008 153.347 205.462 151.571 Q 202.916 149.796 199.298 149.796 Q 194.072 149.796 191.392 152.576 Q 188.712 155.357 188.712 160.449 L 188.712 164.737 Q 188.712 169.829 191.392 172.609 Q 194.072 175.39 199.298 175.39 Q 202.916 175.39 205.462 173.681 Q 208.008 171.973 208.008 169.293 L 197.556 169.293 L 197.556 159.913 L 222.145 159.913 L 222.145 185.641 L 214.507 185.641 L 213.033 181.085 Q 206.735 186.445 196.551 186.445 Q 185.094 186.445 179.332 180.448 Q 173.57 174.452 173.57 162.593 Q 173.57 150.868 180.103 144.804 Q 186.635 138.741 198.695 138.741 Z M 274.411 138.741 Q 281.044 138.741 286.337 140.751 Q 291.63 142.761 294.746 146.68 Q 297.861 150.6 297.861 156.228 L 283.724 156.228 Q 283.724 153.347 281.178 151.571 Q 278.632 149.796 275.014 149.796 Q 269.788 149.796 267.108 152.576 Q 264.428 155.357 264.428 160.449 L 264.428 164.737 Q 264.428 169.829 267.108 172.609 Q 269.788 175.39 275.014 175.39 Q 278.632 175.39 281.178 173.681 Q 283.724 171.973 283.724 169.293 L 273.272 169.293 L 273.272 159.913 L 297.861 159.913 L 297.861 185.641 L 290.223 185.641 L 288.749 181.085 Q 282.451 186.445 272.267 186.445 Q 260.81 186.445 255.048 180.448 Q 249.286 174.452 249.286 162.593 Q 249.286 150.868 255.819 144.804 Q 262.351 138.741 274.411 138.741 Z M 329.643 138.741 Q 341.569 138.741 348.068 144.838 Q 354.567 150.935 354.567 162.593 Q 354.567 174.251 348.068 180.348 Q 341.569 186.445 329.643 186.445 Q 317.717 186.445 311.252 180.381 Q 304.786 174.318 304.786 162.593 Q 304.786 150.868 311.252 144.804 Q 317.717 138.741 329.643 138.741 Z M 329.643 149.796 Q 324.886 149.796 322.407 152.677 Q 319.928 155.558 319.928 160.449 L 319.928 164.737 Q 319.928 169.628 322.407 172.509 Q 324.886 175.39 329.643 175.39 Q 334.4 175.39 336.913 172.509 Q 339.425 169.628 339.425 164.737 L 339.425 160.449 Q 339.425 155.558 336.913 152.677 Q 334.4 149.796 329.643 149.796 Z M 385.143 138.741 Q 397.069 138.741 403.568 144.838 Q 410.067 150.935 410.067 162.593 Q 410.067 174.251 403.568 180.348 Q 397.069 186.445 385.143 186.445 Q 373.217 186.445 366.752 180.381 Q 360.286 174.318 360.286 162.593 Q 360.286 150.868 366.752 144.804 Q 373.217 138.741 385.143 138.741 Z M 385.143 149.796 Q 380.386 149.796 377.907 152.677 Q 375.428 155.558 375.428 160.449 L 375.428 164.737 Q 375.428 169.628 377.907 172.509 Q 380.386 175.39 385.143 175.39 Q 389.9 175.39 392.413 172.509 Q 394.925 169.628 394.925 164.737 L 394.925 160.449 Q 394.925 155.558 392.413 152.677 Q 389.9 149.796 385.143 149.796 Z"
            style={{ textWrap: "nowrap", fill: "rgb(181, 181, 181)" }}
          />
          <rect
            x="74.351"
            y="185.215"
            width="336.908"
            height="42.109"
            style={{ fill: "rgb(181, 181, 181)" }}
          />
          <g transform="matrix(1, 0, 0, 1, -3.893851, -32.969315)">
            <rect
              x="89.513"
              y="257.521"
              width="18.312"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="98.523"
              cy="345.205"
              rx="16.588"
              ry="16.588"
            />
          </g>
          <g transform="matrix(1, 0, 0, 0.826903, 37.494907, 8.49995)">
            <rect
              x="87.279"
              y="262.159"
              width="14.257"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="93.894"
              cy="345.205"
              rx="11.959"
              ry="16.588"
            />
          </g>
          <g transform="matrix(1, 0, 0, 1, 70.777161, -31.75304)">
            <rect
              x="89.513"
              y="257.521"
              width="18.312"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="98.523"
              cy="351.769"
              rx="16.588"
              ry="23.152"
            />
          </g>
          <g transform="matrix(1, 0, 0, 0.536964, 115.614014, 86.788712)">
            <rect
              x="89.513"
              y="257.521"
              width="18.312"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="98.99"
              cy="348.344"
              rx="13.332"
              ry="32.003"
            />
          </g>
          <g transform="matrix(1, 0, 0, 1, 151.467545, -32.423172)">
            <rect
              x="89.513"
              y="257.521"
              width="18.312"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="98.523"
              cy="351.769"
              rx="16.588"
              ry="23.152"
            />
          </g>
          <g transform="matrix(1, 0, 0, 0.826903, 190.952179, -5.658433)">
            <rect
              x="87.279"
              y="262.159"
              width="14.257"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="93.894"
              cy="345.205"
              rx="11.959"
              ry="16.588"
            />
          </g>
          <g transform="matrix(1, 0, 0, 1, 224.051407, -33.745724)">
            <rect
              x="89.513"
              y="257.521"
              width="18.312"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="98.523"
              cy="349.838"
              rx="16.588"
              ry="21.221"
            />
          </g>
          <g transform="matrix(1, 0, 0, 1, 289.05719, -34.401096)">
            <rect
              x="89.513"
              y="257.521"
              width="18.312"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="98.523"
              cy="351.769"
              rx="16.588"
              ry="23.152"
            />
          </g>
          <g transform="matrix(1, 0, 0, 0.826903, 259.093079, -0.019877)">
            <rect
              x="87.279"
              y="262.159"
              width="14.257"
              height="75.382"
              style={{ fill: "rgb(181, 181, 181)" }}
            />
            <ellipse
              style={{ fill: "rgb(181, 181, 181)" }}
              cx="93.894"
              cy="345.205"
              rx="11.959"
              ry="16.588"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
