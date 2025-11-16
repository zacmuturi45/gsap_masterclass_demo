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

export default function page() {
  return (
    <div className="text_effects_container">
      {/* Text Reveal - split by Chars*/}

      <AnimationBox
        title="Text Reveal - 
      Split by chars"
        uniqueIdentifier="text_reveal"
        tsx={textRevealTsx}
        scss={textRevealSCSS}
        docs={textRevealDocs}
      >
        <TextReveal />
      </AnimationBox>

      {/* Text Reveal - split by Word*/}

      <AnimationBox
        title="Split By Word"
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
        tsx={threeDQuoteDocs}
        scss=""
        docs=""
      >
        <ThreeDQuote />
      </AnimationBox>
    </div>
  );
}
