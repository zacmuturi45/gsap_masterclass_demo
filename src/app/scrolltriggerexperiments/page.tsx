"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { car, wheel } from "../../../public/assets";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { gsapEases } from "../../../public/typeExports";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function ScrollTriggerExperiments() {
  const container = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    const initLenis = async () => {
      const Lenis = (await import("lenis")).default;

      const lenis = new Lenis({
        duration: 1.2, // scroll duration
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easing function
        orientation: "vertical", // vertical or horizontal
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      });

      lenisRef.current = lenis;

      // Sync Lenis with GSAP ScrollTrigger
      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000); // convert to milliseconds
      });

      gsap.ticker.lagSmoothing(0);
    };

    initLenis();

    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
    };
  }, []);

  useGSAP(
    () => {
      const el = document.querySelector(".cars_container");
      const car = document.querySelector(".car_div");

      if (!el || !car) return;
      const rect = el.getBoundingClientRect();
      const carRect = car.getBoundingClientRect();
      const el_width: number = rect.width - carRect.width;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".car_div",
          start: "top 50%",
          end: "bottom 50%",
          scrub: 1,
          pin: true,
          pinSpacing: true,
          markers: true,
        },
      });

      const containers = document.querySelectorAll(".containers"); // Brings back a NodeList object which is like an array-like list of DOM elements, but it is not a true javascript arrray. You can still use array methods like .length and array[0] to get the element by index.
      const totalContainers = containers.length;

      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".stx_two",
          start: "top top",
          end: `+=${totalContainers * 100}%`, // totalContainers = 4, so this will evaulate to 400%. So the pin will unpin at 400% the length of one container.
          pin: true,
          scrub: 1,
          markers: true,
        },
      });

      tl.to(".car_div", { x: el_width, duration: 3, ease: "none" }).to(
        ".wheely",
        {
          duration: 3,
          rotation: 1600,
          ease: "none",
        },
        "<"
      );

      tl2.to(".containers", {
        y: `-${(totalContainers - 1) * 100}vh`, // Moves all containers 300vh up so that the last one aligns with container_one and the animation unpins
        duration: 3,
        ease: "none",
        stagger: 0,
      });
    },
    { scope: container }
  );
  return (
    <div className="stx_main" ref={container}>
      {/* Car Animation with Pin */}

      <div className="stx_one">
        <div className="spacer"></div>
        <div className="cars_container">
          <div className="car_div">
            <Image src={car} width={100} height={100} alt="car_image" className="cars_svg" />
            <Image
              src={wheel}
              width={100}
              height={100}
              alt="car_image"
              className="wheely wheel_one_svg"
            />
            <Image
              src={wheel}
              width={100}
              height={100}
              alt="car_image"
              className="wheely wheel_two_svg"
            />
          </div>
        </div>
      </div>

      {/* Two boxes animation with pin */}
      <div className="stx_two">
        <div className="container_one"></div>
        <div className="container_two">
          <div className="containers" style={{ backgroundColor: "red" }}></div>
          <div className="containers" style={{ backgroundColor: "blue" }}></div>
          <div className="containers" style={{ backgroundColor: "green" }}></div>
          <div className="containers" style={{ backgroundColor: "yellow" }}></div>
        </div>
      </div>

      {/* Pin spacing */}
      <div className="stx_three"></div>
    </div>
  );
}
