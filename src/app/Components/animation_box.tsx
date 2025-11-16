"use client";

import React, { useState } from "react";
import {
  buttonArray,
  textRevealDocs,
  textRevealDocsSplitByChars,
  textRevealSCSS,
  textRevealTsx,
} from "../../../public/typeExports";
import SyntaxHighlighter from "react-syntax-highlighter";
import { pojoaque } from "react-syntax-highlighter/dist/esm/styles/hljs";

export default function AnimationBox({
  title,
  children,
  uniqueIdentifier,
  tsx,
  scss,
  docs,
}: AnimationProps) {
  const [fullscreen, setFullScreen] = useState<boolean>(false);
  const [changeInterface, setChangeInterface] = useState<changeInterfaceType>("tsx");
  const [copied, setCopied] = useState<boolean>(false);
  const handleChangeInterface = (val: changeInterfaceType): void => {
    setChangeInterface(val);
  };

  const copyToClipBoard = async () => {
    let text = "";

    switch (changeInterface) {
      case "tsx":
        text = tsx;
        break;
      case "scss":
        text = scss;
        break;
      case "docs":
        text = docs;
        break;
      default:
        text = "";
    }

    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={
        fullscreen ? "animation_box_container fullscreen" : "animation_box_container width_height"
      }
    >
      <div className="control_box">
        <div className="title">
          <h4>{title}</h4>
        </div>
        <div className="buttons_container">
          <div className="buttons">
            <button onClick={() => setFullScreen(!fullscreen)}>
              {fullscreen ? "BACK" : "DEMO"}
            </button>
            {buttonArray.map((button, i) => (
              <button key={i} id={`${uniqueIdentifier}_${button.toLowerCase()}`}>
                {button}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="animation_box" style={{ overflowY: fullscreen ? "hidden" : "scroll" }}>
        {fullscreen && (
          <div className="demo" style={{ width: fullscreen ? "45%" : "0" }}>
            <div className="demo_container">
              <div className="demo_title">
                <button onClick={copyToClipBoard} id="copy_button">
                  {copied ? <>✓ Copied</> : <>🗄️ Copy</>}
                </button>
                <button onClick={() => handleChangeInterface("tsx")}>TSX</button>
                <button onClick={() => handleChangeInterface("scss")}>SCSS</button>
                <button onClick={() => handleChangeInterface("docs")}>DOCS</button>
              </div>
              <div className="demo_content">
                {changeInterface === "tsx" ? (
                  <div className="codeBlock">
                    <SyntaxHighlighter language="javascript" style={pojoaque}>
                      {tsx}
                    </SyntaxHighlighter>
                  </div>
                ) : changeInterface === "scss" ? (
                  <div className="codeBlock">
                    <SyntaxHighlighter language="javascript" style={pojoaque}>
                      {scss}
                    </SyntaxHighlighter>
                  </div>
                ) : (
                  <div className="codeBlock">
                    <SyntaxHighlighter language="javascript" style={pojoaque}>
                      {docs}
                    </SyntaxHighlighter>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="content" style={{ width: fullscreen ? "55%" : "100%" }}>
          <div className="content_box">{children}</div>
        </div>
      </div>
    </div>
  );
}
