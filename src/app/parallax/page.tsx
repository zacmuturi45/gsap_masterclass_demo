"use client";

import Image from "next/image";
import React, { useRef } from "react";
import { desert_road, lex1, mountain, porsche, road, sky, tree } from "../../../public/assets";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsapEases, lexes } from "../../../public/typeExports";

gsap.registerPlugin(ScrollTrigger);

export default function Parallax() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const banners = document.querySelectorAll(".lexes");
      gsap.defaults({ ease: "none", duration: 3 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".px_two",
          start: "top top",
          end: "+=400px",
          markers: true,
          toggleActions: "restart none none reverse",
          scrub: 2.5,
          pin: true,
        },
      });

      tl.to(".springville", { y: -350 })
        .to(".px_mountain", { y: -200, filter: "brightness(0.5)" }, 0)
        .to(".px_road", { y: -50, filter: "brightness(0.1)" }, 0);

      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".px_four",
          start: "top top",
          end: "+=500px",
          toggleActions: "restart none none reverse",
          pin: true,
        },
        defaults: { duration: 3, ease: "none" },
      });
      tl2.to(".porsche", { y: "-100vh", ease: "none" }).to(
        ".tree",
        {
          filter: "brightness(1)",
        },
        "<"
      );

      banners.forEach((banner, index) => {
        const image = banner.querySelector(".lexus");
        const headers = banner.querySelectorAll("h1, h2");

        const banner_timeline = gsap.timeline();

        const anim = banner_timeline
          .from(image, {
            scale: 0.95,
            duration: 1.5,
          })
          .from(
            headers,
            {
              top: "100%",
              stagger: 0.05,
              duration: 1,
              ease: gsapEases.power2InOut,
            },
            "<"
          );
        // Switch it up by animating image from scale of 0.8

        ScrollTrigger.create({
          trigger: image,
          start: "top 90%",
          animation: anim,
          toggleActions: "restart none none reverse",
        });
      });
    },
    { scope: container }
  );

  return (
    <div className="px_main" ref={container}>
      <div className="px_one"></div>
      <div className="px_two">
        <Image src={sky} width={100} height={100} alt="sky_image" className="px_sky" unoptimized />
        <Image
          src={mountain}
          width={100}
          height={100}
          alt="sky_image"
          className="px_mountain"
          unoptimized
        />
        <h1 className="springville">SPRINGVILLE</h1>
        {/* <Image
          src={hills}
          width={100}
          height={100}
          alt="sky_image"
          className="px_hills"
          unoptimized
        /> */}
        <Image
          src={road}
          width={100}
          height={100}
          alt="sky_image"
          className="px_road"
          unoptimized
        />
      </div>
      <div className="px_three"></div>
      <div className="px_four">
        <Image
          src={desert_road}
          width={100}
          height={100}
          alt="sky_image"
          className="px_desertroad tree"
          unoptimized
        />
        <Image
          src={porsche}
          width={100}
          height={100}
          alt="sky_image"
          className="porsche tree"
          unoptimized
        />
        <Image
          src={tree}
          width={100}
          height={100}
          alt="sky_image"
          className="trees_one tree"
          unoptimized
        />

        <Image
          src={tree}
          width={100}
          height={100}
          alt="sky_image"
          className="trees_two tree"
          unoptimized
        />

        <Image
          src={tree}
          width={100}
          height={100}
          alt="sky_image"
          className="trees_three tree"
          unoptimized
        />
        <Image
          src={tree}
          width={100}
          height={100}
          alt="sky_image"
          className="trees_four tree"
          unoptimized
        />
      </div>
      <div className="px_five"></div>

      <div className="px_six">
        {lexes.map((lx, index) => (
          <div key={index} className="lexes">
            <div className="lex">
              <Image
                src={lx.image}
                width={100}
                height={100}
                alt="lexus"
                className="lexus"
                unoptimized
              />
              <h1>{lx.h1}</h1>
              <h2>{lx.h2}</h2>
            </div>
            <div className="tex" style={{ color: "white" }}>
              {lx.about}
            </div>
          </div>
        ))}
      </div>

      <div className="px_five"></div>
    </div>
  );
}
