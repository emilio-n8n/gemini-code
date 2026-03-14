"use client";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, RenderTexture, PerspectiveCamera } from "@react-three/drei";
import { animProxy } from "./Store";

export function Monitor() {
  const screenRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Procedural geometry for curved screen
  const { screenGeo, backGeo } = useMemo(() => {
    const radius = 6;
    const height = 2.8;
    const segmentsX = 128;
    const segmentsY = 1;
    const thetaLength = Math.PI / 3.5;
    const thetaStart = -thetaLength / 2;
    
    const sGeo = new THREE.CylinderGeometry(radius, radius, height, segmentsX, segmentsY, true, thetaStart, thetaLength);
    const bGeo = new THREE.CylinderGeometry(radius + 0.05, radius + 0.05, height + 0.05, segmentsX, segmentsY, true, thetaStart, thetaLength);
    
    return { screenGeo: sGeo, backGeo: bGeo };
  }, []);

  useFrame((state) => {
    if (ringRef.current) {
      const mat = ringRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        animProxy.rgbRingIntensity,
        0.1
      );
    }
  });

  // We rotate the monitor 180deg (Math.PI) so the concave section is at Z = -6 facing the camera
  return (
    <group position={[0, 0, 0]} rotation={[0, Math.PI, 0]}>
      
      {/* 
        The curved screen itself 
        Since we rotated by PI, the front faces out towards negative Z in local space (positive Z globally) 
      */}
      <mesh ref={screenRef} geometry={screenGeo} >
        <meshStandardMaterial side={THREE.BackSide}>
           <RenderTexture attach="map" source={undefined} anisotropy={16}>
             <color attach="background" args={['#050505']} />
             <PerspectiveCamera makeDefault manual aspect={32/9} position={[0, 0, 5]} />
             <ScreenContent />
           </RenderTexture>
        </meshStandardMaterial>
      </mesh>

      {/* Back Chassis */}
      <mesh geometry={backGeo}>
        <meshStandardMaterial color="#111" side={THREE.FrontSide} roughness={0.6} metalness={0.8} />
      </mesh>

      {/* Stand Neck */}
      <mesh position={[0, -1, 6.2]} rotation={[0.2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.4, 2.5, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.5} metalness={0.8} />
      </mesh>

      {/* Glowing RGB Ring */}
      <mesh ref={ringRef} position={[0, 0, 6.05]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.8, 0.05, 32, 64]} />
        <meshStandardMaterial color="#ffffff" emissive="#00f0ff" emissiveIntensity={0.5} toneMapped={false} />
      </mesh>

      {/* Stand Base */}
      <group position={[0, -2.1, 6.8]}>
        <mesh rotation={[0, Math.PI / 4, 0]} position={[-1.5, 0, -1.5]}>
          <boxGeometry args={[4, 0.1, 0.4]} />
          <meshStandardMaterial color="#222" roughness={0.3} metalness={0.9} />
        </mesh>
        <mesh rotation={[0, -Math.PI / 4, 0]} position={[1.5, 0, -1.5]}>
          <boxGeometry args={[4, 0.1, 0.4]} />
          <meshStandardMaterial color="#222" roughness={0.3} metalness={0.9} />
        </mesh>
      </group>

    </group>
  );
}

function ScreenContent() {
  const groupRef = useRef<THREE.Group>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.5 * animProxy.hdrMode;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
    if (wireMatRef.current) {
      wireMatRef.current.opacity = THREE.MathUtils.lerp(wireMatRef.current.opacity, animProxy.wireframeOp, 0.1);
    }
  });

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 5]} intensity={3} />
      <group ref={groupRef}>
        <mesh position={[-2, 0, 0]}>
          <torusKnotGeometry args={[1, 0.3, 128, 32]} />
          <meshStandardMaterial color="#ff0055" roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh position={[2, 0, 0]}>
          <sphereGeometry args={[1.2, 64, 64]} />
          <MeshReflectorMaterial 
            mirror={1} 
            resolution={512} 
            color="#111" 
            roughness={0.1} 
            metalness={0.8} 
            blur={[200, 200]} 
            mixBlur={1} 
          />
        </mesh>
      </group>
      
      {/* Wireframe overlay to represent pixels/OLED */}
      <mesh position={[0, 0, 2]}>
        <planeGeometry args={[12, 6, 24, 12]} />
        <meshBasicMaterial ref={wireMatRef} color="#00ffcc" wireframe transparent opacity={0} />
      </mesh>
    </>
  );
}
