"use client";

import React, { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { buttonArray, commandObj } from "../../../../../public/typeExports";
import { Buttons } from "../../Types/gsap";

gsap.registerPlugin(SplitText);

export default function TextReveal() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const textElement = container.current?.querySelector(".text");

      if (!textElement) return;

      gsap.set(".text", {
        overflow: "hidden",
      });

      const split = new SplitText(".text", {
        type: "chars",
        charsClass: "char",
      });

      const animation = gsap.from(split.chars, {
        y: 100,
        rotateX: -90,
        duration: 1.2,
        stagger: 0.04,
        ease: "back.out(1.7)",
      });

      const handleButtonClick = (e: MouseEvent): void => {
        const target = e.target as HTMLElement;

        buttonArray.forEach((item: Buttons) => {
          const buttonId = `text_reveal_${item.toLowerCase()}`;

          if (target.id === buttonId) {
            const command = commandObj[item];

            switch (command) {
              case "play":
                animation.play();
                break;
              case "pause":
                animation.pause();
                break;
              case "repeat":
                animation.repeat(-1).restart();
                break;
              case "restart":
                animation.restart();
                break;
              case "reverse":
                animation.reverse();
                break;
              default:
                animation.restart();
            }
          }
        });
      };

      document.addEventListener("click", (e) => handleButtonClick(e));

      return () => {
        document.removeEventListener("click", handleButtonClick);
      };
    },
    { scope: container }
  );

  return (
    <div className="split_text_container" ref={container}>
      <p className="text">Creative Works</p>
    </div>
  );
}
