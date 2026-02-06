"use client";

import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { gsapEases } from "../../../public/typeExports";
gsap.registerPlugin(ScrollTrigger);

export default function ToggleAnimations() {
  const container = useRef<HTMLDivElement>(null);
  const sectionColors: string[] = ["#6a161E", "#124559", "#598392", "#AEC3B0", "#EFF6E0"];
  const numArray: string[] = ["One", "Two", "Three", "Four", "Five"];
  useGSAP(
    () => {
      // Set background colors
      gsap.set(".section", {
        backgroundColor: (index) => sectionColors[index],
      });

      const sections = gsap.utils.toArray<HTMLElement>(".section");
      const menu_items = gsap.utils.toArray<HTMLElement>(".menu_item");

      sections.forEach((section, index) => {
        const sect = section as HTMLDivElement;
        const tl = gsap.timeline({ paused: true });
        const menuItem = menu_items[index];
        tl.to(menuItem, {
          color: sectionColors[index],
          scale: 1.2,
          fontWeight: 700,
          duration: 0.3,
          ease: gsapEases.power2Out,
        })
          .to(
            menuItem.querySelector(".indicator"),
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.3,
              ease: gsapEases.power2Out,
            },
            0
          )
          .to(
            menuItem.querySelector(".dot"),
            {
              scale: 1.5,
              backgroundColor: sectionColors[index],
              duration: 0.3,
              ease: gsapEases.backOut,
            },
            0
          );

        ScrollTrigger.create({
          trigger: sect,
          start: "top center",
          end: "bottom center",
          animation: tl,
          markers: true,
          onToggle: (self) => self.animation?.reversed(!self.isActive),
        });
      });
    },
    { scope: container }
  );
  return (
    <div className="toggleAnimations" ref={container}>
      <div className="toggle_container">
        <div className="menu">
          {numArray.map((item, i) => (
            <div key={i} className={`menu_item one${i + 1}`}>
              <div className="dot"></div>
              <span>{item}</span>
              <div className="indicator"></div>
            </div>
          ))}
        </div>

        {numArray.map((item, i) => (
          <div key={i} className={`section section${i + 1}`}>
            <h1>{item}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}
