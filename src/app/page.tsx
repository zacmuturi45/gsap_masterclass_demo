import gsap from "gsap";
import "./css/index.css";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { links_array } from "../../public/typeExports";
import Link from "next/link";

gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrambleTextPlugin);

export default function Home() {
  return (
    <div className="main_container">
      <div className="links_container">
        {links_array.map((item, index) => (
          <Link href={item.href} key={index} className={item.class}>
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
