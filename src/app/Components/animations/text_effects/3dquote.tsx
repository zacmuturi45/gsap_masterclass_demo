"use client";

import React, { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { buttonArray, commandObj, commands, gsapEases } from "../../../../../public/typeExports";

gsap.registerPlugin(SplitText);

export default function ThreeDQuote() {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const quote = container.current?.querySelector("#quote") as HTMLElement;
      if (!quote) return;

      // Wait for fonts to load

      document.fonts.ready.then(() => {
        const mySplitText = new SplitText(quote, { type: "words" });

        // Create a timeline with an initial delay of 0.5s, infinite repeat and a delay in-between animations of 1 second. Storing the timeline in a ref allows for later controls like tl.kill(), tl.restart(), tl.reverse()
        const tl = gsap.timeline({ delay: 0.5, repeat: -1, repeatDelay: 1 });

        // Store the timeline in a ref
        timelineRef.current = tl;

        const numWords = mySplitText.words.length;

        gsap.set(quote, {
          transformPerspective: 600,
          perspective: 300,
          transformStyle: "preserve-3d",
          autoAlpha: 1,
        });

        // Helper Functions
        const randomNumber = (min: number, max: number): number => {
          return Math.floor(Math.random() * (1 + max - min) + min);
        };

        const rangeToPercent = (number: number, min: number, max: number): number => {
          return (number - min) / (max - min);
        };

        // === INTRO SEQUENCE ===
        for (let i = 0; i < numWords; i++) {
          tl.from(
            mySplitText.words[i],
            {
              duration: 1.5,
              z: randomNumber(-500, 300),
              opacity: 0,
              rotationY: randomNumber(-40, 40),
            },
            Math.random() * 1.5
          );
        }

        tl.from(
          quote,
          {
            duration: tl.duration(),
            rotationY: 180,
            transformOrigin: "50% 75% 200px",
            ease: gsapEases.power2Out,
          },
          0
        );

        // === PULSE 1: Randomly change z of each word, map opacity to z depth and rotate quote on y axis ===
        for (let i = 0; i < numWords; i++) {
          const z = randomNumber(-50, 50);
          tl.to(
            mySplitText.words[i],
            {
              duration: 0.5,
              z: z,
              opacity: rangeToPercent(z, -50, 50),
            },
            "pulse"
          );
        }
        tl.to(quote, { duration: 0.5, rotationY: 20 }, "pulse");

        // randomly change z of each word, map opacity to z depth and rotate quote on xy axis
        for (let i = 0; i < numWords; i++) {
          const z = randomNumber(-100, 100);
          tl.to(
            mySplitText.words[i],
            {
              duration: 0.5,
              z: z,
              opacity: rangeToPercent(z, -100, 100),
            },
            "pulse2"
          );
        }
        tl.to(quote, { duration: 0.5, rotationX: -35, rotationY: 0 }, "pulse2");

        // === RESET: Back to normal ===
        tl.to(mySplitText.words, { duration: 0.5, z: 0, opacity: 1 }, "reset");
        tl.to(quote, { rotationX: 0, rotationY: 0 }, "reset");
        tl.add("explode", "+=2");

        for (let i = 0; i < numWords; i++) {
          tl.to(
            mySplitText.words[i],
            {
              duration: 0.2,
              z: randomNumber(360, 720),
              rotationX: randomNumber(-360, 360),
              rotationY: randomNumber(-360, 360),
            },
            "explode+=" + Math.random() * 2
          );
        }

        const buttonMap = new Map<
          string,
          {
            animation: gsap.core.Tween | gsap.core.Timeline;
            command: string;
          }
        >();

        buttonArray.forEach((item: Buttons) => {
          const buttonId = `three_d_quote_${item.toLowerCase()}`;
          buttonMap.set(buttonId, { animation: tl, command: commandObj[item] });
        });

        const handleButtonClick = (e: MouseEvent): void => {
          const target = e.target as HTMLElement;
          const entry = buttonMap.get(target.id);

          if (entry) {
            commands(entry.command, entry.animation);
          }
        };

        document.addEventListener("click", (e) => handleButtonClick(e));

        return () => {
          document.removeEventListener("click", handleButtonClick);
          mySplitText.revert();
        };
      });
    },
    { scope: container }
  );

  return (
    <div className="three_d_container" ref={container}>
      <div id="quote" className="quote">
        Deadlines are looming. You've got to deliver something that looks amazing, packed with lots
        of whiz-bang effects that run smoothly on various machines. No time to reinvent the wheel.
        You need a reliable tool set that helps you live up to your reputation as a coding Rock
        Star.
      </div>
    </div>
  );
}
