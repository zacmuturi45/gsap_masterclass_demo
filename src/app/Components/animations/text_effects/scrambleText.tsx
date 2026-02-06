"use client";

import React, { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { buttonArray, commandObj, gsapEases } from "../../../../../public/typeExports";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(TextPlugin);

export default function ScrambleText() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Classic Typewriter
      const tl1 = gsap.timeline();

      tl1.to(".typewriter-text", {
        duration: 3,
        text: {
          value: "Hello, I'm a typewriter effect.",
          delimiter: "",
        },
        ease: "none",
      });

      // 2. Matrix/Hacker Scramble (Manual - doesn't use GSAP)
      const matrixText = "HACKER STYLE REVEAL";
      const matrixElement = document.querySelector(".matrix-text") as HTMLElement;
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890!@#%^&*";

      let iterations = 0;
      const interval = setInterval(() => {
        if (matrixElement) {
          matrixElement.textContent = matrixText
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < iterations) {
                return matrixText[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");
          if (iterations >= matrixText.length) {
            clearInterval(interval);
          }
          iterations += 0.3;
        }
      }, 60);

      // Word Swap Animation (Rotating Headlines)
      const words = ["CREATIVE", "POWERFUL", "STUNNING", "MODERN"];
      let currentIndex = 0;

      const swapWords = () => {
        const nextIndex = (currentIndex + 1) % words.length;
        const wordSwapEl = document.querySelector(".word-swap") as HTMLElement;

        if (wordSwapEl) {
          gsap
            .timeline()
            .to(wordSwapEl, {
              y: 60,
              opacity: 0,
              duration: 0.5,
              ease: gsapEases.power2In,
            })
            .call(() => {
              wordSwapEl.textContent = words[nextIndex];
            })
            .set(wordSwapEl, {
              y: -60,
              opacity: 0,
              duration: 0.0001,
            })
            .to(wordSwapEl, {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: gsapEases.power2Out,
            });
        }

        currentIndex = nextIndex;
      };

      const swapInterval = setInterval(swapWords, 2000);

      // 4. Decode Effect (Binary to Text)
      const decodeText = "https://www.madeinnairobi.com";
      const decodeElement = document.querySelector(".decode-text") as HTMLElement;
      const binaryChars = "01";

      let decodeIterations = 0;
      const decodeInterval = setInterval(() => {
        if (decodeElement) {
          decodeElement.textContent = decodeText
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < decodeIterations) {
                return decodeText[index];
              }
              return binaryChars[Math.floor(Math.random() * binaryChars.length)];
            })
            .join("");
          if (decodeIterations >= decodeText.length) {
            clearInterval(decodeInterval);
          }
          decodeIterations += 0.5;
        }
      }, 50);

      // 5. Character reveal with glitch
      const glitch = new SplitText(".glitch-text", { type: "chars" });

      glitch.chars.forEach((character, index) => {
        const char = character as HTMLElement;
        const i = index as number;
        const tr = gsap.fromTo(
          char,
          {
            opacity: 0,
            x: gsap.utils.random(-20, 20),
            y: gsap.utils.random(-20, 20),
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.1,
            delay: i * 0.05,
            ease: "none",
            repeat: 3,
            yoyo: true,
            repeatDelay: 0.05,
          }
        );
      });
    },
    { scope: container }
  );

  return (
    <div className="scramble_text_container" ref={container}>
      <div className="section">
        <h3 className="label">Classic Typewriter</h3>
        <div className="typeWriterWrapper">
          <span className="typewriter-text"></span>
          <span className="cursor-1">|</span>
        </div>
      </div>

      <div className="section">
        <h3 className="label">Matrix Scramble</h3>
        <p className="matrix-text"></p>
      </div>

      <div className="section">
        <h3 className="label">Word Swap (Rotating)</h3>
        <div className="swapWrapper">
          <span className="prefix">BUILD</span>
          <span className="word-swap">CREATIVE</span>
          <span className="suffix">WEBSITES</span>
        </div>
      </div>

      <div className="section">
        <h3 className="label">Decode Effect</h3>
        <p className="decode-text"></p>
      </div>

      <div className="section">
        <h3 className="label">Glitch Reveal</h3>
        <p className="glitch-text">GLITCH EFFECT</p>
      </div>
    </div>
  );
}
