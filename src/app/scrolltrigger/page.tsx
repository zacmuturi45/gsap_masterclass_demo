"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { gsapEases } from "../../../public/typeExports";
import Image from "next/image";
import { arrow, editorial1, editorial2, editorial5, front, front2 } from "../../../public/assets";

gsap.registerPlugin(ScrollTrigger, SplitText);
export default function ScrollTriggerAnimations() {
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
      const splitLinesWords = new SplitText(".midbox_text", {
        type: "lines,words",
        linesClass: "line",
        wordsClass: "word",
      });

      splitLinesWords.lines.forEach((line) => {
        const htmlLine = line as HTMLElement;
        const wrapper = document.createElement("div");
        wrapper.style.overflow = "hidden";
        htmlLine.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);
      });

      const sp = gsap.timeline({
        scrollTrigger: {
          trigger: ".midbox",
          start: "top+=100 bottom",
          end: "bottom top",
        },
      });

      sp.from(splitLinesWords.lines, {
        y: 160,
        duration: 1.7,
        stagger: 0.15,
        ease: gsapEases.power3InOut,
      });

      const sections = gsap.utils.toArray(".texty");
      sections.forEach((text, i) => {
        const sectionElement = text as HTMLElement;

        // const section = `.text${i}`;
        const splitty = new SplitText(sectionElement, {
          type: "lines",
          linesClass: "b__line",
        });

        // Create overlay pseudo-element for each line

        splitty.lines.forEach((line) => {
          const lineElement = line as HTMLElement;

          // Set initial state
          gsap.set(lineElement, {
            x: "-15%",
            opacity: 1,
          });

          // Create overlay element (simulating :before)
          const overlay = document.createElement("div");
          overlay.className = "b__line-overlay";
          lineElement.style.position = "relative";
          lineElement.appendChild(overlay);
        });

        // Create staggered animation
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionElement,
            start: "top 50%",
            end: "bottom 50%",
            toggleActions: "play none none reverse",
            markers: true,
          },
        });

        // Animate lines sliding in
        tl.to(splitty.lines, {
          x: "0%",
          duration: 1.2,
          stagger: 0.1,
          ease: gsapEases.expoInOut,
        }).to(
          ".b__line-overlay",
          {
            scaleX: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: "cubic-bezier(0.645, 0.045, 0.355, 1)",
          },
          "<" // Start with the line animation
        );
      });

      // BOX1 PARALLAX EFFECT
      gsap.to(".front", {
        scale: 1.05,
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: ".box1",
          start: "top top",
          end: "bottom top",
          scrub: 1,
          markers: true,
        },
      });

      gsap.to(".overlay", {
        backgroundColor: "rgba(0, 0, 0, 1)",
        ease: "none",
        scrollTrigger: {
          trigger: ".box1",
          start: "top top",
          end: "bottom 10%",
          scrub: 1,
        },
      });

      // BOX PARALLAX EFFECT
      gsap.to(".text_box", {
        y: -150,
        ease: "none",
        scrollTrigger: {
          trigger: ".box4",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
          markers: true,
        },
      });

      gsap.to(".img_box", {
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: ".box4",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          markers: true,
        },
      });

      gsap.to(".editorial1", {
        scale: 1.3,
        ease: "none",
        scrollTrigger: {
          trigger: ".box4",
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });

      // cleanup
    },
    { scope: container }
  );
  return (
    <div className="scroll_trigger_main" ref={container}>
      <div className="box1">
        <div className="overlay"></div>
        <Image src={front2} width={100} height={100} alt="image" className="front" unoptimized />
      </div>

      <div className="midbox">
        <h1 className="midbox_text">
          LA MARQUE <br />
          AU COEUR
        </h1>
      </div>

      <div className="moreText">
        {/* <p className="texty">
          Create your perfect <br />
          animations with ease
          <br />
        </p> */}
        <p className="text0 texty">
          Animate with purpose <br />
          Without unnecessary <br />
          limits. Design smooth <br />
          interactions Without complex code <br />
        </p>
        <p className="text1 texty">
          Build cinematic motion <br />
          Without bulky plugins <br />
          Control every frame <br />
          Without losing performance <br />
        </p>
        <p className="text2 texty">
          Create bold transitions <br />
          Without breaking layouts <br />
          Master motion design <br />
          Without expensive tools <br />
        </p>
        <p className="text3 texty">
          Bring pages to life <br />
          Without overengineering <br />
          Craft stunning visuals <br />
          Without visual clutter <br />
        </p>
        <p className="text4 texty">
          Power dynamic experiences <br />
          Without rigid frameworks <br />
          Ship animations faster <br />
          Without sacrificing quality <br />
        </p>
      </div>

      <div className="box3">
        <div className="work">
          <p>.</p>
          <p>Work</p>
        </div>
        <div className="work">
          <p>.</p>
          <p>Work</p>
        </div>
        <div className="work">
          <p>.</p>
          <p>Work</p>
          <p>.</p>
        </div>
      </div>

      <div className="box4">
        <div className="box3_box1">
          <div className="text_box">
            <h4>Tardy Decor</h4>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, odit deleniti, ullam
              deserunt aspernatur ipsam reiciendis laudantium architecto earum, facere distinctio
              nisi expedita veritatis? Veritatis quia quam iste ipsa non!
            </p>
          </div>
          <div className="img_box">
            <Image
              src={editorial1}
              width={80}
              height={80}
              alt="image"
              unoptimized
              className="editorial1"
            />
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
}

// "use client";

// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import { SplitText } from "gsap/SplitText";
// import { gsapEases } from "../../../public/typeExports";
// import Image from "next/image";
// import { editorial1, editorial2, front } from "../../../public/assets";

// gsap.registerPlugin(ScrollTrigger, SplitText);
// export default function ScrollTriggerAnimations() {
//   const container = useRef<HTMLDivElement>(null);
//   const lenisRef = useRef<any>(null);

//   useEffect(() => {
//     const initLenis = async () => {
//       const Lenis = (await import("lenis")).default;

//       const lenis = new Lenis({
//         duration: 1.2, // scroll duration
//         easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easing function
//         orientation: "vertical", // vertical or horizontal
//         gestureOrientation: "vertical",
//         smoothWheel: true,
//         wheelMultiplier: 1,
//         touchMultiplier: 2,
//         infinite: false,
//       });

//       lenisRef.current = lenis;

//       // Sync Lenis with GSAP ScrollTrigger
//       lenis.on("scroll", ScrollTrigger.update);

//       gsap.ticker.add((time) => {
//         lenis.raf(time * 1000); // convert to milliseconds
//       });

//       gsap.ticker.lagSmoothing(0);
//     };

//     initLenis();

//     return () => {
//       if (lenisRef.current) {
//         lenisRef.current.destroy();
//       }
//     };
//   }, []);

//   useGSAP(
//     () => {
//       const splitSelectors: string[] = [".splitTextScrollTrigger", ".splitTextScrollTrigger1"];

//       const splitInstances: SplitText[] = [];

//       const createSplitAnimation = (selector: string, triggerStartOffset = 0) => {
//         const split = new SplitText(selector, {
//           type: "lines,chars",
//           linesClass: "line",
//           charsClass: "char",
//         });

//         splitInstances.push(split);

//         const tl = gsap.timeline({
//           scrollTrigger: {
//             trigger: selector,
//             start: `top+=${triggerStartOffset} 84%`,
//             toggleActions: "play reverse play reverse",
//           },
//         });

//         tl.from(split.lines, {
//           x: "-15%",
//           stagger: 0.15,
//           duration: 1.5,
//           ease: gsapEases.power2InOut,
//         }).from(
//           split.chars,
//           {
//             opacity: 0.1,
//             duration: 0.135,
//             stagger: 0.015,
//             ease: gsapEases.power3InOut,
//           },
//           "0.45"
//         );
//       };
//       ScrollTrigger.create({
//         markers: true,
//         trigger: ".box2",
//         start: "top 75%",
//         toggleActions: "play reverse play reverse",
//       });

//       createSplitAnimation(splitSelectors[0], 0);
//       createSplitAnimation(splitSelectors[1], 60);

//       // BOX PARALLAX EFFECT
//       gsap.to(".text_box", {
//         y: -150,
//         ease: "none",
//         scrollTrigger: {
//           trigger: ".box4",
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 1.5,
//           markers: true,
//         },
//       });

//       gsap.to(".img_box", {
//         y: 100,
//         ease: "none",
//         scrollTrigger: {
//           trigger: ".box4",
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 1,
//           markers: true,
//         },
//       });

//       gsap.to(".editorial1", {
//         scale: 1.3,
//         ease: "none",
//         scrollTrigger: {
//           trigger: ".box4",
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 2,
//         },
//       });

//       // cleanup
//       return () => splitInstances.forEach((s) => s.revert());
//     },
//     { scope: container }
//   );
//   return (
//     <div className="scroll_trigger_main" ref={container}>
//       <div className="box1">
//         <Image src={front} width={100} height={100} alt="image" className="front" unoptimized />
//       </div>

//       <div className="box2">
//         <p className="styled">
//           Animate like a pro developer l&apos; <br />
//           Without the usual constraints l&apos; <br />
//         </p>
//         <p className="splitTextScrollTrigger styled">
//           Buttery sm🖤th animations l&apos; <br />
//           Smaller code bundle size. c&apos;est
//           <br />
//         </p>

//         <p className="splitTextScrollTrigger1 styled">
//           Buttery smooth animations l&apos; <br />
//           Smaller code bundle size. c&apos;est
//           <br />
//         </p>
//       </div>

//       <div className="box3">
//         <div className="work">
//           <p>.</p>
//           <p>Work</p>
//         </div>
//         <div className="work">
//           <p>.</p>
//           <p>Work</p>
//         </div>
//         <div className="work">
//           <p>.</p>
//           <p>Work</p>
//           <p>.</p>
//         </div>
//       </div>

//       <div className="box4">
//         <div className="box3_box1">
//           <div className="text_box">
//             <h4>Tardy Decor</h4>
//             <p>
//               Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, odit deleniti, ullam
//               deserunt aspernatur ipsam reiciendis laudantium architecto earum, facere distinctio
//               nisi expedita veritatis? Veritatis quia quam iste ipsa non!
//             </p>
//           </div>
//           <div className="img_box">
//             <Image
//               src={editorial2}
//               width={100}
//               height={100}
//               alt="image"
//               unoptimized
//               className="editorial1"
//             />
//           </div>
//         </div>
//         <div></div>
//       </div>
//     </div>
//   );
// }
