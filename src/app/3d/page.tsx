"use client";

import { ContextFunc, useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { cloneElement, useEffect, useRef, useState } from "react";
import { galleryData, gsapEases, superheroes } from "../../../public/typeExports";
import Image from "next/image";
import { cabinet, front, lamp, lux, table } from "../../../public/assets";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Myconditions, StaggerConfig } from "../Components/Types/gsap";
import { GSDevTools } from "gsap/GSDevTools";

gsap.registerPlugin(ScrollTrigger, SplitText, GSDevTools);

export default function ThreeD() {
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
      gsap.set(".square", {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        autoAlpha: 0,
      });
      ScrollTrigger.create({
        trigger: ".clippy",
        start: "top top",
        end: "bottom top",
        pin: true,
        scrub: true,
        animation: gsap.to(".square", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          autoAlpha: 1,
        }),
      });
      // gsap.set(".three_text", {
      //   rotationY: 30,
      //   rotationX: 0,
      //   transformStyle: "preserve-3d",
      // });
      // const animation = gsap.to(".three_text", {
      //   rotationX: 360,
      //   duration: 3,
      //   ease: gsapEases.back,
      // });
      // const photos = gsap.utils.toArray(".image_div:not(:first-child)");
      // const details = gsap.utils.toArray(".desktopContentSection2:not(:first-child)");
      // const photos2 = gsap.utils.toArray(".image_div2:not(:first-child)");
      // const textContent = gsap.utils.toArray(".desktopContentSection:not(:first-child)");
      // // Set photos 100 percent of y.
      // gsap.set(photos, {
      //   clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      //   autoAlpha: 0,
      // });
      // ScrollTrigger.create({
      //   trigger: ".gallery",
      //   start: "top top",
      //   end: "bottom bottom",
      //   pin: ".right",
      //   scrub: 1.5,
      // });
      // // Control the animation using ScrollTrigger
      // textContent.forEach((item, index) => {
      //   const txt = item as HTMLDivElement;
      //   const photoArray = photos as HTMLDivElement[];
      //   ScrollTrigger.create({
      //     trigger: txt,
      //     start: "top 80%",
      //     end: "top top",
      //     markers: true,
      //     scrub: true,
      //     animation: gsap.to(photoArray[index], {
      //       clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      //       autoAlpha: 1,
      //       ease: gsapEases.power1Out,
      //     }),
      //   });
      // });
      // const images = photos2 as HTMLDivElement[];
      // gsap.set(images, {
      //   clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      //   autoAlpha: 0,
      // });
      // // ScrollTrigger to pin section
      // ScrollTrigger.create({
      //   trigger: ".gallery2",
      //   start: "top top",
      //   end: "bottom bottom",
      //   pin: ".right2",
      //   scrub: 1.5,
      //   markers: true,
      // });
      // details.forEach((item, index) => {
      //   const section = item as HTMLDivElement;
      //   const header = section.querySelector("h1");
      //   const tl = gsap.timeline({ paused: true });
      //   tl.to(images[index], {
      //     clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      //     autoAlpha: 1,
      //     ease: gsapEases.power1Out,
      //   }).to(
      //     ".gallery2",
      //     {
      //       background: superheroes[index + 1].gradient,
      //       ease: gsapEases.power0InOut,
      //     },
      //     "<"
      //   );
      //   ScrollTrigger.create({
      //     trigger: section,
      //     start: "top 80%",
      //     end: "85% 90%",
      //     animation: tl,
      //     scrub: true,
      //   });
      // });
      // const obj = document.querySelector(".countries");
      // const maps = gsap.utils.toArray(".map");
      // const getScrollWidth = () => {
      //   const scrollWidth = obj?.scrollWidth;
      //   const wd = scrollWidth as number;
      //   return -(wd - window.innerWidth / 1.1);
      // };
      // const tween = gsap.fromTo(
      //   obj,
      //   {
      //     x: () => window.innerWidth,
      //   },
      //   {
      //     x: getScrollWidth,
      //     duration: 3,
      //     ease: "none",
      //   }
      // );
      // ScrollTrigger.create({
      //   trigger: ".countries",
      //   start: "top 20%",
      //   end: `+=${getScrollWidth() * -1}`,
      //   pin: ".countriesWrapper",
      //   scrub: 1.5,
      //   animation: tween,
      //   invalidateOnRefresh: true,
      // });
      // const monaco = gsap.utils.toArray(".monaco");
      // monaco.forEach((country, index) => {
      //   const toScroll = country as HTMLDivElement;
      //   const header = toScroll.querySelector("h2");
      //   const map = maps[index] as HTMLDivElement;
      //   const mapAni = gsap
      //     .timeline({ paused: true })
      //     .from(map, { scale: 0.5, rotation: -20 })
      //     .to(map, { opacity: 1 }, 0);
      //   ScrollTrigger.create({
      //     trigger: header,
      //     start: "left center",
      //     end: "right center",
      //     animation: gsap.to(header, { scale: 0.5, opacity: 0.5 }),
      //     scrub: true,
      //     containerAnimation: tween,
      //     onToggle: (self) => (self.isActive ? mapAni.play() : mapAni.pause(0)),
      //   });
      // });
      // let mm = gsap.matchMedia();
      // const box = document.querySelector(".box");
      // mm.add(
      //   {
      //     isMobile: "(max-width: 580px) and (prefers-reduced-motion: no-preference)", // Will only run if the user has no preferences for reduced motion checked
      //     isDesktop: "(min-width: 581px) and (prefers-reduced-motion: no-preference)",
      //   },
      //   (context) => {
      //     let { isMobile, isDesktop } = context.conditions;
      //     context.add("spinTheBox", () => {
      //       const tl = gsap.timeline();
      //       tl.to(box, {
      //         rotation: 360,
      //         duration: 2,
      //         repeat: isMobile ? 1 : 2,
      //         ease: "none",
      //       }).to(box, { background: isDesktop ? "blue" : "red", ease: "none", duration: 1 });
      //     });
      //     box?.addEventListener("click", context.spinTheBox);
      //     return () => {
      //       box?.removeEventListener("click", context.spinTheBox);
      //     };
      //   }
      // );

      const tl5 = gsap.timeline({ paused: true });

      const init = () => {
        const header = document.querySelector(".spinning_text");
        const original = header?.querySelector("h1");
        const clone = original?.cloneNode(true);
        header?.appendChild(clone as HTMLElement);
        gsap.set(clone as HTMLElement, { yPercent: -100 });
        let duration = 0.5;
        let stagger: StaggerConfig = { each: 0.03, from: "start", ease: "power2" };

        const originalSplit = new SplitText(original as HTMLElement, {
          type: "chars",
          charsClass: "char",
        });

        const cloneSplit = new SplitText(clone as HTMLElement, {
          type: "chars",
          charsClass: "char",
        });

        // Apply gradient styles to both sets of characters
        gsap.set([originalSplit.chars, cloneSplit.chars], {
          backgroundClip: "text",
          webkitBackgroundClip: "text",
          webkitTextFillColor: "transparent",
        });

        gsap.set(originalSplit.chars, {
          backgroundImage: "linear-gradient(90deg, #646464ff, #dcdcdcff)",
        });

        gsap.set(cloneSplit.chars, {
          backgroundImage: "linear-gradient(90deg, #ff6b6b, #feca57)", // Starting gradient for clone
          rotationX: -90,
          opacity: 0,
          transformOrigin: "50% 50% -50",
        });

        tl5
          .to(originalSplit.chars, {
            rotationX: 90,
            duration: duration,
            transformOrigin: "50% 50% -50",
            stagger: stagger,
          })
          .to(
            originalSplit.chars,
            {
              opacity: 0,
              backgroundImage: "linear-gradient(90deg, #4ecdc4, #45b7d1)", // Gradient transition for original
              duration: duration,
              ease: gsapEases.power2In,
              stagger: stagger,
            },
            0
          )
          .to(
            cloneSplit.chars,
            {
              opacity: 1,
              backgroundImage: "linear-gradient(90deg, #646464ff, #dcdcdcff)",
              rotationX: 0,
              duration: duration,
              transformOrigin: "50% 50% -50",
              stagger: stagger,
            },
            0
          );

        ScrollTrigger.create({
          trigger: header,
          start: "top 90%",
          animation: tl5,
          onToggle: (self) => (self.isActive ? tl5.play() : tl5.pause(0)),
        });

        // GSDevTools.create({ animation: tl5 });
      };

      init();

      const al = gsap.timeline();

      const split5 = new SplitText(".p0", {
        type: "words",
        wordsClass: "w0",
      });

      const split6 = new SplitText(".p1", {
        type: "words",
        wordsClass: "w1",
      });

      const tween = gsap.to(split5.words, {
        color: "#ffffffff",
        duration: 10,
        stagger: 1,
      });

      ScrollTrigger.create({
        trigger: ".p0",
        start: "top 95%",
        end: "center 30%",
        animation: tween,
        scrub: true,
        markers: true,
      });

      const anima = (value: HTMLElement): void => {
        if (st.direction == 1) {
          if (value.parentElement?.nodeName === "P") {
            gsap.to(value, { color: "#ffffffff" });
          } else {
            gsap.to(value, { color: "#ff2f2fff" });
          }
        } else {
          gsap.to(value, { color: "#1b1b1bff" });
        }
      };

      split6.words.forEach((word, index) => {
        al.call(anima, [word], index * 1 + 0.01);
      });
      al.set({}, {}, "+=0.01");

      const st = ScrollTrigger.create({
        trigger: ".p1",
        start: "top 95%",
        end: "center 30%",
        animation: al,
        scrub: true,
        markers: true,
      });

      // END
    },
    { scope: container }
  );

  return (
    <div className="three_main" ref={container}>
      {/* <div className="three_container">
        <button id="butt">Spin Me</button>
        <div className="three_text">
          <div>PERSPECTIVE</div>
          <div>PERSPECTIVE</div>
          <div>PERSPECTIVE</div>
        </div>
      </div>

      <div className="gallery">
        <div className="left">
          <div className="desktopContent">
            {galleryData.map((item, index) => (
              <div key={index} className="desktopContentSection">
                <div className="textContainer">
                  <h1>{item.h1}</h1>
                  <p>{item.paragraph}</p>
                  <button className="buy">Buy Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="right">
          <div className="photos">
            <div className="image_div">
              <Image src={lux} width={100} height={100} alt="front" className="img" unoptimized />
            </div>
            <div className="image_div">
              <Image src={table} width={100} height={100} alt="front" className="img" unoptimized />
            </div>
            <div className="image_div">
              <Image src={lamp} width={100} height={100} alt="front" className="img" unoptimized />
            </div>
            <div className="image_div">
              <Image
                src={cabinet}
                width={100}
                height={100}
                alt="front"
                className="img"
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>

      <div className="spacer clippy">
        <div className="square"></div>
      </div>

      <div className="gallery2">
        <div className="left2">
          <div className="desktopContent2">
            {superheroes.map((item, index) => (
              <div key={index} className="desktopContentSection2">
                <div className="textContainer2">
                  <h1 className="headline">{item.h1}</h1>
                  <p>{item.paragraph}</p>
                  <button className="buy2">Choose {item.h1}</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="right2">
          <div className="photos2">
            {superheroes.map((item, index) => (
              <div key={index} id={`${item.h1.slice(0, 2)}${index}`} className="image_div2">
                <Image
                  src={item.image}
                  width={100}
                  height={100}
                  alt="front"
                  className="img2"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </div> */}

      <div className="spacer">SPACER</div>

      {/* <div className="clip_path">
        <div className="rect"></div>
      </div> */}

      {/* <div className="countriesWrapper">
        <div className="countries">
          <div className="monaco">
            <h2>Monaco</h2>
          </div>
          <span className="sep"></span>
          <div className="monaco">
            <h2>Great Britain</h2>
          </div>
          <span className="sep"></span>
          <div className="monaco">
            <h2>Hungary</h2>
          </div>
          <span className="sep"></span>
          <div className="monaco">
            <h2>Netherlands</h2>
          </div>
          <span className="sep"></span>
          <div className="monaco">
            <h2>Japan</h2>
          </div>
        </div>

        <div className="maps">
          <div className="map">Monaco</div>
          <div className="map">
            Great
            <br />
            Britain
          </div>
          <div className="map">Hungary</div>
          <div className="map">Netherlands</div>
          <div className="map">Japan</div>
        </div>
      </div> */}

      <div className="spacer">SPACER</div>

      <div className="spinning_text">
        <h1>Smooth animations</h1>
      </div>

      <div className="spacer">SPACER</div>

      <div className="scroll_text_container">
        <div className="scroll_text_reveal">
          <h2>Basic Mode</h2>
          <p className="p0">
            Your GSAP Masterclass membership gives you access to over 100 premium full-page
            animations, a beginner to pro course and monthly full page animations and a vibrant
            community of experienced tutors and students.
          </p>
        </div>
        <div className="scroll_text_reveal">
          <h2>Pro Mode</h2>
          <p className="p1">
            Your <span>GSAP Masterclass membership</span> gives you access to over 100 premium
            full-page animations, a beginner to pro course and monthly{" "}
            <span>full page animations</span> and a vibrant community of experienced tutors and
            students.
          </p>
        </div>
      </div>

      <div className="spacer">SPACER</div>
    </div>
  );
}
