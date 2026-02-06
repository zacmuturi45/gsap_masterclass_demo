"use client";

import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { gsapEases } from "../../../public/typeExports";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function LinebyLineScroll() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const split = new SplitText(".text", {
        type: "lines",
        linesClass: "line",
      });

      split.lines.forEach((line) => {
        const tl = gsap.timeline({ paused: true });
        const htmlLine = line as HTMLElement;
        const wrapper = document.createElement("div");
        wrapper.style.overflow = "hidden";
        htmlLine.parentNode?.insertBefore(wrapper, htmlLine);
        wrapper.appendChild(htmlLine);

        tl.from(line, {
          y: "100%",
          duration: 1,
          ease: gsapEases.power3InOut,
        });

        ScrollTrigger.create({
          trigger: line,
          start: "top bottom",
          end: "bottom 50%",
          markers: true,
          animation: tl,
          onToggle: (self) => self.animation?.reversed(!self.isActive),
        });
      });
    },
    { scope: container }
  );
  return (
    <div className="lbl_main" ref={container}>
      <div className="spacer">
        <h1>Scroll below</h1>
      </div>
      <p className="text">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore corporis eum ipsam nisi eos
        aliquid optio exercitationem alias nemo facilis numquam laboriosam provident qui quos,
        deleniti repudiandae iusto ipsa possimus. Quis ratione accusantium exercitationem molestiae
        aspernatur qui debitis sequi blanditiis velit ipsam cumque delectus repellat tenetur magni,
        quas nemo vitae, dolores quos nihil rem maiores ut? Atque ullam possimus sapiente
        distinctio, laborum ab harum. Facere dignissimos aliquid unde amet rerum dolor laborum
        assumenda in veniam. Ea iusto et debitis ipsa, similique eum eveniet maxime obcaecati enim
        atque dicta praesentium nemo magni deleniti quis alias fuga accusamus. Quaerat quibusdam
        pariatur animi quis ab? Quam maxime accusantium minima ipsam sapiente quo, repudiandae
        reiciendis, aut modi illum consectetur, nulla asperiores sunt earum dolore consequatur
        deleniti eaque eveniet eius voluptatem aperiam fugiat? Magnam ut ad autem iure magni
        quibusdam maxime, accusantium omnis ipsa neque dolorum, nisi et natus aperiam eum molestiae
        quaerat. Eligendi temporibus esse recusandae magni doloremque a amet adipisci facilis
        corporis eaque delectus quod earum labore, ipsam perferendis iusto accusamus cupiditate
        quaerat laborum accusantium dignissimos saepe deleniti? A, maiores. Rem necessitatibus qui
        magni provident dolorum maiores minus voluptates doloribus accusantium officiis, amet
        aperiam, neque culpa id repellendus at laborum, possimus quae atque labore placeat et! Sunt
        obcaecati corrupti nesciunt amet eos itaque cupiditate atque quod officia ea! Nobis
        distinctio totam enim veniam eligendi deserunt exercitationem sapiente, quis maiores. Quis
        adipisci quo eligendi! Eius doloremque aut dolore eaque neque sint inventore molestiae,
        nesciunt ipsam sapiente iusto omnis qui similique eveniet commodi dolorem pariatur! Maxime
        asperiores a, doloremque voluptates illum inventore corporis corrupti laborum aliquid iste
        nam vel quod repellat ipsam? Aliquid voluptate corporis itaque necessitatibus dolores?
        Aliquid sint aspernatur iure dignissimos veritatis laudantium ab facere debitis, esse
        nostrum et ea exercitationem eaque illo aut dicta voluptatem voluptates earum, ut in rerum
        quidem fuga vitae. Corporis, harum provident temporibus similique omnis id impedit eos, sint
        dolores deleniti iusto asperiores quaerat officia cupiditate adipisci expedita quisquam
        veritatis in saepe necessitatibus doloremque vero delectus. Natus laboriosam praesentium
        magni maiores. Architecto tempora commodi, accusantium officia minima eius libero corrupti
        quia itaque molestias minus, eaque voluptatum assumenda ea obcaecati maiores impedit ratione
        repellendus explicabo ducimus, quasi aperiam rerum corporis perferendis! Aliquid nostrum
        deleniti eos cum. Consectetur, a ea laudantium voluptas voluptates quos temporibus quasi
        fugit, adipisci aperiam porro expedita quibusdam repellat natus. Neque atque aperiam alias
        pariatur porro voluptas voluptatum fugiat mollitia. Voluptatum rerum, molestias ex
        consequuntur sed sit corrupti numquam repellendus dolorum quasi natus, animi dolor labore.
        Possimus, consequatur facilis dolores dolorum tempore quod adipisci doloremque ipsum id
        doloribus, dolore dolor dicta officiis soluta. Distinctio aliquam sapiente autem, ratione
        illum quo ad. Harum quae sit repudiandae, nulla dolore laborum odit ullam non iure nihil
        omnis vero illum.
      </p>
    </div>
  );
}
