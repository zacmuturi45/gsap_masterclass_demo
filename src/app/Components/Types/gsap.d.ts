interface CommandMap {
  play: () => void;
  pause: () => void;
  restart: () => void;
  repeat: () => void;
  reverse: () => void;
}
type Command = keyof CommandMap;

type animationFunc = gsap.core.Timeline | gsap.core.Tween;

interface NavLinks {
  href: string;
  title: string;
  class: string;
}

interface AnimationProps {
  title: string;
  children: React.ReactNode;
  uniqueIdentifier: string;
  tsx: string;
  scss: string;
  docs: string;
}

interface CommandObject {
  Play: string;
  Pause: string;
  Restart: string;
  Reverse: string;
}

type Buttons = "Play" | "Pause" | "Reverse" | "Restart";

type changeInterfaceType = "tsx" | "docs" | "scss";
