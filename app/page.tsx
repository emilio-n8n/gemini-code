import Scene from "@/components/Scene";
import Timeline from "@/components/Timeline";
import UIOverlay from "@/components/UIOverlay";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen text-white">
      {/* 3D Scene fixed in the background rendering full window */}
      <Scene />
      
      {/* Script component driving GSAP timeline linked to scroll */}
      <Timeline />

      {/* Actual Scrolling Content mimicking Spatial 2D Panels */}
      <UIOverlay />
    </main>
  );
}
