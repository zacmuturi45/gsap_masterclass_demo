## animation.time() - Get/Set Playhead Position

- The .time() method lets you read or set the current playhead position (in seconds)

let tween = gsap.to(".box", {
x: 300,
duration: 3,
rotation: 360
});

console.log(tween.time());

tween.time(1.5);
tween.time(0);
tween.time(tween.duration());

## animation.duration() - Get Total Duration

Returns the total duration of the animatin in seconds

let tl = gsap.timeline();
tl.to(".box1", {x: 100, duration: 1})
.to(".box2", {y: 50, duration: 2})

console.log(tl.duration())

## animation.timescale() - Speed Control

- Controls playback speed. Default is 1 (normal speed)

let animation = gsap.to(".box", {
x: 400,
duration: 2
});

// Speed up (2x faster)
animation.timeScale(2)

//Slow down (0.5x speed)
animation.timeScale(0.5)

//Reverse playback but keep same speed
animation.timeScale(-1)

//Get current timeScale
console.log(animation.timeScale()); // Returns current value

## Common patterns:

// Slow-mo effect on hover
element.addEventListener("mouseenter", () => animation.timeScale(0.3));
element.addEventListener("mouseleave", () => animation.timeScale(1));

## Reverse Playback State

Gets or sets the reversed state of the animation

let tween = gsap.from(".box", {
x: 300,
duration: 2
});

// GET if animation is reversed
console.log(tween.reversed())

// SET reversed state
tween.reversed(true); // Animation will play backward
tween.reversed(false); // Animation will play forward

// Toggle direction
function toggleDirection() {
tween.reversed(!tween.reversed())
}
