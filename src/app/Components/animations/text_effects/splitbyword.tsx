"use client";

import React, { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { buttonArray, commandObj, commands, gsapEases } from "../../../../../public/typeExports";
import { Buttons } from "../../Types/gsap";

gsap.registerPlugin(SplitText);

export default function SplitByWord() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".text", {
        willChange: "transform",
        overflow: "hidden",
      });

      //   const split = new SplitText(".text", {
      //     type: "words",
      //     wordsClass: "word",
      //   });

      const splitCharsWords = new SplitText(".words_characters_text", {
        type: "words, chars",
        wordsClass: "wordsChars",
        charsClass: "charsWords",
      });

      const tl = gsap.timeline();
      const wordsCharsAnimation = tl
        .from(splitCharsWords.words, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
        })
        .from(
          splitCharsWords.chars,
          {
            scale: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "back.out(2)",
          },
          "-=0.4"
        ); // Overlap animations

      const split = (val: string): SplitText => {
        const sp = new SplitText(val, {
          type: "words",
          wordsClass: `word_${val}`,
        });

        return sp;
      };

      const animation = gsap.from(split(".text").words, {
        y: 100,
        rotateX: -90,
        duration: 1.4,
        stagger: 0.15,
        ease: gsapEases.power3Out,
        force3D: true,
      });

      const centerOutAnimation = gsap.from(split(".center_out_text").words, {
        opacity: 0,
        scale: 0,
        duration: 0.8,
        stagger: {
          from: "center",
          each: 0.1,
        },
        ease: gsapEases.power3Out,
      });

      const menuItemsAnimation = gsap.from(split(".menu_items_text").words, {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: gsapEases.power3Out,
      });

      const quoteWordReveal = gsap.from(split(".quote_word_text").words, {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: gsapEases.power3Out,
        delay: 0.5, // wait before starting
      });

      const buttonMap = new Map<
        string,
        {
          animation: gsap.core.Tween | gsap.core.Timeline;
          command: string;
        }
      >();

      const animationConfigs = [
        { id: "basic_word_reveal", animation },
        { id: "center_out_word_reveal", animation: centerOutAnimation },
        { id: "menu_items_word_reveal", animation: menuItemsAnimation },
        { id: "quote_word_reveal", animation: quoteWordReveal },
        { id: "words_characters_reveal", animation: wordsCharsAnimation },
      ];

      animationConfigs.forEach(({ id, animation }) => {
        buttonMap.set(id, { animation, command: "restart" });
      });

      buttonArray.forEach((item: Buttons) => {
        const buttonId = `split_by_word_${item.toLowerCase()}`;
        buttonMap.set(buttonId, { animation, command: commandObj[item] });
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
    <div className="split_by_word_container" ref={container}>
      <div className="boxed">
        <div className="modular_controls">
          <button id="basic_word_reveal">Replay</button>
          <h4>🎯 Basic word Reveal</h4>
        </div>
        <p className="text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="center_out_word_reveal">Replay</button>
          <h4>🎯 Center Out word Reveal</h4>
        </div>
        <p className="center_out_text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="menu_items_word_reveal">Replay</button>
          <h4>🎯 Menu Items word Reveal</h4>
        </div>
        <p className="menu_items_text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="quote_word_reveal">Replay</button>
          <h4>🎯 Menu Items word Reveal</h4>
        </div>
        <p className="quote_word_text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="words_characters_reveal">Replay</button>
          <h4>🎯 Words + Characters Reveal</h4>
        </div>
        <p className="words_characters_text styled">The Creative Process</p>
      </div>
    </div>
  );
}
