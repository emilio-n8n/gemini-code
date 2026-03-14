"use client";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows, SpotLight } from "@react-three/drei";
import { Monitor } from "./Monitor";
import { animProxy } from "./Store";
import { useMemo } from "react";

function CameraRig() {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 0, -6), []);
  const currentLook = useMemo(() => new THREE.Vector3(0, 0, -6), []);
  const pos = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    // Lerp camera position
    pos.set(animProxy.camX, animProxy.camY, animProxy.camZ);
    camera.position.lerp(pos, 0.05);

    // Lerp camera lookAt target for cinematic smooth tracking
    target.set(animProxy.lookX, animProxy.lookY, animProxy.lookZ);
    currentLook.lerp(target, 0.05);
    camera.lookAt(currentLook);
  });
  
  return null;
}

export default function Scene() {
  return (
    <div className="fixed inset-0 top-0 left-0 w-full h-full pointer-events-none z-0 bg-black">
      <Canvas 
        camera={{ position: [0, 0, 14], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 2]} // Cap DPR at 2 for performance
      >
        <color attach="background" args={["#020202"]} />
        <fog attach="fog" args={["#020202", 5, 30]} />
        
        <CameraRig />

        <ambientLight intensity={0.2} />
        {/* Main hero light */}
        <SpotLight 
          position={[0, 15, 10]} 
          angle={0.3} 
          penumbra={1} 
          intensity={50} 
          distance={40}
          castShadow 
          color="#ffffff"
        />
        {/* Fill light from below */}
        <SpotLight 
          position={[0, -10, 5]} 
          angle={0.5} 
          penumbra={1} 
          intensity={10} 
          color="#3355ff"
        />

        <Monitor />

        {/* Floor reflection / shadows */}
        <ContactShadows position={[0, -2.2, 0]} opacity={0.6} scale={20} blur={2} far={4.5} color="#000" />
        
        {/* Minimal realistic reflections */}
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
