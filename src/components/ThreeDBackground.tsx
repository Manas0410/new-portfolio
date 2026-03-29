import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useScroll } from 'framer-motion';

const SingularityCore = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.rotation.x += 0.001;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[2, 0]} />
        <meshStandardMaterial color="#050510" roughness={0.2} metalness={0.8} />
      </mesh>
      
      <mesh scale={1.2}>
        <icosahedronGeometry args={[2, 1]} />
        <meshStandardMaterial 
          color="#00ffcc" 
          emissive="#00ffcc"
          emissiveIntensity={2}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
      
      <mesh scale={1.5}>
        <icosahedronGeometry args={[2, 2]} />
        <meshStandardMaterial 
          color="#ff0055" 
          emissive="#ff0055"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>

      <Sparkles count={500} scale={12} size={3} color="#00ffcc" opacity={0.6} speed={0.4} />
      <Sparkles count={300} scale={15} size={4} color="#ff0055" opacity={0.4} speed={0.2} />
      
      <pointLight distance={10} intensity={2} color="#00ffcc" />
    </group>
  );
};

// Subtle idle zoom effect for the background stars
const SlowZoomStars = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const localZ = useRef(0);

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Very slow constant forward movement
      localZ.current += delta * 5;
      
      // Loop the starfield seamlessly
      if (localZ.current > 50) {
        localZ.current = 0;
      }
      
      // Bind the grouped stars to the camera so they remain in place as the user scrolls
      groupRef.current.position.z = camera.position.z + localZ.current;
      groupRef.current.position.x = camera.position.x;
      groupRef.current.position.y = camera.position.y;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Two layers of stars spaced out to prevent visual popping when looping */}
      <group position={[0, 0, -50]}>
        <Stars radius={100} depth={50} count={3000} factor={7} saturation={0} fade speed={1.5} />
      </group>
      <group position={[0, 0, -100]}>
        <Stars radius={100} depth={50} count={3000} factor={7} saturation={0} fade speed={1.5} />
      </group>
    </group>
  );
};

// Controls the Hyper-Drive Camera
const CameraRig = () => {
  const { scrollYProgress } = useScroll();
  const { camera } = useThree();

  useFrame((state) => {
    // Scroll progress maps from 0 (top) to 1 (bottom).
    // We plunge deep into the Z-axis as we scroll down to simulate traveling forward through space
    const targetZ = 8 - (scrollYProgress.get() * 80); // travel 80 units deep
    
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, (state.pointer.x * 2), 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, (state.pointer.y * 2), 0.03);
    camera.lookAt(0, 0, targetZ - 10);
  });
  return null;
}

const ThreeDBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 bg-[#020205]">
      {/* The pointer-events-auto is crucial so the canvas can capture mouse move events for the camera raycaster */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: false }}>
          <color attach="background" args={['#020205']} />
          
          {/* Lighting Setup */}
          <ambientLight intensity={0.2} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00ffcc" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#ff0055" />
          
          {/* Deep Space Starfield with idle slow zoom */}
          <SlowZoomStars />
          
          <SingularityCore />
          <CameraRig />
        </Canvas>
      </div>
      
      {/* Cinematic vignette overlay so the text pops and the edges feel deep */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,#020205_100%)] opacity-40 z-10" />
    </div>
  );
};

export default ThreeDBackground;
