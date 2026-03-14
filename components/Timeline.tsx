"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animProxy } from "./Store";

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  useEffect(() => {
    // Master timeline tied to the scroll container
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5, // 1.5 seconds smooth catching up
        onUpdate: (self) => {
          animProxy.progress = self.progress;
        }
      }
    });

    // Intro (0) -> Immersion (1)
    tl.to(animProxy, {
      camX: -4,
      camY: 0,
      camZ: -2,  
      lookX: -2, 
      lookZ: -6, 
      duration: 1,
      ease: "power2.inOut"
    }, 0)
    
    // Immersion (1) -> HDR (2)
    .to(animProxy, {
      camX: 0,
      camY: 0,
      camZ: -3.5, 
      lookX: 0,
      lookZ: -6, 
      hdrMode: 1,
      wireframeOp: 0.8,
      duration: 1,
      ease: "power2.inOut"
    }, 1)
    
    // HDR (2) -> Latency/Fluidity (3)
    .to(animProxy, {
      camX: 0,
      camY: -2,
      camZ: -2, 
      lookY: 1, 
      wireframeOp: 0,
      hdrMode: 0.5,
      duration: 1,
      ease: "power2.inOut"
    }, 2)

    // Latency (3) -> Design (4)
    .to(animProxy, {
      camX: 5,
      camY: 2,
      camZ: -10, 
      lookX: 0,
      lookY: 0,
      lookZ: -6, 
      rgbRingIntensity: 2.0,
      duration: 1.5,
      ease: "power1.inOut"
    }, 3)

    // Design (4) -> Conclusion (5)
    .to(animProxy, {
      camX: 0,
      camY: 0,
      camZ: 14, 
      lookX: 0,
      lookY: 0,
      lookZ: -6, 
      rgbRingIntensity: 0.5,
      hdrMode: 0.2,
      duration: 1.5,
      ease: "power3.inOut"
    }, 4.5);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return null;
}
