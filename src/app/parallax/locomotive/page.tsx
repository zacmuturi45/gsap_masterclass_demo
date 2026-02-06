"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function LcScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!circleRef.current) return;

      // Get circle's starting position
      const circleRect = circleRef.current.getBoundingClientRect();
      const circleStartX = circleRect.left + circleRect.width;
      const circleStartY = circleRect.top + circleRect.height / 2;

      // Get viewport center
      const centerX = window.innerWidth;
      const centerY = window.innerHeight / 2;

      // Calculate distance to move
      const moveX = centerX - circleStartX;
      const moveY = centerY - circleStartY;

      // Calculate scale needed to cover screen
      // Use diagonal of viewport to ensure full coverage
      const diagonal = Math.sqrt(window.innerWidth ** 2 + window.innerHeight ** 2);
      const circleSize = 100; // Current circle size
      const finalScale = (diagonal * 2) / circleSize;

      // Create timeline
      const tl = gsap.timeline();

      tl.to(".circle", {
        x: moveX,
        y: moveY,
        duration: 1,
        ease: "power2.inOut",
      })
        .to(".circle", {
          scale: finalScale,
          duration: 1,
          ease: "power2.inOut",
        })
        .set(".words", { opacity: 1, duration: 5 }, "+=0.5")
        .from(".headings h1", { xPercent: -100, opacity: 0, duration: 1 })
        .from(".headings h2", { xPercent: 100, opacity: 0, duration: 1 }, "<+0.25")
        .from(".logo", { scale: 0.3, opacity: 0, duration: 0.5 }, "<+0.25")
        .to(".headings h1", { y: -100, opacity: 0, duration: 0.5 }, "<+0.5")
        .to(".headings h2", { y: 100, opacity: 0, duration: 0.5 }, "<")
        .set(".rotator", { opacity: 1 }, "<")
        .from(".rotator h1", { opacity: 0, scale: 0, stagger: 1 }, "<")
        .from(".rotator h1", { opacity: 0, scale: 2, stagger: 1 }, "<+1");
    },
    { scope: scrollRef, dependencies: [] }
  );

  return (
    <div className="loco_main" ref={scrollRef}>
      <div className="loco_container">
        <div className="circle" ref={circleRef}></div>
        <div className="logo">
          <div className="circles"></div>
          <div className="circles"></div>
          <div className="circles"></div>
          <div className="circles"></div>
          <div className="circles"></div>
          <div className="circles"></div>
          <div className="circles"></div>
          <div className="circles"></div>
          <div className="circles"></div>
        </div>
        <div className="words">
          <div className="headings">
            <h1>The Company</h1>
            <h2>Welcome to this site</h2>
          </div>
          <div className="rotator">
            <h1>Our mission is to be the best</h1>
            <h1>Our values align with your values</h1>
            <h1>We have integrity and honor</h1>
            <h1>Our customers are extremely satisfied</h1>
            <h1>There is no competition</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
