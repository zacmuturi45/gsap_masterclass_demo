"use client";

import Image from "next/image";
import React, { useRef } from "react";
import { front, toy } from "../../../public/assets";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import { gsapEases } from "../../../public/typeExports";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
export default function ScrollPosition() {
  const container = useRef<HTMLDivElement>(null);
  const sections: { color: string; class: string }[] = [
    { color: "dodgerblue", class: "fullscreens" },
    { color: "salmon", class: "fullscreens" },
    { color: "green", class: "fullscreens" },
    { color: "purple", class: "fullscreens" },
    { color: "maroon", class: "fullscreens" },
  ];
  const navColors: string[] = ["#00BFFF", "#FFA07A", "#90EE90", "#EE82EE", "#FF6347"];

  const colors = ["#00BFFF", "#FFA07A", "#90EE90", "#EE82EE", "#FF6347"];

  useGSAP(
    () => {
      const sections = gsap.utils.toArray(".fullscreens");
      gsap.set(sections, {
        backgroundColor: gsap.utils.wrap(colors),
      });

      const jump = document.querySelector(".jump");

      const tl = gsap.timeline();

      tl.from(".fronto", { scale: 0, duration: 2, ease: gsapEases.power0InOut }).to(".fronto", {
        rotation: 360,
        duration: 2,
      });

      const jumpSection = ScrollTrigger.create({
        trigger: "#monsters",
        animation: tl,
        start: "top top",
        scrub: true,
        pin: true,
      });

      jump?.addEventListener("click", () =>
        gsap.fromTo(
          window,
          { scrollTo: jumpSection.start },
          { scrollTo: jumpSection.end, duration: 1, ease: "back" }
        )
      );

      sections.forEach((section, index) => {
        const sect = section as HTMLDivElement;
        // console.log(section, navColors[index]);
        ScrollTrigger.create({
          trigger: sect,
          start: "top 70px",
          end: "bottom 70px",
          markers: true,
          animation: gsap.to(".nav_temp", {
            backgroundColor: navColors[index],
            immediateRender: false,
          }),
          toggleActions: "restart none none reverse",
        });
      });
    },
    { scope: container }
  );

  return (
    <div className="scrollTo_main" ref={container}>
      <div className="nav_temp">
        <p className="jump">Home</p>
        <p>About</p>
        <p>Resources</p>
        <p>How to</p>
        <p>Contact</p>
      </div>
      {sections.map((item, index) => (
        <div key={index} className={item.class} id={`section_${index}-${index}`}>
          <h1>{item.color}</h1>
        </div>
      ))}
      <div id="monsters" className="fullscreens">
        <Image src={front} width={500} height={500} alt="front" className="fronto" />
      </div>
      <div className="fullscreens"></div>
      <div className="fullscreens"></div>
      <div className="fullscreens"></div>
    </div>
  );
}
