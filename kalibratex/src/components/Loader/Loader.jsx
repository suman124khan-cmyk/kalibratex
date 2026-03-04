import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./Loader.css";

export default function Loader({ onComplete }) {
  const loaderRef  = useRef(null);
  const barRef     = useRef(null);
  const [progress, setProgress] = useState(0);
  const [done, setDone]         = useState(false);

  useEffect(() => {
    // Animate progress bar
    const tl = gsap.timeline();

    // Fake loading steps
    gsap.to({ val: 0 }, {
      val: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: function () {
        const v = Math.round(this.targets()[0].val);
        setProgress(v);
        if (barRef.current) barRef.current.style.width = v + "%";
      },
      onComplete: () => {
        // Exit animation
        tl.to(".loader-content", {
          y: -40, opacity: 0, duration: 0.5, ease: "power3.in"
        }).to(loaderRef.current, {
          y: "-100%",
          duration: 0.7,
          ease: "power3.inOut",
          onComplete: () => {
            setDone(true);
            if (onComplete) onComplete();
          }
        }, "-=0.1");
      }
    });

    // Entrance
    gsap.from(".loader-logo", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" });
    gsap.from(".loader-bar-wrap", { y: 20, opacity: 0, duration: 0.5, delay: 0.3, ease: "power3.out" });
    gsap.from(".loader-words span", { y: 20, opacity: 0, stagger: 0.15, duration: 0.4, delay: 0.4, ease: "power3.out" });
  }, []);

  if (done) return null;

  return (
    <div ref={loaderRef} className="loader">
      <div className="loader-bg-orb loader-orb-1" />
      <div className="loader-bg-orb loader-orb-2" />
      <div className="loader-grid" />

      <div className="loader-content">
        {/* Logo */}
        <div className="loader-logo">
          <span className="loader-logo-icon">K</span>
          <span className="loader-logo-text">ALIBRATE<em>X</em></span>
        </div>

        {/* Animated words */}
        <div className="loader-words">
          <span>Design.</span>
          <span>Create.</span>
          <span>Dominate.</span>
        </div>

        {/* Progress bar */}
        <div className="loader-bar-wrap">
          <div className="loader-bar-track">
            <div ref={barRef} className="loader-bar-fill" />
          </div>
          <div className="loader-progress-num">{progress}%</div>
        </div>
      </div>
    </div>
  );
}
