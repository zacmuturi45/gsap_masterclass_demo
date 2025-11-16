"use client";

import gsap from "gsap";
import "./css/index.css";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import Image from "next/image";
import { scramble } from "../../public/assets";

gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrambleTextPlugin);

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  return <div className="main_container" ref={container}></div>;
}
