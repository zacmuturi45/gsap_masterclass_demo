import { StaticImageData } from "next/image";

interface lexes {
  image: StaticImageData;
  h1: string;
  h2: string;
  about: string;
}
import {
  lex1,
  lex2,
  lex3,
  supes,
  cyborg,
  aquaman,
  flash,
  greenlantern,
  martian,
  shazam,
  wonderwoman,
  batman,
} from "./assets";

import {
  animationFunc,
  Buttons,
  CommandObject,
  gallery,
  gallery_two,
  NavLinks,
} from "@/app/Components/Types/gsap";

export const buttonArray: Buttons[] = ["Play", "Pause", "Reverse", "Restart"];

export const commandObj: CommandObject = {
  Play: "play",
  Pause: "pause",
  Restart: "restart",
  Reverse: "reverse",
};

export const commands = (command: string, anime: animationFunc) => {
  switch (command) {
    case "play":
      anime.play();
      break;
    case "pause":
      anime.pause();
      break;
    case "repeat":
      anime.repeat(-1).restart();
      break;
    case "restart":
      anime.restart();
      break;
    case "reverse":
      anime.reverse();
      break;
    default:
      anime.restart();
  }
};

export const galleryData: gallery[] = [
  {
    h1: "Kotelo",
    paragraph:
      "Kotelo is an armchair made with love. Wood sourced from the deepest parts of the Congo Forest from mahoganies matured over centuries. This is not just an armchair; it is a legacy of opulence.",
  },
  {
    h1: "Sundi Table",
    paragraph:
      "The Sundi Table is crafted from hand-selected African teak, shaped by artisans who preserve traditional woodworking methods. Its presence transforms any space into a statement of refined strength.",
  },
  {
    h1: "Makena Lamp",
    paragraph:
      "The Makena Lamp blends minimalist design with raw natural beauty. Its base is carved from volcanic stone, paired with a soft linen shade that radiates warm, calming ambience.",
  },
  {
    h1: "Duma Cabinet",
    paragraph:
      "Built from mature rosewood and finished with a natural oil sheen, the Duma Cabinet stands as a symbol of luxury and endurance. Its clean lines and deep tones elevate any interior aesthetic.",
  },
];

export const links_array: NavLinks[] = [
  { href: "/parallax/locomotive", title: "Circle Reveal", class: "links_div" },
  { href: "/scrollPosition", title: "Scroll To", class: "links_div" },
  { href: "/toggleAnimations", title: "Toggle Animations", class: "links_div" },
  { href: "/svgAnimations", title: "SVG Animations", class: "links_div" },
];

export const superheroes: gallery_two[] = [
  {
    h1: "Superman",
    image: supes,
    gradient:
      "linear-gradient(90deg, rgba(180,30,30,1) 0%, rgba(235,200,60,1) 50%, rgba(40,60,140,1) 100%)",
    paragraph:
      "Superman is the living symbol of hope, a hero born from the dying world of Krypton and raised under the warmth of Earth's yellow sun.\n\nGifted with extraordinary abilities—strength beyond comprehension, the power of flight, heat vision, super speed, and a heart that beats for justice—he stands as humanity's ultimate protector.\n\nYet what makes Superman exceptional isn't just his power, but his unwavering morality and compassion for every living being.\n\nThrough every battle, every rescue, and every sacrifice, he strives to inspire the world to be better, reminding us that true strength lies not in force, but in kindness.\n\nHe is the ideal that heroes look up to and the last light in the darkest moments, a guardian who carries the weight of two worlds while remaining profoundly human in spirit.",
  },

  {
    h1: "Batman",
    image: batman,
    gradient:
      "linear-gradient(90deg, rgba(20,20,20,1) 0%, rgba(45,45,45,1) 40%, rgba(80,65,25,1) 100%)",
    paragraph:
      "Batman is the shadow that criminals fear, a relentless detective forged in tragedy and sharpened by discipline.\n\nAfter witnessing the death of his parents, Bruce Wayne dedicated his life to mastering every art, science, and combat discipline available, transforming himself into the world's greatest detective.\n\nUnlike many heroes, Batman possesses no superhuman powers—only unmatched intellect, extraordinary physical conditioning, and an unwavering vow to protect Gotham City at all costs.\n\nHis mind is his strongest weapon, capable of outsmarting gods and villains alike, while his presence alone can bend the will of the darkest criminals.\n\nDriven by purpose, fueled by justice, and wrapped in myth, Batman stands not as a symbol of fear alone, but as a reminder that even without powers, a single person can change the world.",
  },

  {
    h1: "Wonder Woman",
    image: wonderwoman,
    gradient:
      "linear-gradient(90deg, rgba(150,30,30,1) 0%, rgba(210,160,80,1) 50%, rgba(80,20,20,1) 100%)",
    paragraph:
      "Wonder Woman embodies grace, strength, and truth.\n\nForged by the gods and raised on the hidden island of Themyscira, she trained among the fiercest warriors to become an Amazon champion.\n\nWith her divine heritage, she possesses incredible strength, speed, and resilience, along with her iconic Lasso of Truth, indestructible bracelets, and a heart guided by compassion.\n\nYet Diana's greatest power is her unwavering belief in humanity's potential for peace.\n\nShe ventures into the world not just to fight evil but to bridge divides, heal wounds, and stand as a beacon of equality and justice.\n\nWonder Woman is both warrior and diplomat, fierce and compassionate, a hero who inspires all who encounter her.",
  },

  {
    h1: "Aquaman",
    image: aquaman,
    gradient:
      "linear-gradient(90deg, rgba(200,110,20,1) 0%, rgba(20,90,70,1) 50%, rgba(10,40,40,1) 100%)",
    paragraph:
      "Aquaman is the noble king of Atlantis, a bridge between the surface world and the vast oceans beneath.\n\nBorn to a human father and Atlantean queen, Arthur Curry carries the weight of two realms, protecting the seas from threats both mystical and political.\n\nHe commands the creatures of the deep, possesses immense strength, and rules the ocean's mightiest currents with a trident that channels ancient power.\n\nDespite often being underestimated, Aquaman remains one of the most formidable heroes of the Justice League, bound by honor, loyalty, and the responsibility of safeguarding a kingdom billions call home.",
  },

  {
    h1: "Cyborg",
    image: cyborg,
    gradient:
      "linear-gradient(90deg, rgba(90,90,100,1) 0%, rgba(40,40,45,1) 45%, rgba(10,10,10,1) 100%)",
    paragraph:
      "Cyborg is a fusion of human resilience and advanced technology, a hero rebuilt from tragedy into a living supercomputer.\n\nVictor Stone's body houses alien tech capable of interfacing with any system on Earth, granting him unmatched intelligence, adaptability, and firepower.\n\nThough he struggles with the duality of man and machine, Cyborg's humanity shines through his courage, loyalty, and determination to define his own identity.\n\nWhether commanding digital realms or standing on the battlefield, he is a technological titan with a heart that remains fully human.",
  },

  {
    h1: "Flash",
    image: flash,
    gradient:
      "radial-gradient(circle, rgba(255,50,40,1) 0%, rgba(160,20,15,1) 50%, rgba(20,0,0,1) 100%)",
    paragraph:
      "The Flash is the fastest man alive, a hero who taps into the Speed Force to bend time and outrun the impossible.\n\nBarry Allen's super speed allows him to phase through objects, heal rapidly, generate lightning, and even shift through alternate timelines.\n\nBeneath his incredible power lies a kind-hearted scientist driven by empathy and justice.\n\nThe Flash doesn't just run—he moves with purpose, racing toward hope and rewriting destiny in the blink of an eye.",
  },

  {
    h1: "Green Lantern",
    image: greenlantern,
    gradient:
      "linear-gradient(90deg, rgba(30,70,30,1) 0%, rgba(20,110,40,1) 40%, rgba(0,0,0,1) 100%)",
    paragraph:
      "Green Lantern wields the most powerful weapon in the universe: a ring fueled by willpower.\n\nWith it, he can manifest constructs limited only by imagination, forming weapons, shields, vehicles, or entire worlds of glowing emerald light.\n\nAs a protector of Sector 2814 and a member of the intergalactic Green Lantern Corps, he stands guard over Earth and countless distant civilizations.\n\nBrave, bold, and unyielding, Green Lantern's true strength lies in the courage to face fear itself.",
  },

  {
    h1: "Martian Manhunter",
    image: martian,
    gradient:
      "linear-gradient(90deg, rgba(90,40,40,1) 0%, rgba(140,120,90,1) 45%, rgba(30,20,20,1) 100%)",
    paragraph:
      "Martian Manhunter is a being of immense power—shapeshifter, telepath, and the last survivor of Mars.\n\nJ'onn J'onzz carries the sorrow of a lost civilization but channels his grief into compassion for all life.\n\nHis psychic abilities rival the universe's greatest minds, and his strength and durability place him among the League's most powerful members.\n\nQuiet, thoughtful, and deeply empathetic, he is the emotional anchor of the Justice League.",
  },

  {
    h1: "Shazam",
    image: shazam,
    gradient:
      "linear-gradient(90deg, rgba(200,30,30,1) 0%, rgba(240,200,80,1) 45%, rgba(40,0,0,1) 100%)",
    paragraph:
      "Shazam is the champion of magic, a hero who transforms from a child into a demigod with a single word.\n\nGranted the powers of ancient gods—strength, speed, lightning, wisdom, and more—he fights with heart, humor, and youthful optimism.\n\nThough Billy Batson may be young, Shazam's courage and pure intentions make him one of the most powerful magical beings in existence.",
  },
];

export const gsapEases = {
  // Power eases
  power0: "power0",
  power1: "power1",
  power2: "power2",
  power3: "power3",
  power4: "power4",

  power0In: "power0.in",
  power1In: "power1.in",
  power2In: "power2.in",
  power3In: "power3.in",
  power4In: "power4.in",

  power0Out: "power0.out",
  power1Out: "power1.out",
  power2Out: "power2.out",
  power3Out: "power3.out",
  power4Out: "power4.out",

  power0InOut: "power0.inOut",
  power1InOut: "power1.inOut",
  power2InOut: "power2.inOut",
  power3InOut: "power3.inOut",
  power4InOut: "power4.inOut",

  // Back
  back: "back",
  backIn: "back.in",
  backOut: "back.out",
  backInOut: "back.inOut",

  // Elastic
  elastic: "elastic",
  elasticIn: "elastic.in",
  elasticOut: "elastic.out",
  elasticInOut: "elastic.inOut",

  // Bounce
  bounce: "bounce",
  bounceIn: "bounce.in",
  bounceOut: "bounce.out",
  bounceInOut: "bounce.inOut",

  // Rough
  rough: "rough",

  // SlowMo
  slowMo: "slowMo",

  // Steps (string version — numeric steps are custom)
  steps: "steps(10)",

  // Expo
  expo: "expo",
  expoIn: "expo.in",
  expoOut: "expo.out",
  expoInOut: "expo.inOut",

  // Sine
  sine: "sine",
  sineIn: "sine.in",
  sineOut: "sine.out",
  sineInOut: "sine.inOut",

  // Circ
  circ: "circ",
  circIn: "circ.in",
  circOut: "circ.out",
  circInOut: "circ.inOut",

  // Quad
  quad: "quad",
  quadIn: "quad.in",
  quadOut: "quad.out",
  quadInOut: "quad.inOut",

  // Quart
  quart: "quart",
  quartIn: "quart.in",
  quartOut: "quart.out",
  quartInOut: "quart.inOut",

  // Quint
  quint: "quint",
  quintIn: "quint.in",
  quintOut: "quint.out",
  quintInOut: "quint.inOut",
} as const;

export type GsapEase = (typeof gsapEases)[keyof typeof gsapEases];
export const lorems: string = `
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque aliquid corporis nostrum
            obcaecati possimus illum quas, assumenda earum amet! Quis blanditiis veritatis odio
            placeat amet recusandae porro voluptates sapiente? Molestiae rem, eligendi cumque
            inventore accusamus ullam sed. Mollitia ipsum facere dolores possimus voluptates
            veritatis aut quam, quidem quia. Impedit autem debitis fugiat animi aliquam eveniet quam
            tempore ex rerum aut. Sit non reprehenderit ullam id inventore nostrum accusantium
            repudiandae a laborum vero omnis voluptate delectus quae, hic nulla. Laborum nemo
            deserunt ipsam, beatae accusantium provident maxime magnam autem eius magni a qui velit
            iusto expedita facere? Minus tempora adipisci eligendi?
`;
export const lexes: lexes[] = [
  {
    image: lex1,
    h1: "Lexus One",
    h2: "Power, Drift worthy",
    about: lorems,
  },
  {
    image: lex2,
    h1: "Lexus Two",
    h2: "Agility, Corner Maestro",
    about: lorems,
  },
  {
    image: lex3,
    h1: "Lexus Three",
    h2: "Guile, Power, Gusto",
    about: lorems,
  },
  {
    image: lex1,
    h1: "Lexus Four",
    h2: "Combinator",
    about: lorems,
  },
];

export const threeDQuoteDocs: string = `
# Deep Dive: 3D Quote Animation Explained

## Part 1: The Foundation - 3D in CSS

### What is 3D Transform?

Normally, HTML elements are **flat** (2D). But CSS can simulate 3D space:

\`\`\`scss
// 2D: Only X (left/right) and Y (up/down)
transform: translateX(100px);  // Move right
transform: translateY(50px);   // Move down

// 3D: Adds Z axis (forward/backward - toward/away from you)
transform: translateZ(200px);  // Move toward you
transform: translateZ(-200px); // Move away from you
\`\`\`

**Think of it like:**
- **X axis** = Left ↔ Right
- **Y axis** = Up ↔ Down  
- **Z axis** = Toward you ↔ Away from you (depth)

---

### Setting Up 3D Space

For 3D to work, you need these CSS properties:

\`\`\`typescript
gsap.set(quote, {
  transformPerspective: 600,     // Viewer distance
  perspective: 300,              // How "far" objects appear
  transformStyle: "preserve-3d", // Enable 3D for children
  autoAlpha: 1                   // Make visible (opacity + visibility)
});
\`\`\`

**What each does:**

1. **perspective / transformPerspective**
   - Determines the viewer's distance.
   - Objects closer to the viewer (positive Z) appear larger.
   - Objects farther (negative Z) appear smaller.

2. **transformStyle: "preserve-3d"**
   - Keeps child elements in 3D space.
   - Without it, everything flattens into 2D.

3. **autoAlpha: 1**
   - GSAP shorthand for opacity + visibility.

---

## Part 2: Helper Functions

### randomNumber(min, max)

\`\`\`typescript
const randomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (1 + max - min) + min);
};
\`\`\`

- Returns a random integer in range [min, max].
- Used for random Z positions and rotations.

### rangeToPercent(number, min, max)

\`\`\`typescript
const rangeToPercent = (number: number, min: number, max: number): number => {
  return (number - min) / (max - min);
};
\`\`\`

- Maps a number in a range to a 0–1 scale.
- Used to map Z depth to opacity.

---

## Part 3: Animation Sequence

### Phase 1: INTRO - Words Fly In

\`\`\`typescript
for (let i = 0; i < numWords; i++) {
  tl.from(
    mySplitText.words[i],
    {
      duration: 1.5,
      z: randomNumber(-500, 300),
      opacity: 0,
      rotationY: randomNumber(-40, 40),
    },
    Math.random() * 1.5
  );
}
\`\`\`

\`\`\`typescript
tl.from(
  quote,
  {
    duration: tl.duration(),
    rotationY: 180,
    transformOrigin: "50% 75% 200px",
    ease: "power2.out",
  },
  0
);
\`\`\`

- Each word starts at random depth and rotation, invisible.
- Quote container rotates around pivot (50%, 75%, 200px).
- 0 at the end = start at beginning of timeline.

---

### Phase 2: PULSE 1 - Small Depth Wave

\`\`\`typescript
for (let i = 0; i < numWords; i++) {
  const z = randomNumber(-50, 50);
  tl.to(
    mySplitText.words[i],
    {
      duration: 0.5,
      z,
      opacity: rangeToPercent(z, -50, 50),
    },
    "pulse"
  );
}
tl.to(quote, { duration: 0.5, rotationY: 20 }, "pulse");
\`\`\`

- Moves words slightly in Z, maps opacity to depth.
- Rotates container slightly on Y-axis.
- "pulse" = timeline label for sync.

---

### Phase 3: PULSE 2 - Bigger Depth Wave

\`\`\`typescript
for (let i = 0; i < numWords; i++) {
  const z = randomNumber(-100, 100);
  tl.to(
    mySplitText.words[i],
    {
      duration: 0.5,
      z,
      opacity: rangeToPercent(z, -100, 100),
    },
    "pulse2"
  );
}
tl.to(quote, { duration: 0.5, rotationX: -35, rotationY: 0 }, "pulse2");
\`\`\`

- Larger Z range for dramatic depth.
- Rotates container on X and Y.
- "pulse2" = second label for synchronization.

---

### Phase 4: RESET

\`\`\`typescript
tl.to(mySplitText.words, { duration: 0.5, z: 0, opacity: 1 }, "reset");
tl.to(quote, { duration: 0.5, rotationX: 0, rotationY: 0 }, "reset");
\`\`\`

- Resets all words and container to neutral positions.

---

### Phase 5: EXPLODE

\`\`\`typescript
tl.add("explode", "+=2");
for (let i = 0; i < numWords; i++) {
  tl.to(
    mySplitText.words[i],
    {
      duration: 0.2,
      z: randomNumber(360, 720),
      rotationX: randomNumber(-360, 360),
      rotationY: randomNumber(-360, 360),
    },
    "explode+=" + Math.random() * 2
  );
}
\`\`\`

- Words fly toward viewer with random rotation.
- "explode" label + staggered offsets.

---

## Part 4: Timeline Labels

- "pulse" → Pulse 1 wave
- "pulse2" → Pulse 2 wave
- "reset" → Back to normal
- "explode" → Chaotic forward movement

---

## Part 5: Key Concepts

- Negative Z → far = smaller + dimmer  
- Positive Z → near = bigger + brighter  
- Opacity mapped to depth  
- RotationX/Y create 3D motion  
- Timeline labels allow perfect synchronization  
- Randomness adds organic feel

---

## Part 6: Performance Tips

- Use will-change: transform on word elements.
- Limit simultaneous 3D animations.
- force3D: true in GSAP for GPU acceleration.
- Pause off-screen animations to save resources.

---
`;

export const splitByWordsDocs: string = `
GSAP Text Split Guide - SPLIT BY WORDS
SPLIT TEXT EXAMPLE................................

**First register the SplitText Plugin
    // import it
    import { SplitText } from "gsap/SplitText";
    // Register it
    gsap.registerPlugin(SplitText)

Import the useGSAP hook and let's start animating inside: Remember, the useGSAP hook, 
provides cleanup duties automatically, works better with typescript and handles context
better.

    useGSAP(() => {
        // Animation logic goes here
    }, { scope: containerRef })

**Splitting the text by WORDS
    const split = new SplitText(".text", {
        type: 'words'
    });

SPLIT BY WORDS is ideal for longer sentences and paragraphs where you want each word 
to animate independently rather than individual characters.

    syntax: const split = new SplitText(target, options)

Example: 
SPLIT BY 'words'...............................

--split by 'words'
**Suitable for sentences, paragraphs, and multi-word headlines

    <p class="text">Creative works by Isaac</p>
    
    After SplitText with type: "words":
    
    <p class="text">
        <div class="word">Creative</div>
        <div class="word">works</div>
        <div class="word">by</div>
        <div class="word">Isaac</div>
    </p>

Now each word is wrapped in a DOM element (div by default), ready to animate independently.

IMPORTANT: Words MUST have display: inline-block in CSS for transforms to work!

    .word {
        display: inline-block;
        margin-right: 0.3em; // Space between words
    }

    useGSAP(() => {
        const split = new SplitText(".text", {
            type: "words",
            wordsClass: "word" // Custom class name (optional)
        });
        
        gsap.from(split.words, {
            y: 100,
            rotateX: -90, // 3D flip effect
            duration: 1.4,
            stagger: 0.05, // Delay between each word
            ease: "power2.out",
        });
    })

...........................................................................................

KEY DIFFERENCES: Words vs Chars

1️⃣ PERFORMANCE
- Words = Fewer elements = Better performance for long text
- Chars = More elements = Use for short text only

2️⃣ READABILITY
- Words = Text remains readable during animation
- Chars = Can be harder to read mid-animation

3️⃣ STAGGER TIMING
- Words = Use 0.05-0.15 stagger (slower)
- Chars = Use 0.02-0.05 stagger (faster)

4️⃣ USE CASES
Words:
✓ Paragraphs and body text
✓ Long headlines
✓ Quotes and testimonials
✓ Navigation menus
✓ Call-to-action phrases

Chars:
✓ Short titles (1-3 words)
✓ Logo text
✓ Single words for emphasis
✓ Numbers or codes

...........................................................................................

BEST EASINGS FOR WORD ANIMATIONS

1️⃣ Professional Fade-In
Easing: power2.out or power3.out
Use Case: Corporate sites, editorial content, portfolios
Effect: Clean, sophisticated word-by-word reveal
Example:
    gsap.from(split.words, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out"
    })

2️⃣ Dynamic Slide-In
Easing: power4.out
Use Case: Hero sections, impactful statements
Effect: Strong, confident entrance with smooth deceleration
Example:
    gsap.from(split.words, {
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out"
    })

3️⃣ Playful Bounce
Easing: back.out(1.7) or elastic.out(1, 0.5)
Use Case: Creative agencies, fun brands, children's content
Effect: Words pop in with personality
Example:
    gsap.from(split.words, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(2)"
    })

4️⃣ 3D Flip Reveal (Awwwards Style)
Easing: power3.out or power4.out
Use Case: Modern websites, tech companies, design studios
Effect: Words flip from flat to readable, cinematic feel
Example:
    gsap.set(".text", { perspective: 500 })
    gsap.from(split.words, {
        rotationX: -90,
        opacity: 0,
        transformOrigin: "bottom center",
        duration: 1.2,
        stagger: 0.08,
        ease: "power3.out"
    })

5️⃣ Staggered Fade + Slight Movement
Easing: power2.inOut
Use Case: Subtitles, captions, supporting text
Effect: Gentle, non-intrusive reveal
Example:
    gsap.from(split.words, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.inOut"
    })

...........................................................................................

COMMON PATTERNS & RECIPES

🎯 Pattern 1: Sequential Paragraph Reveal
Perfect for storytelling, blog posts, articles

    const split = new SplitText(".paragraph", { type: "words" })
    
    gsap.from(split.words, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.03, // Faster for many words
        ease: "power2.out"
    })

🎯 Pattern 2: Center-Out Word Reveal
Creates focus on the middle word first

    const split = new SplitText(".headline", { type: "words" })
    
    gsap.from(split.words, {
        opacity: 0,
        scale: 0,
        duration: 0.8,
        stagger: {
            from: "center",
            each: 0.1
        },
        ease: "back.out(1.7)"
    })

🎯 Pattern 3: Menu Items (Hover-Ready)
Great for navigation menus

    const split = new SplitText(".menu-item", { type: "words" })
    
    gsap.from(split.words, {
        x: -50,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out"
    })

🎯 Pattern 4: Quote Reveal with Delay
Dramatic entrance for testimonials

    const split = new SplitText(".quote", { type: "words" })
    
    gsap.from(split.words, {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.5 // Wait before starting
    })

...........................................................................................

ADVANCED: COMBINING WORDS + CHARS

For maximum control, split by BOTH words and chars:

    const split = new SplitText(".text", {
        type: "words,chars",
        wordsClass: "word",
        charsClass: "char"
    })
    
    // Animate words first
    const tl = gsap.timeline()
    tl.from(split.words, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1
    })
    // Then animate chars within each word
    .from(split.chars, {
        scale: 0,
        duration: 0.3,
        stagger: 0.01,
        ease: "back.out(2)"
    }, "-=0.4") // Overlap animations

...........................................................................................

⚠️ COMMON MISTAKES TO AVOID

❌ Forgetting display: inline-block
    // This breaks transforms!
    .word { display: inline; } 
    
    ✅ Always use:
    .word { display: inline-block; }

❌ Using window.onclick
    // This breaks other click handlers!
    window.onclick = () => animation.restart()
    
    ✅ Use event delegation:
    document.addEventListener("click", handler)

❌ Not cleaning up SplitText
    // Memory leak!
    const split = new SplitText(".text", { type: "words" })
    
    ✅ Always revert:
    return () => {
        split.revert()
    }

❌ Stagger too fast for many words
    // Hard to read!
    stagger: 0.01 // Too fast for 20+ words
    
    ✅ Adjust based on word count:
    stagger: 0.05 // Good for 10-20 words
    stagger: 0.03 // Good for 20-50 words

...........................................................................................

PERFORMANCE TIPS

1️⃣ Use will-change for better performance
    gsap.set(split.words, { willChange: "transform" })

2️⃣ Limit word animations to visible text
    Only animate text in viewport using ScrollTrigger

3️⃣ Prefer words over chars for long content
    100 words = 100 elements ✓
    100 words = 500+ characters ✗

4️⃣ Use force3D for hardware acceleration
    gsap.from(split.words, {
        y: 50,
        force3D: true // GPU acceleration
    })

...........................................................................................

WHEN TO USE SPLIT BY WORDS

✅ Perfect for:
- Paragraphs (3+ sentences)
- Long headlines (5+ words)
- Lists and bullet points
- Navigation menus
- Multi-line quotes
- Body copy
- Captions

❌ Not ideal for:
- Single words (use chars)
- Very short titles (use chars)
- Logo text (use chars)
- When you need letter-by-letter control

...........................................................................................

Remember: Words give you a balance between performance and visual impact. 
They're the go-to choice for most text animations on modern websites!
`;

export const splitByWordsScss: string = `
// SPLIT BY WORD
.split_by_word_container {
  .text {
    font-size: 64px;
    font-family: "nhg";
    color: rgb(188, 188, 188);
    height: fit-content;
    text-align: center;
    display: inline-block;
  }
}

`;

export const splitByWordsTsx: string = `
"use client";

import React, { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { buttonArray, commandObj, gsapEases } from "../../../../../public/typeExports";

gsap.registerPlugin(SplitText);

export default function SplitByWord() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".text", {
        willChange: "transform",
        overflow: "hidden",
      });

      //   const split = new SplitText(".text", {
      //     type: "words",
      //     wordsClass: "word",
      //   });

      const splitCharsWords = new SplitText(".words_characters_text", {
        type: "words, chars",
        wordsClass: "wordsChars",
        charsClass: "charsWords",
      });

      const tl = gsap.timeline();
      const wordsCharsAnimation = tl
        .from(splitCharsWords.words, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
        })
        .from(
          splitCharsWords.chars,
          {
            scale: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "back.out(2)",
          },
          "-=0.4"
        ); // Overlap animations

      const split = (val: string): SplitText => {
        const sp = new SplitText(val, {
          type: "words",
          wordsClass: \`word_\${val}\`,
        });

        return sp;
      };

      const animation = gsap.from(split(".text").words, {
        y: 100,
        rotateX: -90,
        duration: 1.4,
        stagger: 0.15,
        ease: gsapEases.power3Out,
        force3D: true,
      });

      const centerOutAnimation = gsap.from(split(".center_out_text").words, {
        opacity: 0,
        scale: 0,
        duration: 0.8,
        stagger: {
          from: "center",
          each: 0.1,
        },
        ease: gsapEases.power3Out,
      });

      const menuItemsAnimation = gsap.from(split(".menu_items_text").words, {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: gsapEases.power3Out,
      });

      const quoteWordReveal = gsap.from(split(".quote_word_text").words, {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: gsapEases.power3Out,
        delay: 0.5, // wait before starting
      });

      const commands = (command: string, anime: animationFunc) => {
        switch (command) {
          case "play":
            anime.play();
            break;
          case "pause":
            anime.pause();
            break;
          case "repeat":
            anime.repeat(-1).restart();
            break;
          case "restart":
            anime.restart();
            break;
          case "reverse":
            anime.reverse();
            break;
          default:
            anime.restart();
        }
      };

      const handleButtonClick = (e: MouseEvent): void => {
        const target = e.target as HTMLElement;

        buttonArray.forEach((item: Buttons) => {
          const buttonId = \`split_by_word_\${item.toLowerCase()}\`;
          const command = commandObj[item];

          if (target.id === buttonId) {
            commands(command, animation);
          } else if (target.id === "basic_word_reveal") {
            commands(command, animation);
          } else if (target.id === "center_out_word_reveal") {
            commands(command, centerOutAnimation);
          } else if (target.id === "menu_items_word_reveal") {
            commands(command, menuItemsAnimation);
          } else if (target.id === "quote_word_reveal") {
            commands(command, quoteWordReveal);
          } else if (target.id === "words_characters_reveal") {
            commands(command, wordsCharsAnimation);
          }
        });
      };

      document.addEventListener("click", (e) => handleButtonClick(e));

      return () => {
        document.removeEventListener("click", handleButtonClick);
      };
    },
    { scope: container }
  );

  return (
    <div className="split_by_word_container" ref={container}>
      <div className="boxed">
        <div className="modular_controls">
          <button id="basic_word_reveal">Replay</button>
          <h4>🎯 Basic word Reveal</h4>
        </div>
        <p className="text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="center_out_word_reveal">Replay</button>
          <h4>🎯 Center Out word Reveal</h4>
        </div>
        <p className="center_out_text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="menu_items_word_reveal">Replay</button>
          <h4>🎯 Menu Items word Reveal</h4>
        </div>
        <p className="menu_items_text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="quote_word_reveal">Replay</button>
          <h4>🎯 Menu Items word Reveal</h4>
        </div>
        <p className="quote_word_text styled">Creative works by Isaac</p>
      </div>

      <div className="boxed">
        <div className="modular_controls">
          <button id="words_characters_reveal">Replay</button>
          <h4>🎯 Words + Characters Reveal</h4>
        </div>
        <p className="words_characters_text styled">The Creative Process</p>
      </div>
    </div>
  );
}

`;

export const textRevealDocsSplitByChars: string = `
GSAP Text Split Guide

SPLIT TEXT EXAMPLE................................
**First register the SplitText Plugin

    // import it
    import { SplitText } from "gsap/SplitText";

    // Register it
    gsap.registerPlugin(SplitText)

Import the useGSAP hook and let's start animating inside: Remember, the useGSAP hook, 
provides cleanup duties automatically, works better with typescript and handles context
better.

    useGSAP(() => {
        // Animation logic goes here
    }, { scope: containerRef })


    **Splitting the text

    const split = new SplitText(".text", {
        type: 'chars'
    });

Normally, if you animate an HTML element with text, the entire text changes as a block.
SplitText wraps each part of the text in a <span> so GSAP can animate them independently.

    syntax: const split = new SplitText(target, options)

Example: 

SPLIT BY 'chars', 'words', 'lines'...............................


--split by 'chars'

**Suitable for shorter lines of two to three words

    <h1 class="text">Hello</h1>

    After SplitText with type: "chars":

    <h1 class="text">
    <span>H</span><span>e</span><span>l</span><span>l</span><span>o</span>
    </h1>

Now each character is a DOM element, ready to animate.

    useGsap(() => {
        const split = new SplitText(".text", {
            type: "chars"
        });

        gsap.from(split.chars, {
            y: 50,
            rotateX: -90 // -> This makes the text appear as if un-flattening
            duration: 1.2,
            stagger: 0.04,
            ease: "back.out(1.7)",
        });
    })
...........................................................................................

Different easings provide different effects. "back.out(1.7)" for example may be more playful
 and bouncy, power4.out may be more rigid. Experiment to find the best easing

1️⃣ Smooth Fade/Slide In

Easing: power1.out or power2.out

Use Case: Text slides in from below or fades in without being too dramatic.

Effect: Smooth, natural, readable.

2️⃣ Bounce / Playful Entrance

Easing: back.out(1.7)

Use Case: Text “pops” into view, feels alive or whimsical.

Effect: Each character or word overshoots slightly and settles into place.

3️⃣ Typewriter / Sequential Reveal

Easing: none or linear

Use Case: Typing effect or letter-by-letter reveal.

Effect: Constant speed, clean, professional.

4️⃣ Fade + Slight Pop (Combination)

Easing: power3.out for overall fade, back.out(1.5) for small pops.

Use Case: Elegant but playful text reveals.

Effect: Smooth entrance, small dynamic movement.
.
`;

export const textRevealDocs: string = `
GSAP Text Plugin Guide
**The Text Plugin is a premium GSAP Plugin that animates text character-by-character,
 word-by-word, or with various text effects. 

**Text Plugin vs Split Text
GSAP has two text-related plugins

1. SplitText -:
 - Splits text into characters, words, or lines
 - Creates wrapping elements for animation
 - Most commonly used for text animations

2. TextPlugin
 - Animates text content itself (typing effect)
 - Changes the actual text content
 - Limited use cases

 SPLIT TEXT EXAMPLE................................
**First register the SplitText Plugin

    // import it
    import { SplitText } from "gsap/SplitText";

    // Register it
    gsap.registerPlugin(SplitText)

Import the useGSAP hook and let's start animating inside: Remember, the useGSAP hook,
 provides cleanup duties automatically, works better with typescript and handles 
 
    useGSAP(() => {
        // Animation logic goes here
    }, { scope: containerRef })


    **Splitting the text

    const split = new SplitText(".text", {
        type: 'chars'
    });

Normally, if you animate an HTML element with text, the entire text changes as a block.
SplitText wraps each part of the text in a <span> so GSAP can animate them 
independently.

    syntax: const split = new SplitText(target, options)

Example: 

SPLIT BY 'chars', 'words', 'lines'...............................


--split by 'chars'

**Suitable for shorter lines of two to three words

    <h1 class="text">Hello</h1>

    After SplitText with type: "chars":

    <h1 class="text">
    <span>H</span><span>e</span><span>l</span><span>l</span><span>o</span>
    </h1>

Now each character is a DOM element, ready to animate.

    useGsap(() => {
        const split = new SplitText(".text", {
            type: "chars"
        });

        gsap.from(split.chars, {
            y: 50,
            rotateX: -90 // -> This makes the text appear as if un-flattening
            duration: 1.2,
            stagger: 0.04,
            ease: "back.out(1.7)",
        });
    })

..................................................................
--split by 'words'

**Suitable for longer lines

    <h1 class="text">Hello world, I am a developer</h1>

After SplitText with type: "words"

    <h1 class="text">
    <span>Hellow</span><span>world</span><span>I</span><span>am</span><span>a</span>
    <span>developer</span>
    </h1>

    const split = new SplitText(".text", {
        type: "words"
    });

    useGsap(() => {
        const split = new SplitText(".text", {
            type: "words"
        });

        gsap.from(split.chars, {
            y: 50,
            rotateX: -90 // -> This makes the text appear as if un-flattening
            duration: 1.2,
            stagger: 0.04,
            ease: "back.out(1.7)",
        });
    })

 .................................................................
 --split by 'lines'

 **Suitable for paragraphs/multiple lines

 Here SplitText splits visually based on how lines wraps in the browser.
 A line is any horizontal row of text that appears on screen.
 Doesn't matter if you control wrapping by css or by the <br/> tag.
 Each line becomes a wrapper <div>.

    html before SplitText

    <h1 class="text">
    This is an example of
    splitting by words
    and lines with GSAP
    </h1>

The above is one h1 element. Visually it might wrap into 3 lines depending on your 
container width and css settings.


After SplitText with type: "lines"

    <h1>

    <div class="text">
    This is an example of
    </div>

    <div class="text">
    splitting by words
    </div>


    <div class="text">
    and lines with GSAP
    </div>

    </h1>


    const split = new SplitText(".text", {
        type: "lines"
    });

    useGsap(() => {
        const split = new SplitText(".text", {
            type: "lines"
        });

        gsap.from(split.chars, {
            y: 50,
            rotateX: -90 // -> This makes the text appear as if un-flattening
            duration: 1.2,
            stagger: 0.04,
            ease: "back.out(1.7)",
        });
    })

Different easings provide different effects. "back.out(1.7)" for example may be 
more playful and bouncy, power4.out may be more rigid. Experiment to find the best 
easing

1️⃣ Smooth Fade/Slide In

Easing: power1.out or power2.out

Use Case: Text slides in from below or fades in without being too dramatic.

Effect: Smooth, natural, readable.

2️⃣ Bounce / Playful Entrance

Easing: back.out(1.7)

Use Case: Text “pops” into view, feels alive or whimsical.

Effect: Each character or word overshoots slightly and settles into place.

3️⃣ Typewriter / Sequential Reveal

Easing: none or linear

Use Case: Typing effect or letter-by-letter reveal.

Effect: Constant speed, clean, professional.

4️⃣ Fade + Slight Pop (Combination)

Easing: power3.out for overall fade, back.out(1.5) for small pops.

Use Case: Elegant but playful text reveals.

Effect: Smooth entrance, small dynamic movement.
.......................................................................

const tl = gsap.timeline({
  id: "text-scramble",
  defaults: { ease: "none" }
});

const cursorTl = gsap.timeline({ repeat: -1 });

gsap.set("#scramble-text-original", {
  opacity: 0
});

cursorTl
  .to("#scramble-cursor", {
    opacity: 0,
    duration: 0.5,
    ease: "none",
    delay: 0.2
  })
  .to("#scramble-cursor", {
    opacity: 1,
    duration: 0.5,
    ease: "none",
    delay: 0.2
  });

tl.to("#scramble-text-1", {
  scrambleText: {
    text: "Mix it up with ScrambleText.",
    chars: "lowerCase"
  },
  duration: 2
})
  .to("#scramble-text-2", {
    scrambleText: {
      text: "Animate using characters",
      chars: "XO",
      speed: 0.4
    },
    duration: 2
  })
  .to("#scramble-text-3", {
    scrambleText: { text: " numbers,", chars: "0123456789" },
    duration: 2
  })
  .to("#scramble-text-4", {
    scrambleText: { text: "UPPERCASE", chars: "upperCase", speed: 0.3 },
    duration: 1
  })
  .to("#scramble-text-5", {
    scrambleText: {
      text: "or lowercase.",
      chars: "lowerCase",
      speed: 0.3
    },
    duration: 1.5
  })
  .add(cursorTl);

window.onclick = () => tl.play(0); // click to replay
`;

export const textRevealSCSS: string = `
.split_text_container {
  // border: 2px solid red;
  .text {
    font-size: 64px;
    font-family: "nhg";
    color: rgb(188, 188, 188);
    height: fit-content;
    text-align: center;
  }
}

`;

export const textRevealTsx: string = `
"use client";

import React, { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { buttonArray, commandObj } from "../../../../../public/typeExports";

gsap.registerPlugin(SplitText);

export default function TextReveal() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const textElement = container.current?.querySelector(".text");

      if (!textElement) return;

      gsap.set(".text", {
        overflow: "hidden",
      });

      const split = new SplitText(".text", {
        type: "chars",
        charsClass: "char",
      });

      const animation = gsap.from(split.chars, {
        y: 100,
        rotateX: -90,
        duration: 1.2,
        stagger: 0.04,
        ease: "back.out(1.7)",
      });

      const handleButtonClick = (e: MouseEvent): void => {
        const target = e.target as HTMLElement;

        buttonArray.forEach((item: Buttons) => {
          const buttonId = \`text_reveal_\${item.toLowerCase()}\`;

          if (target.id === buttonId) {
            const command = commandObj[item];

            switch (command) {
              case "play":
                animation.play();
                break;
              case "pause":
                animation.pause();
                break;
              case "repeat":
                animation.repeat(-1).restart();
                break;
              case "restart":
                animation.restart();
                break;
              case "reverse":
                animation.reverse();
                break;
              default:
                animation.restart();
            }
          }
        });
      };

      document.addEventListener("click", (e) => handleButtonClick(e));

      return () => {
        document.removeEventListener("click", handleButtonClick);
      };
    },
    { scope: container }
  );

  return (
    <div className="split_text_container" ref={container}>
      <p className="text">Creative Works</p>
    </div>
  );
}

`;
