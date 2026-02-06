"use client";

import React, { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { buttonArray, commandObj, commands, gsapEases } from "../../../../../public/typeExports";
import { Buttons } from "../../Types/gsap";

gsap.registerPlugin(SplitText);

export default function SplitByLines() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const split = (val: string): SplitText => {
        const sp = new SplitText(val, {
          type: "lines",
          linesClass: `line_${val}`,
        });

        return sp;
      };

      const maskedSlide = split(".text");
      const lineStaggerFade = split(".lineStaggerText");
      const lineWipeSplit = split(".lineWipeText");
      const lineWordsOpacitySplit = new SplitText(".linesWordsOpacityText", {
        type: "lines,chars",
        linesClass: "line",
        charsClass: "char",
      });

      maskedSlide.lines.forEach((line) => {
        const htmlLine = line as HTMLElement;
        const wrapper = document.createElement("div");
        wrapper.style.overflow = "hidden";
        htmlLine.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);
      });

      // 1. Animate lines sliding up

      const basicSplitLineAnimation = gsap.from(maskedSlide.lines, {
        y: "100%",
        duration: 1.5,
        stagger: 0.15,
        ease: gsapEases.power4Out,
      });

      // 2.Lines stagger fade-in

      const lineStaggerFadeIn = gsap.from(lineStaggerFade.lines, {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: gsapEases.power2Out,
        delay: 0.5,
      });

      // 3. Line Wipe Reveal (Left to Right)

      gsap.set(".lineWipeText", { overflow: "hidden" });

      const lineWipeReveal = gsap.from(lineWipeSplit.lines, {
        x: "-100%",
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: gsapEases.power3InOut,
        delay: 1,
      });

      // 4. Lines & Chars

      const combined = new SplitText(".linesCharsText", {
        type: "lines, chars",
        linesClass: "line",
        charsClass: "char",
      });

      const tl = gsap.timeline({ delay: 1.5 });

      const linesCharsRevealAnimation = tl
        .from(combined.lines, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        })
        .from(
          combined.chars,
          {
            scale: 0,
            duration: 0.4,
            stagger: 0.01,
            ease: "back.out(1.2)",
          },
          "-=0.4"
        );

      // 5. Lines & Chars Opacity Reveal

      const lw = gsap.timeline();
      //Animate lines sliding in
      lw.from(lineWordsOpacitySplit.lines, {
        x: "-25%",
        duration: 1.4,
        stagger: 0.15,
        ease: gsapEases.power3InOut,
        scrollTrigger: {
          trigger: ".box2",
        },
      });

      // Animate gradient mask (reveals left to right)
      lw.from(
        lineWordsOpacitySplit.chars,
        {
          opacity: 0.2,
          duration: 0.075,
          stagger: 0.015,
          ease: "cubic-bezier(0.97,-0.67,0.07,0.45)",
        },
        "0.45" // Start after 0.2 seconds of the previous animation beginning
      );

      const lwanimation = lw;

      const buttonMap = new Map<
        string,
        {
          animation: gsap.core.Tween | gsap.core.Timeline;
          command: string;
        }
      >();

      const animationConfigs = [
        { id: "basicLines", animation: basicSplitLineAnimation },
        { id: "lineStaggerFadeIn", animation: lineStaggerFadeIn },
        { id: "lineWipeReveal", animation: lineWipeReveal },
        { id: "linesCharsReveal", animation: linesCharsRevealAnimation },
        { id: "linesWordsOpacityReveal", animation: lwanimation },
      ];

      animationConfigs.forEach(({ id, animation }) => {
        buttonMap.set(id, { animation, command: "restart" });
      });

      buttonArray.forEach((item: Buttons) => {
        const buttonId = `split_by_lines_${item.toLowerCase()}`;
        buttonMap.set(buttonId, { animation: basicSplitLineAnimation, command: commandObj[item] });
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
      };
    },
    { scope: container }
  );

  return (
    <div className="split_by_lines_container" ref={container}>
      <div className="boxed">
        <div className="modular_controls">
          <button id="basicLines">Replay</button>
          <h4>🎯 Basic Split By Lines</h4>
        </div>
        <p className="text styled">
          The creative process - A GSAP Masterclass <br />
          Learn how to animate like a pro. <br />
          Weekly animation challenges.
        </p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="lineStaggerFadeIn">Replay</button>
          <h4>🎯 Split By Lines Staggered</h4>
        </div>
        <p className="lineStaggerText styled">
          A new way to animate your projects. <br />
          With less code bundle, less hassle. <br />
          Unlimited techniques.
        </p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="lineWipeReveal">Replay</button>
          <h4>🎯 Line Wipe Split</h4>
        </div>
        <p className="lineWipeText styled">
          A new way to animate your projects. <br />
          With less code bundle, less hassle. <br />
          Unlimited techniques.
        </p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="linesCharsReveal">Replay</button>
          <h4>🎯 Split by Lines & Chars</h4>
        </div>
        <p className="linesCharsText styled">
          A new way to animate your projects. <br />
          With less code bundle, less hassle. <br />
          Unlimited techniques.
        </p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="linesWordsOpacityReveal">Replay</button>
          <h4>🎯 Split by Lines & Chars</h4>
        </div>
        <p className="linesWordsOpacityText styled">
          conjugaison de tous l&apos;expérience. <br />
          marqueurs une marque de <br />
          battre fabrique et générer
        </p>
      </div>
    </div>
  );
}
