import React from "react";
import "../css/index.css";
import Link from "next/link";
import { NavLinks } from "./Types/gsap";

export default function Navbar() {
  const navLinks: NavLinks[] = [
    { href: "/text_effects", title: "Split Text", class: "next-link nav_two_links_link" },
    { href: "/scrolltrigger", title: "Scroll Trigger", class: "next-link nav_two_links_link" },
    {
      href: "/scrolltriggerexperiments",
      title: "ScrTrggExp",
      class: "next-link nav_two_links_link",
    },
    {
      href: "/parallax",
      title: "Parallax",
      class: "next-link nav_two_links_link",
    },
    {
      href: "/lbl",
      title: "LbL Scroll",
      class: "next-link nav_two_links_link",
    },
    {
      href: "/3d",
      title: "Scroll Pinning",
      class: "next-link nav_two_links_link",
    },
  ];

  return (
    <div className="nav_main">
      <div className="nav_container">
        <div className="nav_one">
          <Link href={"/"} className="next-link nav_one_link">
            Home
          </Link>
        </div>

        <div className="nav_two">
          <p>Collection</p>
          <div className="nav_two_links">
            {navLinks.map((link, i) => (
              <Link key={i} href={link.href} className={link.class}>
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="nav_three">
          <button>Explore</button>
        </div>
      </div>
    </div>
  );
}
