import { StaticImageData } from "next/image";

interface CommandMap {
  play: () => void;
  pause: () => void;
  restart: () => void;
  repeat: () => void;
  reverse: () => void;
}
type Command = keyof CommandMap;

type animationFunc = gsap.core.Timeline | gsap.core.Tween;

type StaggerConfig = {
  each: number;
  from?: "start" | "center" | "end" | "edges" | "random" | number;
  ease?: string;
  amount?: number;
  repeat?: number;
  yoyo?: boolean;
  // ... other stagger properties
};
interface Conditions {
  [key: string]: boolean;
}
interface Context {
  [key: string]: Function | any;
  selector?: Function;
  isReverted: boolean;
  conditions?: Conditions;
  queries?: object;
  add(methodName: string, func: Function, scope?: Element | string | object): Function;
  add<T extends (...args: any[]) => any>(func: T, scope?: Element | string | object): ReturnType<T>;
  ignore(func: Function): void;
  kill(revert?: boolean): void;
  revert(config?: object): void;
  clear(): void;
}

interface MatchMedia {
  contexts: Context[];
  add(
    conditions: string | object,
    func: ContextFunc,
    scope?: Element | string | object
  ): MatchMedia;
  revert(config?: object): void;
  kill(revert?: boolean): void;
}

type Myconditions = {
  isMobile: boolean;
  isDesktop: boolean;
};

interface MyContext extends Context {
  conditions: Myconditions;
}

interface gallery {
  h1: string;
  paragraph: string;
}

interface gallery_two {
  h1: string;
  paragraph: string;
  image: StaticImageData;
  gradient: string;
}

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
