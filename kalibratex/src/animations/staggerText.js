import { gsap } from "./gsapConfig";

export const staggerText = (elements) => {
  gsap.from(elements, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.2,
  });
};
