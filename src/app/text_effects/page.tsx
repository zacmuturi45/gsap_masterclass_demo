import React from "react";
import AnimationBox from "../Components/animation_box";
import TextReveal from "../Components/animations/text_effects/TextReveal";
import SplitByWord from "../Components/animations/text_effects/splitbyword";
import {
  splitByWordsDocs,
  splitByWordsScss,
  splitByWordsTsx,
  textRevealDocs,
  textRevealSCSS,
  textRevealTsx,
  threeDQuoteDocs,
} from "../../../public/typeExports";
import SplitByLines from "../Components/animations/text_effects/splitByLines";
import ThreeDQuote from "../Components/animations/text_effects/3dquote";
import ScrambleText from "../Components/animations/text_effects/scrambleText";

export default function page() {
  return (
    <div className="text_effects_container">
      <AnimationBox
        title="Text Reveal"
        uniqueIdentifier="text_reveal"
        tsx={textRevealTsx}
        scss={textRevealSCSS}
        docs={textRevealDocs}
      >
        <TextReveal />
      </AnimationBox>
      {/* Text Reveal - split by Chars*/}

      <AnimationBox
        title="Split By words"
        uniqueIdentifier="split_by_word"
        tsx={splitByWordsTsx}
        scss={splitByWordsScss}
        docs={splitByWordsDocs}
      >
        <SplitByWord />
      </AnimationBox>

      {/* Text Reveal - split by Lines*/}

      <AnimationBox title="Split By Lines" uniqueIdentifier="split_by_lines" tsx="" scss="" docs="">
        <SplitByLines />
      </AnimationBox>

      <AnimationBox
        title="3D Quote"
        uniqueIdentifier="three_d_quote"
        tsx=""
        scss=""
        docs={threeDQuoteDocs}
      >
        <ThreeDQuote />
      </AnimationBox>

      <AnimationBox title="Scramble Text" uniqueIdentifier="scramble_text" tsx="" scss="" docs="">
        <ScrambleText />
      </AnimationBox>
    </div>
  );
}
